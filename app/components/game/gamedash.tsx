"use client"

import { OfferMessage, Player, Team } from "@/lib/types"
import Image from "next/image"
import { getCard } from "@/lib/actions"
import { useState, useEffect, useRef } from "react"
import { checkAnswer } from "@/lib/actions"
import { stream, recevieStream } from "@/lib/helpers"

type FieldKey =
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
    offer: OfferMessage | undefined;
}

export default function GameDash({offer, wsRef, roomId, teamRef, word, setWord, answer, setAnswer, teams, currentPlayer, currentTeam, playerId}: Props){
    const [field, setField] = useState<FieldKey>("field1");
    const [isOpen, setIsOpen] = useState(false);    
    const [score, setScore] = useState(3);
    const videoRef = useRef<HTMLVideoElement>(null);
    const remoteVideoRef = useRef<HTMLVideoElement>(null);
    const pcRef = useRef<RTCPeerConnection>(null);

    async function reqCard(score: number){
        const card = await getCard(score);
        setWord(card[field].word);
        setIsOpen(card[field].open);
        setScore(card.score);
    }

    useEffect(() => {
        async function getDecision() {
            if (answer && teamRef.current) {
                await checkAnswer(roomId, word, answer, teamRef.current.id!, score, isOpen);
            }
        }
        
        getDecision();
        
    }, [answer])

    useEffect(() => {
        
    
        async function init(ws: WebSocket){
            if (!ws) return;

            if(pcRef.current){
                pcRef.current.close()
                pcRef.current = null;
            }
            const isCurrentPlayer = currentPlayer?.id === playerId;

            

            if (!videoRef || !remoteVideoRef.current) return;

            console.log("RUN")

            if(isCurrentPlayer){
                await stream(videoRef, ws, pcRef);
            } else {
                await recevieStream(offer!, wsRef.current!, remoteVideoRef, pcRef);
            }
        }

        init(wsRef.current!);

    }, [currentPlayer?.id])

    return(
        <div className="fixed z-[999] w-full h-full border-8">
            {word &&
                <span className="py-5 shadow-[var(--shadow)] text-center absolute top-[50%] left-[50%] translate-[-50%] w-80 h-20 rounded-2xl text-yellow-300 text-2xl bg-green-700" style={{ border: `${isOpen ? "3px solid red" : "3px solid gold"}` }}>
                    {word}
                </span>
            }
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
            <div>
                <video 
                    ref={videoRef}
                    autoPlay
                    playsInline
                    muted
                    className="w-80"
                />
                <video
                    ref={remoteVideoRef}
                    autoPlay
                    playsInline
                    muted
                    className="w-80"
                />
            </div>
            {playerId === currentPlayer?.id && <div className="w-full p-5 h-fit absolute bottom-0">
                <div>
                    <label>Answer:</label>
                    <input onChange={(e) => setAnswer(e.target.value)} value={answer} type="text" className="border"/>
                </div>
                <div className="bg-red-700/30 p-3 rounded-2xl border-3 shadow-[var(--shadow)] overflow-hidden">
                    <div className="flex justify-between w-100 mx-auto">
                        <div onClick={() => reqCard(3)} className="border-8 text-yellow-300 rounded-lg shadow-[var(--shadow)]">
                            <div className="w-20 h-35 text-center bg-green-700 text-8xl pt-5">3</div>
                        </div>
                        <div onClick={() => reqCard(4)} className="border-8 text-yellow-300 rounded-lg shadow-[var(--shadow)]">
                            <div className="w-20 h-35 text-center bg-green-700 text-8xl pt-5">4</div>
                        </div>
                        <div onClick={() => reqCard(5)} className="border-8 text-yellow-300 rounded-lg shadow-[var(--shadow)]">
                            <div className="w-20 h-35 text-center bg-green-700 text-8xl pt-5">5</div>
                        </div>
                    </div>
                </div>                
            </div>}
        </div>
    )
}