"use client"

import { Player, Team } from "@/lib/types"
import Image from "next/image"

type Props = {
    teams: Team[];
    currentPlayer: Player;
    currentTeam: Team;
    playerId: string;
}

export default function GameDash({teams, currentPlayer, currentTeam, playerId}: Props){

    return(
        <div className="fixed z-[9999] inset-0 w-full h-full">
            <div className="w-full p-5 flex justify-between p-2 bg-black/50">
                <div className="flex flex-wrap">
                    {teams.slice(0, Math.ceil(teams.length / 2)).map(team => (
                        <div key={team.id!} className="rounded p-1" style={{ background: `${team.color}` }} >
                            <div>{team.name}</div>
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
                

                <div className="bg-white/40 rounded-4xl h-fit overflow-hidden">
                    <div className="rounded-[50%] overflow-hidden border">
                        <Image
                            src={currentPlayer.avatar_url ? currentPlayer.avatar_url : "/question-mark-vector-icon.jpg"}
                            alt="avatart"
                            width={100}
                            height={100}
                            className="w-16 h-16"
                        />
                    </div>
                    <p className="text-center text-xl mt-1 py-1" style={{background: `${currentTeam.color}`}}>{currentPlayer.name}</p>
                </div>

                <div className="flex flex-wrap">
                    {teams.slice(Math.ceil(teams.length / 2)).map(team => (
                        <div key={team.id!} className="rounded p-1" style={{ background: `${team.color}` }} >
                            <div>{team.name}</div>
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
    )
}