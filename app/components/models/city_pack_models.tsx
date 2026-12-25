import { useGLTF, Text } from "@react-three/drei"
import { JSX } from "react"
import { SkeletonUtils } from "three/examples/jsm/Addons.js"
import { useMemo } from "react"

export type PrimitiveProps = Omit<JSX.IntrinsicElements['primitive'], 'object'> & { scale?: number, rotation?: [number, number, number], position?: [number, number, number] };


export function RoadStraigth({label, ...props}: PrimitiveProps & {label?: string}) {
    const { scene } = useGLTF('/models/citypack/road_straigth.glb')
    const cloned = useMemo(() => SkeletonUtils.clone(scene), [scene])
    return ( 
    <group {...props}>
        <primitive object={cloned} />
            {label && (
                <Text
                    position={[0, 5, 0]}
                    fontSize={label === "s2S" ? 2 :0.5}
                    rotation={[Math.PI / 2, 0, 0]}
                    color="red"
                    anchorX="center"
                    anchorY="middle"
                >
                    {label}
                </Text>
            )}
    </group>
    )
    
}

export function RoadStraigthCrossing({ label, ...props }: PrimitiveProps & { label?: string }) {
    const { scene } = useGLTF('/models/citypack/road_straigth_crossing.glb')
    const cloned = useMemo(() => SkeletonUtils.clone(scene), [scene])
    return (
        <group {...props}>
            <primitive object={cloned} />
            {label && (
                <Text
                    position={[0, 5, 0]}
                    fontSize={2}
                    rotation={[Math.PI / 2, 0, 0]}
                    color="red"
                    anchorX="center"
                    anchorY="middle"
                >
                    {label}
                </Text>
            )}
        </group>
    )
}

export function RoadCorner({ label, ...props }: PrimitiveProps & { label?: string }) {
    const { scene } = useGLTF('/models/citypack/road_corner.glb')
    const cloned = useMemo(() => SkeletonUtils.clone(scene), [scene])
    return (
        <group {...props}>
            <primitive object={cloned} />
            {label && (
                <Text
                    position={[0, 5, 0]}
                    fontSize={2}
                    rotation={[Math.PI / 2, 0, 0]}
                    color="red"
                    anchorX="center"
                    anchorY="middle"
                >
                    {label}
                </Text>
            )}
        </group>
    )
}

export function RoadCornerCurved({ label, ...props }: PrimitiveProps & { label?: string }) {
    const { scene } = useGLTF('/models/citypack/road_corner_curved.glb')
    const cloned = useMemo(() => SkeletonUtils.clone(scene), [scene])
    return (
        <group {...props}>
            <primitive object={cloned} />
            {label && (
                <Text
                    position={[0, 5, 0]}
                    fontSize={2}
                    rotation={[Math.PI / 2, 0, 0]}
                    color="red"
                    anchorX="center"
                    anchorY="middle"
                >
                    {label}
                </Text>
            )}
        </group>
    )
}

export function RoadTSplit({ label, ...props }: PrimitiveProps & { label?: string }) {
    const { scene } = useGLTF('/models/citypack/road_tsplit.glb')
    const cloned = useMemo(() => SkeletonUtils.clone(scene), [scene])
    return (
        <group {...props}>
            <primitive object={cloned} />
            {label && (
                <Text
                    position={[0, 5, 0]}
                    fontSize={2}
                    rotation={[Math.PI / 2, 0, 0]}
                    color="red"
                    anchorX="center"
                    anchorY="middle"
                >
                    {label}
                </Text>
            )}
        </group>
    )
}

export function RoadJunction({ label, ...props }: PrimitiveProps & { label?: string }) {
    const { scene } = useGLTF('/models/citypack/road_junction.glb')
    const cloned = useMemo(() => SkeletonUtils.clone(scene), [scene])
    return (
        <group {...props}>
            <primitive object={cloned} />
            {label && (
                <Text
                    position={[0, 5, 0]}
                    fontSize={2}
                    rotation={[Math.PI / 2, 0, 0]}
                    color="red"
                    anchorX="center"
                    anchorY="middle"
                >
                    {label}
                </Text>
            )}
        </group>
    )
}

export function Adventurer(props: PrimitiveProps) {
    const { scene } = useGLTF('/models/citypack/Adventurer.glb')
    const cloned = useMemo(() => SkeletonUtils.clone(scene), [scene])
    return <primitive object={cloned} {...props} scale={0.3}/>
}

export function AnimatedWomen(props: PrimitiveProps) {
    const { scene } = useGLTF('/models/citypack/Animated Woman.glb')
    const cloned = useMemo(() => SkeletonUtils.clone(scene), [scene])
    return <primitive object={cloned} {...props} scale={0.1} />
}

export function Bench(props: PrimitiveProps) {
    const { scene } = useGLTF('/models/citypack/Bench.glb')
    const cloned = useMemo(() => SkeletonUtils.clone(scene), [scene])
    return <primitive object={cloned} {...props} scale={0.15} />
}

export function Bicycle(props: PrimitiveProps) {
    const { scene } = useGLTF('/models/citypack/Bicycle.glb')
    const cloned = useMemo(() => SkeletonUtils.clone(scene), [scene])
    return <primitive object={cloned} {...props} scale={0.16} />
}

export function BigBuilding(props: PrimitiveProps) {
    const { scene } = useGLTF('/models/citypack/Big Building.glb')
    const cloned = useMemo(() => SkeletonUtils.clone(scene), [scene])
    return <primitive object={cloned} {...props} scale={0.7} />
}

export function Billboard(props: PrimitiveProps) {
    const { scene } = useGLTF('/models/citypack/Billboard.glb')
    const cloned = useMemo(() => SkeletonUtils.clone(scene), [scene])
    return <primitive object={cloned} {...props} />
}

export function Box(props: PrimitiveProps) {
    const { scene } = useGLTF('/models/citypack/Box.glb')
    const cloned = useMemo(() => SkeletonUtils.clone(scene), [scene])
    return <primitive object={cloned} {...props} scale={0.6} />
}

export function BrownBulding(props: PrimitiveProps) {
    const { scene } = useGLTF('/models/citypack/Brown Building.glb')
    const cloned = useMemo(() => SkeletonUtils.clone(scene), [scene])
    return <primitive object={cloned} {...props} scale={0.8} />
}

export function BuildingGreen(props: PrimitiveProps) {
    const { scene } = useGLTF('/models/citypack/Building Green.glb')
    const cloned = useMemo(() => SkeletonUtils.clone(scene), [scene])
    return <primitive object={cloned} {...props} scale={0.8} />
}

export function BuildingRedCorner(props: PrimitiveProps) {
    const { scene } = useGLTF('/models/citypack/Building Red Corner.glb')
    const cloned = useMemo(() => SkeletonUtils.clone(scene), [scene])
    return <primitive object={cloned} {...props} />
}

export function BuildingRed(props: PrimitiveProps) {
    const { scene } = useGLTF('/models/citypack/Building Red.glb')
    const cloned = useMemo(() => SkeletonUtils.clone(scene), [scene])
    return <primitive object={cloned} {...props} />
}

export function BusStopSign(props: PrimitiveProps) {
    const { scene } = useGLTF('/models/citypack/Bus stop sign.glb')
    const cloned = useMemo(() => SkeletonUtils.clone(scene), [scene])
    return <primitive object={cloned} {...props} scale={0.04} />
}

export function BusStop(props: PrimitiveProps) {
    const { scene } = useGLTF('/models/citypack/Bus Stop.glb')
    const cloned = useMemo(() => SkeletonUtils.clone(scene), [scene])
    return <primitive object={cloned} {...props} scale={0.05} />
}

export function Bus(props: PrimitiveProps) {
    const { scene } = useGLTF('/models/citypack/Bus.glb')
    const cloned = useMemo(() => SkeletonUtils.clone(scene), [scene])
    return <primitive object={cloned} {...props} scale={0.8} />
}

export function Car(props: PrimitiveProps) {
    const { scene } = useGLTF('/models/citypack/Car.glb')
    const cloned = useMemo(() => SkeletonUtils.clone(scene), [scene])
    return <primitive object={cloned} {...props} scale={0.3} />
}

export function Cone(props: PrimitiveProps) {
    const { scene } = useGLTF('/models/citypack/Cone.glb')
    const cloned = useMemo(() => SkeletonUtils.clone(scene), [scene])
    return <primitive object={cloned} {...props} scale={0.3} />
}

export function DebrisPapers(props: PrimitiveProps) {
    const { scene } = useGLTF('/models/citypack/Debris Papers.glb')
    const cloned = useMemo(() => SkeletonUtils.clone(scene), [scene])
    return <primitive object={cloned} {...props} scale={0.3} />
}

export function Dumpster(props: PrimitiveProps) {
    const { scene } = useGLTF('/models/citypack/Dumpster.glb')
    const cloned = useMemo(() => SkeletonUtils.clone(scene), [scene])
    return <primitive object={cloned} {...props} scale={0.3} />
}

export function FenceEnd(props: PrimitiveProps) {
    const { scene } = useGLTF('/models/citypack/Fence End.glb')
    const cloned = useMemo(() => SkeletonUtils.clone(scene), [scene])
    return <primitive object={cloned} {...props} scale={0.6} />
}

export function FencePiece(props: PrimitiveProps) {
    const { scene } = useGLTF('/models/citypack/Fence Piece.glb')
    const cloned = useMemo(() => SkeletonUtils.clone(scene), [scene])
    return <primitive object={cloned} {...props} scale={0.6} />
}

export function Fence(props: PrimitiveProps) {
    const { scene } = useGLTF('/models/citypack/Fence.glb')
    const cloned = useMemo(() => SkeletonUtils.clone(scene), [scene])
    return <primitive object={cloned} {...props} scale={0.1} />
}

export function FireExit(props: PrimitiveProps) {
    const { scene } = useGLTF('/models/citypack/Fire Exit.glb')
    const cloned = useMemo(() => SkeletonUtils.clone(scene), [scene])
    return <primitive object={cloned} {...props} scale={0.8} />
}

export function FireHydrant(props: PrimitiveProps) {
    const { scene } = useGLTF('/models/citypack/Fire hydrant.glb')
    const cloned = useMemo(() => SkeletonUtils.clone(scene), [scene])
    return <primitive object={cloned} {...props} scale={0.6} />
}

export function FloorHole(props: PrimitiveProps) {
    const { scene } = useGLTF('/models/citypack/Floor Hole.glb')
    const cloned = useMemo(() => SkeletonUtils.clone(scene), [scene])
    return <primitive object={cloned} {...props} scale={0.6} />
}

export function FlowerPot(props: PrimitiveProps) {
    const { scene } = useGLTF('/models/citypack/Flower Pot.glb')
    const cloned = useMemo(() => SkeletonUtils.clone(scene), [scene])
    return <primitive object={cloned} {...props} scale={0.3} />
}

export function GbBlank(props: PrimitiveProps) {
    const { scene } = useGLTF('/models/citypack/Gb Blank.glb')
    const cloned = useMemo(() => SkeletonUtils.clone(scene), [scene])
    return <primitive object={cloned} {...props}/>
}

export function GreenHouse(props: PrimitiveProps) {
    const { scene } = useGLTF('/models/citypack/Greenhouse.glb')
    const cloned = useMemo(() => SkeletonUtils.clone(scene), [scene])
    return <primitive object={cloned} {...props} />
}

export function Mailbox(props: PrimitiveProps) {
    const { scene } = useGLTF('/models/citypack/Mailbox.glb')
    const cloned = useMemo(() => SkeletonUtils.clone(scene), [scene])
    return <primitive object={cloned} {...props} scale={0.8} />
}

export function Man(props: PrimitiveProps) {
    const { scene } = useGLTF('/models/citypack/Man.glb')
    const cloned = useMemo(() => SkeletonUtils.clone(scene), [scene])
    return <primitive object={cloned} {...props} scale={0.1} />
}

export function ManHoleCover(props: PrimitiveProps) {
    const { scene } = useGLTF('/models/citypack/Manhole Cover.glb')
    const cloned = useMemo(() => SkeletonUtils.clone(scene), [scene])
    return <primitive object={cloned} {...props} scale={0.3} />
}

export function MotorCycle(props: PrimitiveProps) {
    const { scene } = useGLTF('/models/citypack/Motorcycle.glb')
    const cloned = useMemo(() => SkeletonUtils.clone(scene), [scene])
    return <primitive object={cloned} {...props} scale={0.3} />
}

export function PickupTruck(props: PrimitiveProps) {
    const { scene } = useGLTF('/models/citypack/Pickup Truck.glb')
    const cloned = useMemo(() => SkeletonUtils.clone(scene), [scene])
    return <primitive object={cloned} {...props} scale={0.26} />
}

export function PizzaCorner(props: PrimitiveProps) {
    const { scene } = useGLTF('/models/citypack/Pizza Corner.glb')
    const cloned = useMemo(() => SkeletonUtils.clone(scene), [scene])
    return <primitive object={cloned} {...props} />
}

export function PlanerAndBushes(props: PrimitiveProps) {
    const { scene } = useGLTF('/models/citypack/Planter & Bushes.glb')
    const cloned = useMemo(() => SkeletonUtils.clone(scene), [scene])
    return <primitive object={cloned} {...props} scale={0.1} />
}

export function PoliceCar(props: PrimitiveProps) {
    const { scene } = useGLTF('/models/citypack/Police Car.glb')
    const cloned = useMemo(() => SkeletonUtils.clone(scene), [scene])
    return <primitive object={cloned} {...props} scale={0.32} />
}

export function PowerBox(props: PrimitiveProps) {
    const { scene } = useGLTF('/models/citypack/Power Box.glb')
    const cloned = useMemo(() => SkeletonUtils.clone(scene), [scene])
    return <primitive object={cloned} {...props} />
}

export function RbBlank(props: PrimitiveProps) {
    const { scene } = useGLTF('/models/citypack/RB Blank.glb')
    const cloned = useMemo(() => SkeletonUtils.clone(scene), [scene])
    return <primitive object={cloned} {...props} scale={0.8} />
}

export function RockBandPoster(props: PrimitiveProps) {
    const { scene } = useGLTF('/models/citypack/Rock band poster.glb')
    const cloned = useMemo(() => SkeletonUtils.clone(scene), [scene])
    return <primitive object={cloned} {...props} scale={0.3} />
}

export function RoofExit(props: PrimitiveProps) {
    const { scene } = useGLTF('/models/citypack/Roof Exit.glb')
    const cloned = useMemo(() => SkeletonUtils.clone(scene), [scene])
    return <primitive object={cloned} {...props} scale={0.8} />
}

export function SportCar(props: PrimitiveProps) {
    const { scene } = useGLTF('/models/citypack/Sports Car.glb')
    const cloned = useMemo(() => SkeletonUtils.clone(scene), [scene])
    return <primitive object={cloned} {...props} scale={0.3} />
}

export function StopSign(props: PrimitiveProps) {
    const { scene } = useGLTF('/models/citypack/Stop sign.glb')
    const cloned = useMemo(() => SkeletonUtils.clone(scene), [scene])
    return <primitive object={cloned} {...props} scale={0.01} />
}

export function SUV(props: PrimitiveProps) {
    const { scene } = useGLTF('/models/citypack/SUV.glb')
    const cloned = useMemo(() => SkeletonUtils.clone(scene), [scene])
    return <primitive object={cloned} {...props} scale={0.3} />
}

export function TrafficLight(props: PrimitiveProps) {
    const { scene } = useGLTF('/models/citypack/Traffic Light.glb')
    const cloned = useMemo(() => SkeletonUtils.clone(scene), [scene])
    return <primitive object={cloned} {...props} scale={0.4} />
}

export function TrashBagGrey(props: PrimitiveProps) {
    const { scene } = useGLTF('/models/citypack/trash bag grey.glb')
    const cloned = useMemo(() => SkeletonUtils.clone(scene), [scene])
    return <primitive object={cloned} {...props} />
}

export function TrashCan(props: PrimitiveProps) {
    const { scene } = useGLTF('/models/citypack/Trash Can.glb')
    const cloned = useMemo(() => SkeletonUtils.clone(scene), [scene])
    return <primitive object={cloned} {...props} scale={0.1} />
}

export function Tree(props: PrimitiveProps) {
    const { scene } = useGLTF('/models/citypack/Tree.glb')
    const cloned = useMemo(() => SkeletonUtils.clone(scene), [scene])
    return <primitive object={cloned} {...props} scale={0.3} />
}

export function Van(props: PrimitiveProps) {
    const { scene } = useGLTF('/models/citypack/Van.glb')
    const cloned = useMemo(() => SkeletonUtils.clone(scene), [scene])
    return <primitive object={cloned} {...props} scale={0.016} />
}

export function WashingLine(props: PrimitiveProps) {
    const { scene } = useGLTF('/models/citypack/Washing Line.glb')
    const cloned = useMemo(() => SkeletonUtils.clone(scene), [scene])
    return <primitive object={cloned} {...props} scale={0.4} />
}

export function YellowPost(props: PrimitiveProps) {
    const { scene } = useGLTF('/models/citypack/Yellow Post-it.glb')
    const cloned = useMemo(() => SkeletonUtils.clone(scene), [scene])
    return <primitive object={cloned} {...props} />
}