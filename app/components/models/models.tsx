import { useGLTF, useAnimations } from "@react-three/drei"
import React, { JSX, useRef } from "react"
import { SkeletonUtils } from "three/examples/jsm/Addons.js"
import { useMemo, useEffect } from "react"
import * as THREE from "three";
import { useFrame } from "@react-three/fiber";

type PrimitiveProps = Omit<JSX.IntrinsicElements['primitive'], 'object'>


export function Man({ 
    color, 
    position, 
    setIsPlayerArrived,
    currentPlayerPositionRef,
    ...props }: PrimitiveProps 
    & { animation?: string, 
        color?: string, 
        position: React.RefObject<[number, number, number][]>, 
        setIsPlayerArrived: (val: string) => void,
        currentPlayerPositionRef: React.RefObject<[number, number, number] | null>
    }) {

    const { scene, animations } = useGLTF('/models/man.glb')
    const groupRef = useRef<THREE.Group>(null);
    const target = useRef(new THREE.Vector3());
    const direction = useRef(new THREE.Vector3);
    const pathIndex = useRef(0);
    const previousRoute = useRef(position.current);
    const arrivalRef = useRef(false);

    const cloned = useMemo(() => {
        const c = SkeletonUtils.clone(scene);
        if(color){
            c.traverse(obj => {
                if (obj instanceof THREE.Mesh) {

                    if (obj.name === "Casual2_Body_1") {
                        if (Array.isArray(obj.material)) {
                            obj.material = obj.material.map(m => {
                                if ("color" in m) {
                                    const clonedMat = m.clone();
                                    clonedMat.color.set(color);
                                }
                                return m
                            })
                        } else if ("color" in obj.material) {
                            const clonedMat = obj.material.clone();
                            clonedMat.color.set(color);
                            obj.material = clonedMat;
                        }
                    }
                }
            })
        }
        
        return c;

    }, [scene, color])

    useEffect(() => {
        if (!groupRef.current) return;

        groupRef.current.position.set(
            position.current[pathIndex.current][0],
            position.current[pathIndex.current][1],
            position.current[pathIndex.current][2]
        );
    }, [])
    
    const { actions } = useAnimations(animations, cloned);
    const movingRef = useRef(false);

    useEffect(() => {
        actions["CharacterArmature|Idle"]
            ?.reset()
            .fadeIn(0.3)
            .play();
    }, [actions]);

    useFrame((_, delta) => {
        if(position.current.length <= 1) return;
        if (previousRoute.current !== position.current) {
            previousRoute.current = position.current;
            
            pathIndex.current = 0;
            arrivalRef.current = false;

            if (
                groupRef.current &&
                position.current.length > 0
            ) {
                groupRef.current.position.set(
                    ...position.current[0]
                );
            }
        }


        if (!groupRef.current || !position.current) return;
        const positions = position.current

        target.current.set(...positions[pathIndex.current]);

        direction.current.subVectors(target.current, groupRef.current.position);

        const distance = direction.current.length();
        const moving = distance > 0.3;

        groupRef.current.rotation.y =
            Math.atan2(
                direction.current.x,
                direction.current.z
            );

        if(moving) {
            direction.current.normalize();

            const speed = 10;
            const step = speed * delta;

            groupRef.current.position.add(
                direction.current.multiplyScalar(Math.min(step, distance))
            );

            if (groupRef.current) {
                const { x, y, z } = groupRef.current.position;

                currentPlayerPositionRef.current = [x, y, z]
            }
        }

        if (moving !== movingRef.current) {
            movingRef.current = moving;

            const idle = actions["CharacterArmature|Idle"];
            const walk = actions["CharacterArmature|Run"];

            if (moving) {
                idle?.fadeOut(0.2);

                walk
                    ?.reset()
                    .fadeIn(0.2)
                    .play();
            } else {
                walk?.fadeOut(0.2);

                idle
                    ?.reset()
                    .fadeIn(0.2)
                    .play();


                
            }
        }

        if( !moving) {
            if (pathIndex.current !== positions.length - 1) {
                pathIndex.current++;
            } else if (!arrivalRef.current) {
                arrivalRef.current = true;
                setIsPlayerArrived(color!);
                currentPlayerPositionRef.current = null

                console.log("arrived")
            }
        } 
        
    });


    return (
        <group ref={groupRef}>
            <primitive object={cloned} {...props} />
        </group>
        )
}

export function Woman({ animation = "Idle", color, ...props }: PrimitiveProps & { animation?: string, color?: string }) {
    const { scene, animations } = useGLTF('/models/woman.glb')
    const cloned = useMemo(() => {
        const c = SkeletonUtils.clone(scene);
        if (color) {
            c.traverse(obj => {
                if (obj instanceof THREE.Mesh) {

                    if (obj.name === "Casual2_Body_1") {
                        if (Array.isArray(obj.material)) {
                            obj.material = obj.material.map(m => {
                                if ("color" in m) {
                                    const clonedMat = m.clone();
                                    clonedMat.color.set(color);
                                }
                                return m
                            })
                        } else if ("color" in obj.material) {
                            const clonedMat = obj.material.clone();
                            clonedMat.color.set(color);
                            obj.material = clonedMat;
                        }
                    }
                }
            })
        }

        return c;

    }, [scene, color])

    const { actions } = useAnimations(animations, cloned);

    useEffect(() => {
        Object.values(actions).forEach(a => a!.stop())

        const action = actions[`CharacterArmature|${animation}`]
        if (action) {
            action.reset().fadeIn(0.3).play()
        }

    }, [animation])

    return <primitive object={cloned} {...props} />
}

export function Grass(props: PrimitiveProps) {
    const { scene } = useGLTF('/models/grass.glb')
    const cloned = useMemo(() => SkeletonUtils.clone(scene), [scene])
    return <primitive object={cloned} {...props} />
}

export function TallGrass(props: PrimitiveProps) {
    const { scene } = useGLTF('/models/tall_grass.glb')
    const cloned = useMemo(() => SkeletonUtils.clone(scene), [scene])
    return <primitive object={cloned} {...props} />
}

export function GrassPatch(props: PrimitiveProps) {
    const { scene } = useGLTF('/models/grass_patch.glb')
    const cloned = useMemo(() => SkeletonUtils.clone(scene), [scene])
    return <primitive object={cloned} {...props} />
}

export function FlowerGroup(props: PrimitiveProps) {
    const { scene } = useGLTF('/models/flower_group.glb')
    const cloned = useMemo(() => SkeletonUtils.clone(scene), [scene])
    return <primitive object={cloned} {...props} />
}

export function Bush(props: PrimitiveProps) {
    const { scene } = useGLTF('/models/flowers_bush.glb')
    const cloned = useMemo(() => SkeletonUtils.clone(scene), [scene])
    return <primitive object={cloned} {...props} />
}

export function Pine(props: PrimitiveProps) {
    const { scene } = useGLTF('/models/pine.glb')
    const cloned = useMemo(() => SkeletonUtils.clone(scene), [scene])
    return <primitive object={cloned} {...props} />
}

export function Tree1(props: PrimitiveProps) {
    const { scene } = useGLTF('/models/tree1.glb')
    const cloned = useMemo(() => SkeletonUtils.clone(scene), [scene])
    return <primitive object={cloned} {...props} />
}

export function Tree2(props: PrimitiveProps) {
    const { scene } = useGLTF('/models/tree2.glb')
    const cloned = useMemo(() => SkeletonUtils.clone(scene), [scene])
    return <primitive object={cloned} {...props} />
}

export function Tree6(props: PrimitiveProps) {
    const { scene } = useGLTF('/models/tree6.glb')
    const cloned = useMemo(() => SkeletonUtils.clone(scene), [scene])
    return <primitive object={cloned} {...props} />
}

export function Plant(props: PrimitiveProps) {
    const { scene } = useGLTF('/models/plant.glb')
    const cloned = useMemo(() => SkeletonUtils.clone(scene), [scene])
    return <primitive object={cloned} {...props} />
}

export function Rocks(props: PrimitiveProps) {
    const { scene } = useGLTF('/models/rocks.glb')
    const cloned = useMemo(() => SkeletonUtils.clone(scene), [scene])
    return <primitive object={cloned} {...props} />
}

export function RockMed(props: PrimitiveProps) {
    const { scene } = useGLTF('/models/rock_med.glb')
    const cloned = useMemo(() => SkeletonUtils.clone(scene), [scene])
    return <primitive object={cloned} {...props} />
}

export function RockMed2(props: PrimitiveProps) {
    const { scene } = useGLTF('/models/rock_med2.glb')
    const cloned = useMemo(() => SkeletonUtils.clone(scene), [scene])
    return <primitive object={cloned} {...props} />
}

export function RockPathRound(props: PrimitiveProps) {
    const { scene } = useGLTF('/models/rock_path_round.glb')
    const cloned = useMemo(() => SkeletonUtils.clone(scene), [scene])
    return <primitive object={cloned} {...props} />
}

export function RockPathSmall(props: PrimitiveProps) {
    const { scene } = useGLTF('/models/rock_path_small.glb')
    const cloned = useMemo(() => SkeletonUtils.clone(scene), [scene])
    return <primitive object={cloned} {...props} />
}

