const backendUrl = process.env.BACKEND_URL

export async function getCard(score: number, round: number){
    "use server"
    const cardsReq = await fetch(`${backendUrl}/game/get-card`, {
        method: "POST",
        headers: {"Content-Type": "application.json"},
        body: JSON.stringify({
            score,
            round
        })
    });
    const cards = await cardsReq.json();

    return cards
}