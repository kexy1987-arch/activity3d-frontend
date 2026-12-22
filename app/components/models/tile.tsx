import { useTexture } from "@react-three/drei";

type Props = {
    field: string;
    position: [number, number, number]
}

export default function Tile({field, position}: Props) {
    let surface;

    switch(field){
        case "field1":
            surface = "/tileImgs/dblueR.jpg";
            break;

        case "field2":
            surface = "/tileImgs/greenR.jpg";
            break;
        
        case "field3":
            surface = "/tileImgs/lblueR.jpg";
            break;

        case "field4":
            surface = "/tileImgs/orangeR.jpg";
            break;

        case "field5":
            surface = "/tileImgs/pinkR.jpg";
            break;

        case "field6":
            surface = "/tileImgs/yellowR.jpg";
            break;

        default: surface = "/tileImgs/dblueR.jpg";


    }

    const texture = useTexture(surface);

    return (
        <>
            <mesh
                rotation={[-Math.PI / 2, 0, 1.58]}
                position={[position[0], position[1] + 0.0734, position[2]]}
            >
                <planeGeometry args={[1.9, 1.9]} />
                <meshStandardMaterial map={texture} />
            </mesh>
        </>
    );
}