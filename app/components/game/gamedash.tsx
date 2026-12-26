"use client"

import { Player, Team } from "@/lib/types"
import Image from "next/image"
import { getWord } from "@/lib/actions"
import React, { useState, useEffect, useRef } from "react"
import { checkAnswer } from "@/lib/actions"
import { stream, recevieStream } from "@/lib/helpers"
import Draw from "./draw"
import map from "@/lib/map"

type FieldKey =
    "start"
    | "finish"
    | "field1"
    | "field2"
    | "field3"
    | "field4"
    | "field5"
    | "field6";

type Props = {
    teams: Team[];
    currentPlayer: Player | undefined;
    currentTeam: Team | undefined;
    playerId: string;
    word: string;
    setWord: (word: string) => void;
    teamRef: React.RefObject<Team | null>;
    roomId: string,
    answer: string,
    setAnswer: (answer: string) => void;
    wsRef: React.RefObject<WebSocket | null>;
    offer: RTCSessionDescriptionInit | undefined;
    pcRef: React.RefObject<RTCPeerConnection | null>;
    posRef: React.RefObject<{x: number, y: number}>
    canvasRef: React.RefObject<HTMLCanvasElement | null>;
    showDash: boolean;
    setShowDash: (val: boolean) => void;
    scoreRef: React.RefObject<number>;
}

export default function GameDash({scoreRef, showDash, setShowDash, canvasRef,posRef, pcRef, offer, wsRef, roomId, teamRef, word, setWord, answer, setAnswer, teams, currentPlayer, currentTeam, playerId}: Props){
    const [field, setField] = useState<FieldKey>("field3");
    const [isOpen, setIsOpen] = useState(false);
    const videoRef = useRef<HTMLVideoElement>(null);
    const recognitionRef = useRef<SpeechRecognition>(null);

    useEffect(() => {
        return () => {
            const stream = videoRef.current?.srcObject as MediaStream | null;

            stream?.getTracks().forEach(track => track.stop());
        }
    }, [])

    useEffect(() => {
        const currentField = map.findJunction(`s${currentTeam?.position}`);
        
        if(currentField?.field) setField(currentField.field);
    }, [currentTeam])

    function recognitionStart(){
        const recognition = new ((window as any).SpeechRecognition || (window as any).webkitSpeechRecognition ) as SpeechRecognition;
        recognitionRef.current = recognition;

        recognition.continuous = true;
        recognition.interimResults = false;
        recognition.lang = "hu-HU";

        recognition.onresult = (event) => {
            const transcript = event.results[event.results.length -1][0].transcript.toLowerCase().replace(".", "").trim();
            setAnswer(transcript);
        }

        recognition.start();
    }

    function recognitionEnd(){
        if(recognitionRef?.current) recognitionRef.current.stop();
    }

    async function reqCard(score: number, field: string, roomId: string){

        const cardReq = await getWord(score, field, roomId);
        const word = cardReq.word;
        

        setWord(word.word);
        setIsOpen(word.open);
        setShowDash(true);

        const ws = wsRef.current;

        if(ws){
            ws.send(JSON.stringify({
                event: "card_selected",
                score: score
            }))
        }
    }

    useEffect(() => {
        async function getDecision() {
            if (answer && teamRef.current && scoreRef.current) {
                await checkAnswer(roomId, word, answer, teamRef.current.id!, scoreRef.current, isOpen);
            }
        }        
        getDecision();
        
    }, [answer])

    useEffect(() => {    
        async function init(ws: WebSocket){
            if (!ws || !currentPlayer?.id || !playerId) return;

            if(pcRef.current){
                pcRef.current.close()
                pcRef.current = new RTCPeerConnection();
            }
            const isCurrentPlayer = currentPlayer?.id === playerId;

            

            if (!videoRef) return;

            if(isCurrentPlayer){
                await stream(roomId, playerId, videoRef, ws, pcRef);
            } else {
                if (offer) await recevieStream(offer!, ws, videoRef, pcRef);
            }
        }

        init(wsRef.current!);

    }, [currentPlayer?.id, offer])

    function getFieldImgLink(field: string): string {
        switch (field) {
            case "field1":
                return "/tileImgs/dblueR.jpg";

            case "field2":
                return "/tileImgs/greenR.jpg";

            case "field3":
                return "/tileImgs/lblueR.jpg";                

            case "field4":
                return "/tileImgs/orangeR.jpg";                

            case "field5":
                return "/tileImgs/pinkR.jpg";                

            case "field6":
                return "/tileImgs/yellowR.jpg";                
        }

        return "";
    };

    

    return(
        <div className="fixed z-[999] w-full h-full border-8">
            
            <div className="p-5">
                <div className={`w-full p-5 flex justify-between p-2 bg-black/50 border-3 rounded-xl shadow-[var(--shadow)]`}>
                    <div className="flex flex-wrap h-fit">
                        {teams.slice(0, Math.ceil(teams.length / 2)).map(team => (
                            <div key={team.id!} className="rounded p-1" style={{ background: `${team.color}` }} >
                                <div>{team.name}</div>
                                <div>Pos: {team.position}</div>
                                <div>
                                    {team.players.map(p => (
                                        <div key={p.name}>
                                            <div className="rounded-[50%] overflow-hidden border">
                                                <Image
                                                    src={p.avatar_url ? p.avatar_url : "/question-mark-vector-icon.jpg"}
                                                    alt="avatart"
                                                    width={100}
                                                    height={100}
                                                    className="w-13 h-13"
                                                />
                                            </div>
                                            <p className="text-center">{p.name}</p>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>

                    {currentPlayer && currentTeam && <div className="flex flex-col items-center space-y-2">
                        <div className="bg-white/40 rounded-4xl h-fit w-fit overflow-hidden">
                            <div className="rounded-[50%] overflow-hidden border">
                                <Image
                                    src={currentPlayer.avatar_url ? currentPlayer.avatar_url : "/question-mark-vector-icon.jpg"}
                                    alt="avatart"
                                    width={100}
                                    height={100}
                                    className="w-16 h-16"
                                />
                            </div>
                            <p className="text-center text-xl mt-1 py-1" style={{ background: `${currentTeam.color}` }}>{currentPlayer.name}</p>
                        </div>
                        <div className="w-30 h-fit text-yellow-400 rounded-xl overflow-hidden shadow-[var(--shadow)] border-3 bg-white">
                            {field && 
                                <Image 
                                    src={getFieldImgLink(field)}
                                    width={300}
                                    height={0}
                                    alt={field as string}
                                />
                            }
                        </div>
                    </div>}
                    

                    <div className="flex flex-wrap h-fit">
                        {teams.slice(Math.ceil(teams.length / 2)).map(team => (
                            <div key={team.id!} className="rounded p-1" style={{ background: `${team.color}` }} >
                                <div>{team.name}</div>
                                <div>Pos: {team.position}</div>
                                <div>
                                    {team.players.map(p => (
                                        <div key={p.name}>
                                            <div className="rounded-[50%] overflow-hidden border">
                                                <Image
                                                    src={p.avatar_url ? p.avatar_url : "/question-mark-vector-icon.jpg"}
                                                    alt="avatart"
                                                    width={100}
                                                    height={100}
                                                    className="w-13 h-13"
                                                />
                                            </div>
                                            <p className="text-center">{p.name}</p>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>

                </div>
            </div>
            <div className={`
                ${showDash ? "" : "hidden"}
                p-2 
                space-y-3 
                shadow-[var(--shadow)] 
                text-center 
                absolute 
                top-[50%] 
                left-[50%] 
                translate-[-50%] 
                w-fit 
                h-fit 
                rounded-2xl 
                text-yellow-300 
                text-2xl 
                bg-green-700`}
                style={{border: `${isOpen ? "3px solid red" : "3px solid gold"}`}} >
                <video 
                    ref={videoRef}
                    autoPlay
                    playsInline
                    className={`w-80 rounded-xl ${field === "field2" || field === "field6"
                            ? "hidden"
                            : ""
                        }`}
                />
                <div className={`${field !== "field2" && field !== "field6"
                    ? "hidden"
                    : ""
                    }`}>
                    <Draw
                        canvasRef={canvasRef}
                        wsRef={wsRef}
                        currentPlayerId={currentPlayer!.id!}
                        playerId={playerId}
                        posRef={posRef}
                    />
                </div>
                {word &&
                    <span>
                        {word}
                    </span>
                }
                {playerId !== currentPlayer?.id &&
                    <div>
                        <label className="mr-1">Answer:</label>
                        <input onChange={(e) => setAnswer(e.target.value)} value={answer} type="text" className="border" />
                        <button onMouseDown={() => recognitionStart()} onMouseUp={() => recognitionEnd()} className="border-2 p-2">Hold for Answer</button>
                    </div>
                }
            </div>
            
            {playerId === currentPlayer?.id && !word && <div className="w-full p-5 h-fit absolute bottom-0">
                <div className="bg-red-700/30 p-3 rounded-2xl border-3 shadow-[var(--shadow)] overflow-hidden">
                    <div className="flex justify-between w-100 mx-auto">
                        <div onClick={() => reqCard(3, field, roomId)} className="border-8 text-yellow-300 rounded-lg shadow-[var(--shadow)]">
                            <div className="w-20 h-35 text-center bg-green-700 text-8xl pt-5">3</div>
                        </div>
                        <div onClick={() => reqCard(4, field, roomId)} className="border-8 text-yellow-300 rounded-lg shadow-[var(--shadow)]">
                            <div className="w-20 h-35 text-center bg-green-700 text-8xl pt-5">4</div>
                        </div>
                        <div onClick={() => reqCard(5, field, roomId)} className="border-8 text-yellow-300 rounded-lg shadow-[var(--shadow)]">
                            <div className="w-20 h-35 text-center bg-green-700 text-8xl pt-5">5</div>
                        </div>
                    </div>
                </div>
            </div>}
        </div>
    )
}