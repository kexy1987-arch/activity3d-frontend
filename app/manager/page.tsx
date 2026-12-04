import CardUpload from "./cardUpload"
import type { Card } from "@/lib/types"
import { getCard } from "@/lib/actions"

export default async function Page(){
    async function uploadCard(card: Card){
        "use server"
        const uploadReq = await fetch(`${process.env.BACKEND_URL}/game-manager/card-upload`, {
            method: "POST",
            headers: {"Content-Type": "application/json"},
            body: JSON.stringify(card)
        })

        const res = await uploadReq.json()

        return res;
    }

    return(
        <div>
            <CardUpload uploadCard={uploadCard} getCard={getCard}/>
        </div>
    )
}