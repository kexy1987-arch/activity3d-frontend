"use server"

const backendUrl = process.env.BACKEND_URL

import type { MapObject } from "@/app/manager/map_builder"

type WordRes = {
    ok: true;
    word: {
        open: boolean,
        word: string
    }
}

export async function getWord(score: number, field: string, roomId: string): Promise<WordRes>{
    "use server"
    const cardsReq = await fetch(`${backendUrl}/game/get-card?score=${score}&field=${field}&room_id=${roomId}`);
    return await cardsReq.json();
}

export async function checkAnswer(room_id: string, word: string, answer: string, answering_team_id: string, score: number, open: boolean){
    "use server"
    const decisionReq = await fetch(`${backendUrl}/game/check-answer`, {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify({
            room_id,
            word,
            answer,
            answering_team_id,
            score,
            open
        })
    })

    return await decisionReq.json();

    
}

export async function updateMapObjects(list: MapObject[]){
    "use server"

    const updateReq = await fetch(`${backendUrl}/game_manager/board/map_objects`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
            list
        })
    })

    return await updateReq.json();
}