import { Team, PathPos, WallProps } from "./types";
import type { Map } from "./map";

//-------------------------------------
// TitleCase
//-------------------------------------

export function titleCase(str: string): string {
    if(!str) return "";
    const splitted = str.split(" ");
    const titleCaseArray = splitted.map(str => str[0].toUpperCase() + str.slice(1));

    return titleCaseArray.join(" ");
}

//-------------------------------------
// Microsecond Date to String
//-------------------------------------

export function microsecondDateToString(dateStr: string): string{
    const fixed = dateStr.replace(/\.\d+/, "");
    const date = new Date(fixed);
    return date.getHours() + ":" + date.getMinutes() + " " + date.toLocaleDateString();
    }

//-------------------------------------
// Team Ready Check
//-------------------------------------

export function teamReadyCheck(team: Team, readyPlayers: Record<string, boolean>): boolean{
    const readies = [];
        for(const player of team.players){            
            readies.push(readyPlayers[player.id!]);
        }  
        
        console.log("READIES: ", readies)
    
    const res = readies.every(v => v === true);

    return res;
}

//-------------------------------------
//  Path Position Maker
//-------------------------------------

export function pathPos({ start, start1, start2, step, step1, step2, length, counter = 0 }: PathPos): [number, number, number][] {
    if (counter >= length) return [];
    const positions: [number, number, number][] = [];
    positions.push([Number(start.toFixed(1)), Number(start1.toFixed(1)), Number(start2.toFixed(1))]);
    return [
        ...positions,
        ...pathPos({
            start: start + step,
            start1: start1 + step1,
            start2: start2 + step2,
            step,
            step1,
            step2,
            length,
            counter: counter + 1
        })
    ];
}

//-------------------------------------
// Path Position Repeater
//-------------------------------------

export function pathPosRepeater(pathPos: [number, number, number][], xOrY: boolean, amount: number, step = 1 ): [number, number, number][][]{
    const multiplied: [number, number, number][][] = [];
    const target = amount > 0 ? step : step * -1;

    for(let i = 0; Math.abs(i) < Math.abs(amount); i += target){
        const updated = pathPos.map(pos => {
            const newPos: [number, number, number] = [...pos];
            newPos[xOrY ? 0 : 2] = Number((pos[xOrY ? 0 : 2] + i).toFixed(1))
            return newPos;
        }            
        );
        multiplied.push(updated)
    }
    return multiplied
}

//-------------------------------------
//  Random Float
//-------------------------------------

function randFloat(min: number, max: number): number {
    return Math.random() * (max - min) + min;
}

//-------------------------------------
//  Random Rotate
//-------------------------------------

function randRotate(): number{
    return Math.random() * Math.PI * 2;
}

//-------------------------------------
//  Random Path Tilted
//-------------------------------------

export function randomPathTilted({x= 1, y= 1, z= 1, scale = 0, rotate = true}, length: number, width: number, step = 1): WallProps[][]{
    const results: WallProps[][] = [];
    for(let j = z; j <= z + width; j += step){

        const lengthOutput: WallProps[] = [];

        for (let i = x; i <= x + length; i += step) {
        
            const props: WallProps = {
                pos: [
                    randFloat(x + i, x + i + step),
                    randFloat((y + i) * -1, (y + i + step) * -1),
                    randFloat(z + j, z + j + step)
                ],
                scale: scale === 0 ? randFloat(0.5, 1.2) : scale,
                rotation: [
                    rotate ? randRotate() : 0,
                    rotate ? randRotate() : 0,
                    rotate ? randRotate() : 0
                ]
            }
        
            lengthOutput.push(props);
        }
        
        results.push(lengthOutput);
    }
    return results;
}

//-------------------------------------
//  Random Path Flat
//-------------------------------------

export function randomPathFlat({ x = 1, y = 1, z = 1}, length: number, width: number, step = 1): WallProps[][] {
    const results: WallProps[][] = [];
    for (let j = z; j <= z + width; j += step) {

        const lengthOutput: WallProps[] = [];

        for (let i = x; i <= x + length; i += step) {

            const props: WallProps = {
                pos: [
                    randFloat(x + i, x + i + step),
                    randFloat((y), (y)),
                    randFloat(z + j, z + j + step)
                ],
                scale: randFloat(0.5, 1.2),
                rotation: [
                    0,
                    randRotate(),
                    0
                ]
            }

            lengthOutput.push(props);
        }

        results.push(lengthOutput);
    }
    return results;
}

//-------------------------------------
//  Stream
//-------------------------------------

export async function stream(roomId: string, senderId: string, videoRef: React.RefObject<HTMLVideoElement | null>, ws: WebSocket, pcRef: React.RefObject<RTCPeerConnection | null>){
    const video = videoRef.current;
    if(!video) return;
    const stream = await navigator.mediaDevices.getUserMedia({
        video: true,
        audio: true
    })

    video.srcObject = stream;
    
    const pc = pcRef.current = new RTCPeerConnection();

    exchangeICE(pcRef, ws);

    stream.getTracks().forEach(track => {
        pc.addTrack(track, stream)
    })
    const offer = await pc.createOffer();
    await pc.setLocalDescription(offer);
    ws.send(JSON.stringify({
        room_id: roomId,
        sender_id: senderId,
        event: "camera",
        type: "offer",
        offer
    }))
}

//-------------------------------------
//  Stream Receiver
//-------------------------------------

export async function steamReceive(pcRef: React.RefObject<RTCPeerConnection | null>, ws: WebSocket,  offer: RTCSessionDescriptionInit){
    if(pcRef.current){
        await pcRef.current.setRemoteDescription(offer);
        const answer = await pcRef.current.createAnswer();
        await pcRef.current.setLocalDescription(answer);
        ws.send(JSON.stringify({
            event: "camera",
            type: "answer",
            answer,
        }))
    }
    
}

//-------------------------------------
//  ICE Exchange
//-------------------------------------

export function exchangeICE(pcRef: React.RefObject<RTCPeerConnection | null>, ws: WebSocket){

    if(pcRef.current){
        pcRef.current.onicecandidate = e => {
            if (e.candidate) {
                ws.send(JSON.stringify({
                    event: "camera",
                    type: "ice",
                    candidate: e.candidate
                }))
            }
        }
    }
    
}

//-------------------------------------
//  Recevie Stream
//-------------------------------------



export async function recevieStream(offer: RTCSessionDescriptionInit, ws: WebSocket, remoteVideoRef: React.RefObject<HTMLVideoElement | null>, pcRef: React.RefObject<RTCPeerConnection | null>){
    
    if(pcRef.current){
        pcRef.current.ontrack = e => {
            remoteVideoRef.current!.srcObject = e.streams[0];
        }

        exchangeICE(pcRef, ws)

        console.log("RECEIVE")

        await steamReceive(pcRef, ws, offer);
    }
    
}

export function clearCanvas( canvasRef: React.RefObject<HTMLCanvasElement | null>){
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    ctx.beginPath()
    
}


//--------------------------------------------
// Set Route
//----------------------------------------


export function setRoute(startNum: number, endNum: number, map: Map): [number, number, number][] {
    let start = "start";
    let end = "finish";

    if (startNum === 0) {
        start = "start";
    } else if(startNum >= 49){
        start = "finish"
    }else {
        start = `s${startNum}`;
    }

    if (endNum >= 49) {
        end = "finish";
    } else if( endNum === 0) {
        end = "start"
    } else {
        end = `s${endNum}`;
    }

    const pos = map.findRoute(start, end);

    if (pos && pos.length) return pos.map(p => p.position);

    return [map.start.position];
}