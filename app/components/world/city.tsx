import { memo } from "react";
import Tile from "../models/tile";
import * as City from "../models/city_pack_models"
import { pathPos } from "@/lib/helpers";
import map from "@/lib/map";




function city(){

    const straigthRoadPath = pathPos({ start: 80, start1: 0, start2: -180, step: 0, step1: 0, step2: 2, length: 180, counter: 0 });
    console.log(map);

    return(
        <>
            {straigthRoadPath.map((pos, i) => (
                <City.RoadStraigth key={"sr1" + i} position={pos} />
            ))}
            <City.RoadStraigth position={[80, 0, -180]}/>
            <City.RoadCorner position={[0, 0, 2]} />
            <City.RoadCornerCurved position={[0, 0, 4]} />
            <City.RoadJunction position={[0, 0, 6]} />
            <City.RoadStraigthCrossing position={[0, 0, 8]} />
            <City.RoadTSplit position={[0, 0, -2]} />

            
        </>
    )
}

  

const CityWord = memo(city)

export default CityWord;