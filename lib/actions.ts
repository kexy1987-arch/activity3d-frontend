"use server"

import { Card } from "./types";

const backendUrl = process.env.BACKEND_URL

type CardRes = {
    card: Card;
}

export async function getCard(score: number): Promise<CardRes>{
    "use server"
    const cardsReq = await fetch(`${backendUrl}/game/get-card?score=${score}`);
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