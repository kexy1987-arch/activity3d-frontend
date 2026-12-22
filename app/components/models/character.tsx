import { Man, Woman } from "@/app/components/models/models"
import { CharacterProps } from "@/lib/types"


export function Character({ gender, position, animation = "Idle", color, scale, setIsPlayerArrived, currentPlayerPositionRef }: CharacterProps) {

    if (gender === "man") {
        return <Man position={position} animation={animation} color={color} scale={scale} setIsPlayerArrived={setIsPlayerArrived} currentPlayerPositionRef={currentPlayerPositionRef}/>
    }

    return <Woman position={position} animation={animation} color={color} scale={scale} setIsPlayerArrived={setIsPlayerArrived} currentPlayerPositionRef={currentPlayerPositionRef} />
}
