import CardUpload from "./cardUpload"
import type { Card } from "@/lib/types"
import MapBuilder from "./map_builder"

export default async function Page(){
    async function uploadCard(card: Card): Promise<{ ok: boolean, message: string }>{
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
            <CardUpload uploadCard={uploadCard}/>
            <MapBuilder />
        </div>
    )
}