import { useFrame } from "@react-three/fiber"
import { Vector3 } from "three"
import { easing } from "maath"
import { useRef } from "react"


type Rig = {
    position: React.RefObject<[number, number, number][]>
}

export function CameraRig({position}: Rig) {
    const characterPos = useRef(new Vector3());
    const desiredPos = useRef(new Vector3());
    const offSet =  useRef(new Vector3(5, 3, 2));
    const lookAtPos = useRef(new Vector3());
    const pathIndex = useRef(0);
    const prevPath = useRef(position.current);
    

    useFrame((state, delta) => {
        const positions = position.current;
        if(positions !== prevPath.current){
            pathIndex.current = 0;
            prevPath.current = positions;
        }

        if(positions?.[pathIndex.current]) {
            characterPos.current.set(...positions[pathIndex.current]);

            desiredPos.current.copy(characterPos.current).add(offSet.current);

            easing.damp3(
                state.camera.position,
                desiredPos.current,
                1,
                delta
            );

            easing.damp3(
                lookAtPos.current,
                characterPos.current,
                1,
                delta
            );

            state.camera.lookAt(lookAtPos.current);

            if (state.camera.position.distanceTo(desiredPos.current) < 0.3) {
                if (pathIndex.current < positions.length - 1) pathIndex.current++;
            }

        }
        
        
    })

    return null
}
