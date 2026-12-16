"use client"

import { memo } from "react";
import * as City from "../models/city_pack_models"
import map from "@/lib/map";
import { Fragment } from "react";
import { pathPos } from "@/lib/helpers";

type Junction = {
    name: string,
    type: string,
    pos: [number, number, number]
}

const roadHeigth = -0.06;


const junctionPositions = map.getJunctionPositions();
junctionPositions.forEach(p => p.pos[1] = roadHeigth);
console.log(junctionPositions);
const roadPositions = map.getRoadStartAndEndPos();
roadPositions.forEach(p => {
    p.start[1] = roadHeigth;
    p.end[1] = roadHeigth;
});


function makeRoad(road: {startName: string, endName: string, start: [number, number, number], end: [number, number, number]}){
    const path: [number, number, number][] = [];

    if(road.start[0] !== road.end[0]){ 
        const step = road.start[0] > road.end[0] ? -2 : 2;

        for (let x = road.start[0]; x !== road.end[0]; x += step){
            path.push([x, road.start[1], road.start[2]]);
        }
    }

    if (road.start[2] !== road.end[2]) {
        const step = road.start[2] > road.end[2] ? -2 : 2;

        for (let z = road.start[2]; z !== road.end[2]; z += step) {
            path.push([road.start[0], road.start[1], z]);
        }
    }

    return path.slice(1).map(p => (
        <Fragment key={`straight-${p[0]}-${p[2]}`}>
            <City.RoadStraigth position={p} rotation={road.start[0] !== road.end[0] ? [0, Math.PI / 2, 0] : [0, 0, 0]} label={`${road.startName}-${road.endName}`} />
        </Fragment>
    ))
}

function rotateJunction(type: string): [number, number, number] {

    function quarterTurns(quarter: number): number {
        return quarter * (Math.PI / 2);
    }

    switch (type) {
        case "leftT":
            return [0, quarterTurns(3), 0];

        case "rigthT":
            return [0, quarterTurns(1), 0];

        case "topT":
            return [0, quarterTurns(2), 0];

        case "bottomT":
            return [0, quarterTurns(4), 0];

        case "cornerBL":
            return [0, quarterTurns(3), 0];

        case "cornerBR":
            return [0, quarterTurns(2), 0];

        case "cornerTL":
            return [0, quarterTurns(4), 0];

        case "cornerTR":
            return [0, quarterTurns(1), 0];

        default:
            return [0, 0, 0];

    }
}

function makeJunction(junction: Junction) {

    switch (junction.type) {
        case "leftT":
            return <City.RoadTSplit position={junction.pos} rotation={rotateJunction(junction.type)} label={junction.name} />

        case "rigthT":
            return <City.RoadTSplit position={junction.pos} rotation={rotateJunction(junction.type)} label={junction.name} />

        case "topT":
            return <City.RoadTSplit position={junction.pos} rotation={rotateJunction(junction.type)} label={junction.name} />

        case "bottomT":
            return <City.RoadTSplit position={junction.pos} rotation={rotateJunction(junction.type)} label={junction.name} />

        case "cornerBL":
            return <City.RoadCorner position={junction.pos} rotation={rotateJunction(junction.type)} label={junction.name} />

        case "cornerBR":
            return <City.RoadCorner position={junction.pos} rotation={rotateJunction(junction.type)} label={junction.name} />

        case "cornerTL":
            return <City.RoadCorner position={junction.pos} rotation={rotateJunction(junction.type)} label={junction.name} />

        case "cornerTR":
            return <City.RoadCorner position={junction.pos} rotation={rotateJunction(junction.type)} label={junction.name} />

        case "cross":
            return <City.RoadJunction position={junction.pos} rotation={rotateJunction(junction.type)} label={junction.name} />

        default:
            return <City.RoadStraigth position={junction.pos} rotation={[0, junction.pos[0] === 80 || junction.pos[0] === -80 ? 0 : Math.PI / 2, 0]} label={junction.name} />

    }

}


function city(){

    return(
        <>
            {junctionPositions.map((junction, i) => (
                <Fragment key={junction.name + i}>
                    {makeJunction(junction)}
                </Fragment>
            ))}
            {roadPositions.map((r, i) => (
                <Fragment key={"road" + i}>
                    {makeRoad(r)}
                </Fragment>
            ))}
            <City.BigBuilding position={[0, 0, -2.1]} scale={0.5}/>
            <City.BrownBulding position={[5, 0, -2]} scale={0.5} />
            <City.BuildingGreen position={[10, 0, -2]} scale={0.5} />
            <City.BuildingRed position={[15, 0, -2]} scale={0.5} />
            <City.BuildingRedCorner position={[20, 0, -4]} scale={0.5} />
            <City.Car position={[0, 0 , -0.3]} rotation={[0, Math.PI /2, 0]} scale={0.3}/>
        </>
    )
}

  

const CityWord = memo(city)

export default CityWord;