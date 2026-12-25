"use client"

import { OrbitControls, Environment, Sky, View } from "@react-three/drei"
import CityWord from "../components/world/city"
import * as City from "../components/models/city_pack_models"
import { Canvas, useThree, useFrame } from "@react-three/fiber"
import { useEffect, useRef, useState } from "react"
import * as THREE from "three"
import { updateMapObjects, getMapObjects } from "@/lib/actions"

export type MapObject = {
    name: keyof typeof City;
    position: [number, number, number];
    rotation: [number, number, number];
}

function MouseTracker({setSelected, isRotating}: {isRotating: boolean, setSelected: React.Dispatch<React.SetStateAction<[number, number, number]>>}): null {
    const { pointer, camera, raycaster } = useThree();

    const ground = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);
    const intersection = new THREE.Vector3();

    useFrame(() => {
        if (isRotating) return null;
        raycaster.setFromCamera(pointer, camera);

        if (raycaster.ray.intersectPlane(ground, intersection)) {
            setSelected(prev => [intersection.x, prev[1], intersection.z]);
        }

        return null;
    });

    return null;
}


export default function MapBuilder(){
    const [selected, setSelected] = useState<keyof typeof City | undefined>();
    const [pos, setPos] = useState<[number, number, number]>([0, 0, 0]);
    const [objectList, setObjectList] = useState<MapObject[]>([]);
    const [rotation, setRotation] = useState<[number, number, number]>([0, 0, 0]);
    const [isRotating, setIsRotating] = useState(false);
    const rotationRef = useRef(0);
    const [redoList, setRedoList] = useState<MapObject[]>([]);

    function setSelection(val: keyof typeof City){
        setPos([pos[0], 0, pos[2]]);
        setRotation([0, 0, 0]);
        if(selected){
            console.log("!SELECTED")
            setSelected(undefined);
            return;
        } else {
            console.log("SELECTED");
            setSelected(val);
            return;
        }
    }

    function placeObject(){
        if(!selected || !pos) return;
        const obj = {
            name: selected,
            position: pos,
            rotation: rotation
        }

        setObjectList(prev => ([...prev, obj]))

        setSelected(undefined);
        rotationRef.current = 0;
    }

    function makeModel({name, position, rotation}:MapObject){
        if(!name) return;
        const Component = City[name as keyof typeof City];

        if(!Component) return null;
        
        return <Component position={position} rotation={rotation}/>
    }

    function rotateObject(e: React.MouseEvent){
        if(!isRotating) return;
        e.stopPropagation();
        
        if(e.buttons & 2){
            const last = rotationRef.current;

            if( last > e.movementX){
                rotationRef.current -= e.movementX * 0.1;                
            }
            
            if(last < e.movementX){
                rotationRef.current += e.movementX * 0.1;                
            }

            console.log("Rotation: ", rotationRef.current);
            setRotation([0, rotationRef.current * (Math.PI / 180), 0])
        }
    }

    function rotationEnd(){
        setIsRotating(false);
    }

    function setHeigth(e: KeyboardEvent){
        if (e.key === "ArrowUp" || e.key === "ArrowDown") {
            e.preventDefault();
        }
        if(e.key === "ArrowUp"){
            setPos(prev => [prev[0], prev[1] + 0.01, prev[2]]);
            return;
        }

        if (e.key === "ArrowDown") {
            setPos(prev => [prev[0], prev[1] - 0.01, prev[2]]);
            return;
        }  
    }

    function removeLastObj(){
        setRedoList(objectList);
        setObjectList(prev => prev.slice(0, prev.length -1));
    }

    function redoObject(){
        if(redoList.length) setObjectList(redoList);
    }

    async function loadMap(){
        const map = await getMapObjects();
        if(map.length) setObjectList(map);
    }

    async function saveMap(){
        const sure = window.confirm("Changes are not reversible!!!");
        if(sure){
            const update = await updateMapObjects(objectList);
            const results = await update;
            if(results.ok){
                alert("MAP UPDATED")
            }
        }
    }

    async function resetMap(){
        const sure = window.confirm("Are you sure?");
        if(sure){
            setObjectList([]);
        }
    }

    useEffect(() => {
        window.addEventListener("keydown", setHeigth);

        return () => {
            window.removeEventListener("keydown", setHeigth);
        };
    }, []);
    
    return (
        <div className="h-[800px]">
            <Canvas camera={{ position: [0, 20, 0] }} className="h-[80%]" onClick={() => placeObject()} onMouseDown={() => setIsRotating(true)} onPointerMove={(e) => rotateObject(e)} onMouseUp={() => rotationEnd()}>
                <MouseTracker isRotating={isRotating} setSelected={setPos}/>
                <gridHelper 
                                        args={[400, 400, "red", "gray"]} 
                                        position={[0, 0.01, 0]}
                                        renderOrder={10}
                                        />
                <OrbitControls 
                    enabled 
                    mouseButtons={{
                        LEFT: THREE.MOUSE.ROTATE,
                        MIDDLE: THREE.MOUSE.DOLLY,
                        RIGHT: selected ? undefined : THREE.MOUSE.PAN,
                    }}
                    />
                <Sky
                    distance={450000}
                    sunPosition={[30, 20, 0]}
                    inclination={1}
                    azimuth={2}
                />
                <Environment preset="city" />
                <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
                    <planeGeometry args={[200, 400]} />
                    <meshStandardMaterial color="green" />
                </mesh>
                <CityWord />
                {selected && makeModel({name: selected, position: pos, rotation: rotation})}
                {objectList.length && objectList.map((obj, i) => 
                    <group key={obj.name + i}>
                        {makeModel(obj)}
                    </group>
                )}
            </Canvas>
            <div className="p-4 flex w-fit justify-between">
                <button onClick={() => removeLastObj()} className="bg-red-500 p-2 rounded shadow-[var(--shadow)]">Undo</button>
                <button onClick={() => redoObject()} className="bg-yellow-500 p-2 rounded shadow-[var(--shadow)]">Redo</button>
                <button onClick={() => saveMap()} className="bg-green-500 p-2 rounded shadow-[var(--shadow)]">Save Map</button>
                <button onClick={() => loadMap()} className="bg-blue-500 p-2 rounded shadow-[var(--shadow)]">Load Map</button>
                <button onClick={() => resetMap()} className="bg-red-500 p-2 rounded shadow-[var(--shadow)]">Reset Map</button>
            </div>
            <div className="overflow-x-scroll w-full p-3 bg-green-700">
                <div className="flex gap-2 w-fit">
                    {Object.entries(City).map(([name, Component]) => (
                        <div
                            key={name}
                            className="h-40 w-50 overflow-hidden border-3 bg-blue-100"
                            onClick={() => setSelection(name as keyof typeof City)}
                        >
                            <View className="h-full w-full">
                                <ambientLight intensity={2} />
                                <Component />
                            </View>
                        </div>
                    ))}
                </div>

                <Canvas
                    className="!fixed !inset-0 !pointer-events-none"
                    camera={{position: [0, 2, 2]}}
                >
                    <View.Port />
                </Canvas>    
            </div>
            
        </div>
    )
}