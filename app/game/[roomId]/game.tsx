"use client"

import { CameraMessage, Player, Room, Team } from "@/lib/types"
import { Canvas } from "@react-three/fiber"
import { Environment, OrbitControls, Sky } from "@react-three/drei"
import { Character } from "@/app/components/models/character"
import { CameraRig } from "./cameraFollow"
import { useEffect, useRef, useState } from "react"
import GameDash from "@/app/components/game/gamedash"
import { clearCanvas, setRoute } from "@/lib/helpers"
import CityWord from "@/app/components/world/city"
import map from "@/lib/map"

type Props = {
    roomId: string,
    player: Player
}



export default function Game({roomId, player}: Props){
    const team1Pos = useRef<[number, number, number][]>([[0, 0, 0]]);
    const team2Pos = useRef<[number, number, number][]>([[0, 0, 0]]);
    const team3Pos = useRef<[number, number, number][]>([[0, 0, 0]]);
    const team4Pos = useRef<[number, number, number][]>([[0, 0, 0]]);
    const team1LastPos = useRef<number>(null);
    const team2LastPos = useRef<number>(null);
    const team3LastPos = useRef<number>(null);
    const team4LastPos = useRef<number>(null);
    const cameraPositionRef = useRef<[number, number, number][]>([[0, 30, 0]]);
    const [room, setRoom] = useState<Room | undefined>(undefined);
    const [word, setWord] = useState("");
    const teamRef = useRef<Team>(null);
    const [currentPlayer, setCurrentPlayer] = useState<Player>();
    const [nextPlayer, setNextPlayer] = useState<Player>();
    const [currentTeam, setCurrentTeam] = useState<Team>();
    const [nextTeam, setNextTeam] = useState<Team>();

    const [isPlayerArrived, setIsPlayerArrived] = useState("");
    
    const [answer, setAnswer] = useState("");
    const [gameOver, setGameOver] = useState(false);
    const [finnishedTeams, setFinnishedTeams] = useState<Team[] | undefined>();
    const wsRef = useRef<WebSocket>(null);
    const [offer, setOffer] = useState<RTCSessionDescriptionInit>();
    const pcRef = useRef<RTCPeerConnection>(null);
    const posRef = useRef({x: 0, y: 0});
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const [showDash, setShowDash] = useState(false);
    const [showCards, setShowCards] = useState(true);


    useEffect(() => {
        return () => {
            pcRef.current?.close();
            pcRef.current = null;
            wsRef.current?.close();
            wsRef.current = null;
        }
    }, [])

    useEffect(() => {

        if(isPlayerArrived === currentTeam?.color && nextTeam){
            const nextCameraPosition = setRoute(nextTeam.position, nextTeam.position, map);
            cameraPositionRef.current = [nextCameraPosition[nextCameraPosition.length - 1]];

            setCurrentPlayer(nextPlayer);
            setCurrentTeam(nextTeam);
            setShowCards(true);
            setWord("");
            setAnswer("");
            
        }

    }, [isPlayerArrived])


    async function camera(data: CameraMessage){
        const type = data.type;
        if (type === "offer") {
            setOffer(data.offer!);
        }

        if (type === "answer") {
            await pcRef.current?.setRemoteDescription(
                new RTCSessionDescription(data.answer!)
            )
        }

        if (type === "ice") {
            await pcRef.current?.addIceCandidate(
                new RTCIceCandidate(data.candidate)
            )
        }
    }

    useEffect(() => {

        const pc = new RTCPeerConnection();

        pcRef.current = pc;

        pc.onconnectionstatechange = () => {
            console.log("Connection:", pc.connectionState);
        };

        pc.oniceconnectionstatechange = () => {
            console.log("ICE:", pc.iceConnectionState);
        };

        pc.ontrack = (e) => {
            console.log("TRACK RECEIVED", e.streams);
        };

        const ws = new WebSocket(`${process.env.NEXT_PUBLIC_WS_URL}/ws/game/${roomId}?player_id=${player.id}`);

        wsRef.current = ws
        

        ws.onmessage = (event) => {
            const data = JSON.parse(event.data);

            if(data.event === "player_joined"){
                console.log("JOINED:", data);
                const teams = data.room.teams as Team[];
                const currentTeamIndex = data.current_team_index;
                if(data.active_player_ids.length === Object.keys(data.room.ready_players).length){
                    setFinnishedTeams(teams)
                    setRoom(data.room);
                    const currPlayer = data.room.teams[currentTeamIndex].players[data.current_player_index];
                    setCurrentPlayer(currPlayer);
                    setCurrentTeam(teams[currentTeamIndex]);
                }
                
                const ownTeam = teams.find(team =>
                    team.players.find(p => p.id === player.id)
                );

                if (ownTeam) teamRef.current = ownTeam;

                if (teams[0]) {
                    team1LastPos.current = teams[0].position;
                    const team1Route = setRoute(team1LastPos.current, teams[0].position, map);
                    team1Pos.current = team1Route;
                    cameraPositionRef.current = team1Route;
                }
                if (teams[1]) {
                    team2LastPos.current = teams[1].position;
                    const team2Route = setRoute(team2LastPos.current, teams[1].position, map);
                    team2Pos.current = team2Route;
                    cameraPositionRef.current = team2Route;
                }
                if (teams[2]) {
                    team3LastPos.current = teams[2].position;
                    const team3Route = setRoute(team3LastPos.current, teams[2].position, map);
                    team3Pos.current = team3Route;
                    cameraPositionRef.current = team3Route;
                }
                if (teams[3]) {
                    team4LastPos.current = teams[3].position;
                    const team4Route = setRoute(team4LastPos.current, teams[3].position, map);
                    team4Pos.current = team4Route;
                    cameraPositionRef.current = team4Route;
                }

                
                cameraPositionRef.current = 
                currentTeamIndex === 0 ? team1Pos.current 
                : currentTeamIndex === 1 ? team2Pos.current 
                : currentTeamIndex === 2 ? team3Pos.current 
                :   team4Pos.current
                
            }

            if(data.event === "player_disconnected"){
                console.log(data.event);
            }

            if(data.event === "camera"){                
                camera(data);
            }
            

            if(data.answer_res){
                const res = data.answer_res;
                setIsPlayerArrived("");
                
                if(res.message === "next round"){
                    const currTeam = res.next_team;
                    setShowDash(false);
                    setRoom(res.room);
                    setNextPlayer(res.next_player);
                    setNextTeam(currTeam);

                    const teams = res.room.teams;

                    console.log("TEAMS: ", teams)

                    if (teams[0] && team1LastPos.current) {
                        const team1Route = setRoute(team1LastPos.current, teams[0].position, map);

                        team1Pos.current = team1Route;
                        
                        if(teams[0]. position !== team1LastPos.current){
                            cameraPositionRef.current = team1Route;
                        }

                        team1LastPos.current = teams[0].position;
                        
                    }
                    if (teams[1] && team2LastPos.current) {
                        const team2Route = setRoute(team2LastPos.current, teams[1].position, map);
                        
                        team2Pos.current = team2Route;
                        
                        if (teams[1].position !== team2LastPos.current) {
                            cameraPositionRef.current = team2Route;
                        }

                        team2LastPos.current = teams[1].position;
                    }
                    if (teams[2] && team3LastPos.current) {
                        const team3Route = setRoute(team3LastPos.current, teams[2].position, map);
                        team3Pos.current = team3Route;
                        
                        if (teams[2].position !== team3LastPos.current) {
                            cameraPositionRef.current = team3Route;
                        }

                        team3LastPos.current = teams[2].position;
                    }
                    if (teams[3] && team4LastPos.current) {
                        const team4Route = setRoute(team4LastPos.current, teams[3].position, map);

                        team4Pos.current = team4Route;
                        
                        if (teams[3].position !== team4LastPos.current) {
                            cameraPositionRef.current = team4Route;
                        }

                        team4LastPos.current = teams[3].position;
                    }
                };

                

                if (res.message === "Game Over"){
                    setGameOver(true)
                    setFinnishedTeams(res.finnished_teams)
                }
            }

            if(data.event === "drawing"){
                const {x, y} = data.pos;

                const canvas = canvasRef.current;
                if (!canvas) return;

                const ctx = canvas.getContext("2d");
                if (!ctx) return;

                ctx.lineTo(x, y);
                ctx.stroke();                
            }

            if(data.event === "start_drawing"){

                console.log("start")
                const { x, y } = data.pos;

                const canvas = canvasRef.current;
                if (!canvas) return;

                const ctx = canvas.getContext("2d");
                if (!ctx) return;

                ctx.moveTo(x, y);
            }

            if(data.event === "clear_canvas"){
                clearCanvas(canvasRef);
                console.log("CLEAR")
            }

            if(data.event === "card_selected"){
                console.log("card_selected")
                setShowDash(true);
                setShowCards(false);
            }
        }
    }, [])

    if(!room) return (
        <div className="absolute top-0 left-0 inset-0 bg-black/70 z-[9999]">
            <div className="absolute top-[50%] left-[50%] translate-[-50%] border-3 p-8 rounded bg-green-800">
                <p className="text-3xl text-center text-red-500 font-bold">
                    Waiting for players
                </p>
            </div>
        </div>
    )
    

    if(room) return(
        <div className="bg-blue-300 h-full">
            {gameOver 
            && <div className="absolute top-0 left-0 inset-0 bg-black/70 z-[9999]">
                <div className="absolute top-[50%] left-[50%] translate-[-50%] border-3 p-8 rounded bg-green-800">
                    <p className="text-3xl text-red-500 font-bold">
                        GAME OVER
                    </p>
                    {finnishedTeams?.map((t, i) => (
                        <p key={t.name}>{i === 0 ? "Winner" : i}: {t.name}</p>
                    ))}
                </div>
            </div>}
            <GameDash showDash={showDash} setShowDash={setShowDash} canvasRef={canvasRef} posRef={posRef} pcRef={pcRef} offer={offer} wsRef={wsRef} roomId={roomId} teamRef={teamRef} word={word} setWord={setWord} answer={answer} setAnswer={setAnswer} teams={room.teams} currentPlayer={currentPlayer} currentTeam={currentTeam} playerId={player.id!}/>
            <div className="h-full">
               <Canvas>
                    <CameraRig position={cameraPositionRef} />
                    <OrbitControls />
                    <Sky 
                        distance={450000}
                        sunPosition={[30, 20, 0]}
                        inclination={1}
                        azimuth={2}
                    />
                    <Environment preset="city" />
                    <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
                        <planeGeometry args={[200, 400]} />
                        <meshStandardMaterial color="green" />
                    </mesh>
                    <CityWord/>
                    {room.teams[0] && <Character position={team1Pos} animation={"Idle"} gender={"man"} color={"red"} scale={0.3} setIsPlayerArrived={setIsPlayerArrived} />}
                    {room.teams[1] && <Character position={team2Pos} animation={"Idle"} gender={"man"} color={"green"} scale={0.3} setIsPlayerArrived={setIsPlayerArrived} />}
                    {room.teams[2] && <Character position={team3Pos} animation={"Idle"} gender={"man"} color={"blue"} scale={0.3} setIsPlayerArrived={setIsPlayerArrived} />}
                    {room.teams[3] && <Character position={team4Pos} animation={"Idle"} gender={"man"} color={"yellow"} scale={0.3} setIsPlayerArrived={setIsPlayerArrived} />}                   
                </Canvas>
            </div>
        </div>
    )
}