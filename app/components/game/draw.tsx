"use client"

import { useRef } from "react"
import { clearCanvas } from "@/lib/helpers";

type Props = {
    wsRef: React.RefObject<WebSocket | null>;
    currentPlayerId: string;
    playerId: string;
    posRef: React.RefObject<{x: number, y: number}>
    canvasRef: React.RefObject<HTMLCanvasElement | null>
}

export default function Draw({canvasRef, wsRef, currentPlayerId, playerId, posRef}: Props){
    const drawing = useRef(false);
    const lastPos = useRef({ x: 0, y: 0});

    function sendPos(pos: {x: number, y: number}, event: string){
        const ws = wsRef?.current;
        

        if(!ws) return;

        ws.send(JSON.stringify({
            event: event,
            pos
        }))
    }

    function startDrawing(e: React.PointerEvent<HTMLCanvasElement>){
        if (currentPlayerId !== playerId) return;
        drawing.current = true;
        const canvas = canvasRef.current;
        if(!canvas) return;

        const rect = canvas.getBoundingClientRect();

        const x = (e.clientX - rect.left) * (canvas.width / rect.width);
        const y = (e.clientY - rect.top) * (canvas.height / rect.height);

        sendPos({x, y}, "start_drawing")

        lastPos.current = {
            x,
            y
        }
    }

    function draw(e: React.PointerEvent<HTMLCanvasElement>){
        if (currentPlayerId !== playerId) return;
        if(!drawing.current) return;

        const canvas = canvasRef.current;
        if(!canvas) return;

        const ctx = canvas.getContext("2d");
        if(!ctx) return;
        const rect = canvas.getBoundingClientRect();

        const x = (e.clientX - rect.left) * (canvas.width / rect.width);
        const y = (e.clientY - rect.top) * (canvas.height / rect.height);

        sendPos({x,y}, "drawing")

        ctx.beginPath();
        ctx.moveTo(lastPos.current.x, lastPos.current.y);
        ctx.lineTo(x, y);
        ctx.stroke();

        lastPos.current = {x, y};
        
    }

    function stopDrawing(){
        if (currentPlayerId !== playerId) return;
        drawing.current = false;
    }

    function clear(canvasRef: React.RefObject<HTMLCanvasElement | null>){
        const ws = wsRef.current;

        if(!ws) return;

        ws.send(JSON.stringify({
            event: "clear_canvas"
        }))

        clearCanvas(canvasRef);
        
    }


    return (
        <div className="relative">
            {playerId === currentPlayerId && <button className="bg-red-500 px-2 mb-2 rounded" onClick={() => clear(canvasRef)}>Clear Board</button>}
            <canvas 
                ref={canvasRef}
                width={400}
                height={200}
                onPointerDown={(e) => startDrawing(e)}
                onPointerMove={(e) => draw(e)}
                onPointerUp={() => stopDrawing()}
                onPointerLeave={stopDrawing}
                className="bg-white rounded-xl m-[-5px] w-[80dvw]"
            />
        </div>
    )
}