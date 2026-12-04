import Game from "./game";
import { getCard } from "@/lib/actions";

type Props = {
    params: {
        roomId: string,
    };
    searchParams: {
        playerId: string
    }
}

export default async function Page({ params, searchParams }: Props) {
    const backendUrl = process.env.BACKEND_URL
    const { roomId } = await params
    const { playerId } = await searchParams
    const playerReq = await fetch(`${backendUrl}/players/${playerId}`);
    const player = await playerReq.json();
    

    return <Game roomId={roomId} player={player}/>
}