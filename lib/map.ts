import { Junction } from "./types";

type JunctionType = "start" | "finish" | "leftT" | "rigthT" | "topT" | "bottomT" | "cross" | "straigth" | "cornerBL" | "cornerBR" | "cornerTL" | "cornerTR";
type JunctionField = "start" | "finish" | "field1" | "field2" | "field3" | "field4" | "field5" | "field6" | "";

export class RoadJunctionNode{
    name: string;
    field: JunctionField;
    type: JunctionType;
    position: [number, number, number];
    connections: RoadJunctionNode[];

    constructor(name: string, position: [number, number, number], connections: RoadJunctionNode[], field: JunctionField, type: JunctionType){
        this.name = name;
        this.position = position;
        this.connections = connections;
        this.field = field;
        this.type = type;
    }
}

export class Map{
    start: RoadJunctionNode;

    constructor(start: RoadJunctionNode){
        this.start = start;
    }

    findJunction( parentName: string, currentNode = this.start,  visited = new Set<RoadJunctionNode>()): RoadJunctionNode | undefined {

        if (visited.has(currentNode)) {
            return;
        }

        visited.add(currentNode);

        if (currentNode.name === parentName) {
            return currentNode;
        }

        for (const node of currentNode.connections) {
            const found = this.findJunction(
                parentName,
                node,
                visited
            );

            if (found) {
                return found;
            }
        }

        return;
    }

    addJunction(node: RoadJunctionNode, parentNode: RoadJunctionNode): boolean{
        const parent = this.findJunction(parentNode.name);

        if(parent){
            parent.connections = parent.connections ? [...parent.connections, node] : [node];
            return true;
        }

        return false;
    }

    removeJunction(newNode: RoadJunctionNode, parentNode: RoadJunctionNode): boolean {
        const parent = this.findJunction(parentNode.name);

        if (parent) {
            const filteredConnections = parent.connections.length > 0 ? parent.connections.filter(node => node.name !== newNode.name) : [];
            parent.connections = filteredConnections;
            return true;
        }

        return false;
    }

    updateJunctionName(name: string, newName: string): boolean{
        const node = this.findJunction(name);

        if(node){
            node.name = newName;
            return true;
        }

        return false;
    }

    updateJunctionPosition(Node: RoadJunctionNode, pos: [number, number, number]): boolean {
        const node = this.findJunction(Node.name);

        if (node) {
            node.position = pos;
            return true;
        }

        return false;
    }

    loadMap(map: RoadJunctionNode) {        
        this.start = map;
    }

    getMap(){
        return this.start;
    }

    findRoute(
        startName: string,
        endName: string
    ): RoadJunctionNode[] | undefined {

        const start = this.findJunction(startName);
        const end = this.findJunction(endName);

        if (!start || !end) return;

        const queue: {
            node: RoadJunctionNode;
            path: RoadJunctionNode[];
        }[] = [];

        const visited = new Set<string>();

        queue.push({
            node: start,
            path: [start]
        });

        while (queue.length > 0) {
            const current = queue.shift()!;

            if (current.node.name === end.name) {
                return current.path;
            }

            visited.add(current.node.name);

            for (const connection of current.node.connections) {

                if (!visited.has(connection.name)) {

                    queue.push({
                        node: connection,
                        path: [...current.path, connection]
                    });

                }
            }
        }

        return;
    }

    getJunctionPositions(){

        const queue: RoadJunctionNode[] = [this.start]

        const visited = new Set<RoadJunctionNode>();

        const positions: Junction[] = [];

        while (queue.length > 0){

            const current = queue.shift()!;
            if (visited.has(current)) continue;

            positions.push({name: current.name, field: current.field, type: current.type, pos: current.position});
            visited.add(current);

            if(current.connections.length > 0){
                for (const connection of current.connections){
                    
                    queue.push(connection);                    
                }
            }
        }

        return positions;

    }

    getRoadStartAndEndPos(){

        const queue: RoadJunctionNode[] = [this.start]

        const visited = new Set<RoadJunctionNode>();
        const visitedRoads = new Set<string>();

        const roads: {startName: string, endName: string, start: [number, number, number], end: [number, number, number]}[] = [];

        while (queue.length > 0) {

            const current = queue.shift()!;
            if (visited.has(current)) continue;
            visited.add(current);

            if (current.connections.length > 0) {
                for (const connection of current.connections) {
                    const roadKey = [current.name, connection.name].sort().join("-");

                    if(!visitedRoads.has(roadKey)){
                        visitedRoads.add(roadKey);
                        
                        roads.push({
                            startName: current.name,
                            endName: connection.name,
                            start: current.position,
                            end: connection.position
                        })
                    }

                    queue.push(connection);
                }
            }
        }

        return roads;
    }
}

//-------------------------
// Main Road
//-------------------------

const start = new RoadJunctionNode("start", [80, 0, -180], [], "start", "start");
const map = new Map(start);

const s1j1 = new RoadJunctionNode("s1", [40, 0, -180], [], "field1", "leftT");
const s2 = new RoadJunctionNode("s2", [0, 0, -180], [], "field2", "straigth");
const s3j2 = new RoadJunctionNode("s3", [-50, 0, -180], [], "field3", "leftT");
const s4 = new RoadJunctionNode("s4", [-80, 0, -180], [], "field4", "cornerTL");
const j3 = new RoadJunctionNode("j3", [-80, 0, -164], [], "", "bottomT");
const s5 = new RoadJunctionNode("s5", [-80, 0, -150], [], "field5", "cornerTR");
const s6j4 = new RoadJunctionNode("s6", [-40, 0, -150], [], "field6", "cross");
const s7j5 = new RoadJunctionNode("s7", [30, 0, -150], [], "field1", "cross");
const j6 = new RoadJunctionNode("j6", [64, 0, -150], [], "", "rigthT");
const s8 = new RoadJunctionNode("s8", [80, 0, -150], [], "field2", "cornerBL");
const j7 = new RoadJunctionNode("j7", [80, 0, -140], [], "", "topT");
const s9 = new RoadJunctionNode("s9", [80, 0, -120], [], "field3", "cornerBR");
const j10 = new RoadJunctionNode("j10", [60, 0, -120], [], "", "leftT");
const s10j10 = new RoadJunctionNode("s10", [30, 0, -120], [], "field4", "cross");
const j11 = new RoadJunctionNode("j11", [-10, 0, -120], [], "", "rigthT");
const s11 = new RoadJunctionNode("s11", [-40, 0, -120], [], "field5", "straigth");
const j12 = new RoadJunctionNode("j12", [-30, 0, -120], [], "", "leftT");
const s12j48 = new RoadJunctionNode("s12", [-80, 0, -120], [], "field6", "bottomT");
const s13 = new RoadJunctionNode("s13", [-80, 0, -90], [], "field1", "cornerTR");
const j13 = new RoadJunctionNode("j13", [-60, 0, -90], [], "", "cross");
const s14 = new RoadJunctionNode("s14", [-40, 0, -90], [], "field2", "straigth");
const j14 = new RoadJunctionNode("j14", [0, 0, -90], [], "", "cross");
const s15 = new RoadJunctionNode("s15", [14, 0, -90], [], "field3", "straigth")
const j15 = new RoadJunctionNode("j15", [40, 0, -90], [], "", "rigthT");
const j16 = new RoadJunctionNode("j16", [60, 0, -90], [], "", "cross");
const s16 = new RoadJunctionNode("s16", [80, 0, -90], [], "field4", "cornerBL");
const j17 = new RoadJunctionNode("j17", [80, 0, -74], [], "", "topT");
const s17 = new RoadJunctionNode("s17", [80, 0, -60], [], "field5", "cornerBR");
const s18j18 = new RoadJunctionNode("s18", [14, 0, -60], [], "field6", "cross");
const j19 = new RoadJunctionNode("j19", [-4, 0, -60], [], "", "rigthT");
const s19j49 = new RoadJunctionNode("s19", [-40, 0, -60], [], "field1", "leftT");
const j20 = new RoadJunctionNode("j20", [-70, 0, -60], [], "", "rigthT");
const s20 = new RoadJunctionNode("s20", [-80, 0, -60], [], "field2", "cornerTL");
const j21 = new RoadJunctionNode("j21", [-80, 0, -44], [], "", "bottomT");
const s21 = new RoadJunctionNode("s21", [-80, 0, -30], [], "field3", "cornerTR");
const j22 = new RoadJunctionNode("j22", [-70, 0, -30], [], "", "leftT");
const s22 = new RoadJunctionNode("s22", [-30, 0, -30], [], "field4", "straigth");
const j23 = new RoadJunctionNode("j23", [-10, 0, -30], [], "", "rigthT");
const j24 = new RoadJunctionNode("j24", [10, 0, -30], [], "", "leftT");
const s23 = new RoadJunctionNode("s23", [24, 0, -30], [], "field5", "straigth");
const j25 = new RoadJunctionNode("j25", [60, 0, -30], [], "", "cross");
const s24 = new RoadJunctionNode("s24", [80, 0, -30], [], "field6", "cornerBL");
const s25j26 = new RoadJunctionNode("s25", [80, 0, 0], [], "field1", "topT");
const j27 = new RoadJunctionNode("j27", [60, 0, 0], [], "", "rigthT");
const s26 = new RoadJunctionNode("s26", [50, 0, 0], [], "field2", "straigth");
const j28 = new RoadJunctionNode("j28", [10, 0, 0], [], "", "leftT");
const s27 = new RoadJunctionNode("s27", [-20, 0, 0], [], "field3", "straigth");
const j29 = new RoadJunctionNode("j29", [-60, 0, 0], [], "", "cross");
const s28 = new RoadJunctionNode("s28", [-80, 0, 0], [], "field4", "cornerTL");
const s29 = new RoadJunctionNode("s29", [-80, 0, 30], [], "field5", "cornerTR");
const s30 = new RoadJunctionNode("s30", [-40, 0, 30], [], "field6", "straigth");
const j30 = new RoadJunctionNode("j30", [-10, 0, 30], [], "", "cross");
const s31 = new RoadJunctionNode("s31", [20, 0, 30], [], "field1", "straigth");
const j31 = new RoadJunctionNode("j31", [50, 0, 30], [], "", "cross");
const s32 = new RoadJunctionNode("s32", [80, 0, 30], [], "field2", "cornerBL");
const j32 = new RoadJunctionNode("j32", [80, 0, 44], [], "", "topT");
const s33j33 = new RoadJunctionNode("s33", [80, 0, 60], [], "field3", "topT");
const s34 = new RoadJunctionNode("s34", [20, 0, 60], [], "field4", "straigth");
const j34 = new RoadJunctionNode("j34", [10, 0, 60], [], "", "leftT");
const j35 = new RoadJunctionNode("j35", [0, 0, 60], [], "", "rigthT");
const s35 = new RoadJunctionNode("s35", [-10, 0, 60], [], "field5", "straigth");
const j36 = new RoadJunctionNode("j36", [-40, 0, 60], [], "", "leftT");
const s36 = new RoadJunctionNode("s36", [-80, 0, 60], [], "field6", "cornerTL");
const s37 = new RoadJunctionNode("s37", [-80, 0, 90], [], "field1", "cornerTR");
const j37 = new RoadJunctionNode("j37", [-70, 0, 90], [], "", "cross");
const s38 = new RoadJunctionNode("s38", [-50, 0, 90], [], "field2", "straigth");
const j39 = new RoadJunctionNode("j39", [-10, 0, 90], [], "", "rigthT");
const s39 = new RoadJunctionNode("s39", [10, 0, 90], [], "field3", "straigth");
const j40 = new RoadJunctionNode("j40", [40, 0, 90], [], "", "rigthT");
const s40 = new RoadJunctionNode("s40", [80, 0, 90], [], "field4", "cornerBL");
const s41j41 = new RoadJunctionNode("s41", [80, 0, 120], [], "field5", "topT");
const s42 = new RoadJunctionNode("s42", [30, 0, 120], [], "field6", "straigth");
const j43 = new RoadJunctionNode("j43", [10, 0, 120], [], "", "leftT");
const s43 = new RoadJunctionNode("s43", [-20, 0, 120], [], "field1", "straigth");
const j44 = new RoadJunctionNode("j44", [-50, 0, 120], [], "", "leftT");
const j45 = new RoadJunctionNode("j45", [-70, 0, 120], [], "", "cross");
const s44 = new RoadJunctionNode("s44", [-80, 0, 120], [], "field2", "cornerTL");
const s45 = new RoadJunctionNode("s45", [-80, 0, 150], [], "field3", "cornerTR");
const s46 = new RoadJunctionNode("s46", [-50, 0, 150], [], "field4", "straigth");
const j46 = new RoadJunctionNode("j46", [-10, 0, 150], [], "", "leftT");
const s47 = new RoadJunctionNode("s47", [0, 0, 150], [], "field5", "straigth");
const s48 = new RoadJunctionNode("s48", [20, 0, 150], [], "field6", "straigth");
const j47 = new RoadJunctionNode("j47", [60, 0, 150], [], "", "rigthT");
const finnish = new RoadJunctionNode("finish", [80, 0, 150], [], "finish", "finish");

//-------------------------
// Secondary Roads
//-------------------------

const c1 = new RoadJunctionNode("c1", [j6.position[0], 0, -164], [], "", "cornerBL");

const sj0 = new RoadJunctionNode("sj0", [s3j2.position[0], 0, -164], [], "", "rigthT");
const sj1 = new RoadJunctionNode("sj1", [s6j4.position[0], 0, -164], [], "", "leftT");
const sj2 = new RoadJunctionNode("sj2", [s7j5.position[0], 0, -164], [], "", "leftT");
const sj3 = new RoadJunctionNode("sj3", [s1j1.position[0], 0, -164], [], "", "rigthT");

const c2 = new RoadJunctionNode("c2", [60, 0, -140], [], "", "cornerTL");
const c15 = new RoadJunctionNode("c15", [60, 0, -130], [], "", "cornerBR");

const sj4 = new RoadJunctionNode("sj4", [s7j5.position[0], 0, -130], [], "", "cross");
const sj5 = new RoadJunctionNode("sj5", [j11.position[0], 0, -130], [], "", "leftT");
const sj6 = new RoadJunctionNode("sj6", [s6j4.position[0], 0, -130], [], "", "rigthT");

const c3 = new RoadJunctionNode("c3", [s12j48.position[0], 0, -130], [], "", "cornerTL");
const c4 = new RoadJunctionNode("c4", [j13.position[0], 0, -104], [], "", "cornerTL");

const sj7 = new RoadJunctionNode("sj7", [j12.position[0], 0, -104], [], "", "rigthT");
const sj8 = new RoadJunctionNode("sj8", [j14.position[0], 0, -104], [], "", "leftT");
const sj9 = new RoadJunctionNode("sj9", [s10j10.position[0], 0, -104], [], "", "rigthT");


const c5 = new RoadJunctionNode("c5", [j15.position[0], 0, -104], [], "", "cornerBL");

const sj10 = new RoadJunctionNode("sj10", [j16.position[0], 0, -74], [], "", "rigthT");
const sj11 = new RoadJunctionNode("sj11", [s18j18.position[0], 0, -74], [], "", "leftT");
const sj12 = new RoadJunctionNode("sj12", [j14.position[0], 0, -74], [], "", "rigthT");
const sj13 = new RoadJunctionNode("sj13", [j19.position[0], 0, -74], [], "", "leftT");
const sj14 = new RoadJunctionNode("sj14", [j13.position[0], 0, -74], [], "", "rigthT");

const c6 = new RoadJunctionNode("c6", [j20.position[0], 0, -74], [], "", "cornerTL");
const c7 = new RoadJunctionNode("c7", [j25.position[0], 0, -44], [], "", "cornerBL");

const sj15 = new RoadJunctionNode("sj15", [s19j49.position[0], 0, -44], [], "", "rigthT");
const sj16 = new RoadJunctionNode("sj16", [j23.position[0], 0, -44], [], "", "leftT");
const sj17 = new RoadJunctionNode("sj17", [s18j18.position[0], 0, -44], [], "", "rigthT");


const c8 = new RoadJunctionNode("c8", [j22.position[0], 0, -14], [], "", "cornerTR");

const sj18 = new RoadJunctionNode("sj18", [j25.position[0], 0, -14], [], "", "topT");
const sj19 = new RoadJunctionNode("sj19", [j24.position[0], 0, -14], [], "", "rigthT");
const sj20 = new RoadJunctionNode("sj20", [j29.position[0], 0, -14], [], "", "leftT");

const c9 = new RoadJunctionNode("c9", [s25j26.position[0], 0, 14], [], "", "cornerBR");

const sj21 = new RoadJunctionNode("sj21", [j29.position[0], 0, 14], [], "", "rigthT");
const sj22 = new RoadJunctionNode("sj22", [j30.position[0], 0, 14], [], "", "leftT");
const sj23 = new RoadJunctionNode("sj23", [j28.position[0], 0, 14], [], "", "rigthT");
const sj24 = new RoadJunctionNode("sj24", [j31.position[0], 0, 14], [], "", "leftT");

const c10 = new RoadJunctionNode("c10", [-70, 0, 44], [], "", "cornerTL");

const sj25 = new RoadJunctionNode("sj25", [j31.position[0], 0, c10.position[2]], [], "", "rigthT");
const sj26 = new RoadJunctionNode("sj26", [j30.position[0], 0, c10.position[2]], [], "", "rigthT");

const c11 = new RoadJunctionNode("c11", [j37.position[0], 0, 74], [], "", "cornerTL");

const sj27 = new RoadJunctionNode("sj27", [j36.position[0], 0, c11.position[2]], [], "", "rigthT");
const sj28 = new RoadJunctionNode("sj28", [j34.position[0], 0, c11.position[2]], [], "", "rigthT");
const sj29 = new RoadJunctionNode("sj29", [j40.position[0], 0, c11.position[2]], [], "", "leftT");

const c12 = new RoadJunctionNode("c12", [s33j33.position[0], 0, c11.position[2]], [], "", "cornerBR");
const c13 = new RoadJunctionNode("c13", [s41j41.position[0], 0, 134], [], "", "cornerBR");

const sj30 = new RoadJunctionNode("sj30", [j47.position[0], 0, c13.position[2]], [], "", "leftT");
const sj31 = new RoadJunctionNode("sj31", [j43.position[0], 0, c13.position[2]], [], "", "rigthT");
const sj32 = new RoadJunctionNode("sj32", [j46.position[0], 0, c13.position[2]], [], "", "leftT");
const sj33 = new RoadJunctionNode("sj33", [j44.position[0], 0, c13.position[2]], [], "", "rigthT");

const c14 = new RoadJunctionNode("c14", [j45.position[0], 0, c13.position[2]], [], "", "cornerTR");


//----------------------------
// Connect Nodes
//----------------------------

//Main Road


map.addJunction(s1j1, start);
map.addJunction(start, s1j1);

map.addJunction(sj3, s1j1);
map.addJunction(s2, s1j1);

map.addJunction(s1j1, s2);
map.addJunction(s3j2, s2);

map.addJunction(s2, s3j2);
map.addJunction(sj0, s3j2);
map.addJunction(s4, s3j2);

map.addJunction(s3j2, s4);
map.addJunction(j3, s4);

map.addJunction(s4, j3);
map.addJunction(s5, j3);
map.addJunction(sj0, j3);

map.addJunction(j3, s5);
map.addJunction(s6j4, s5);

map.addJunction(s5, s6j4);
map.addJunction(sj1, s6j4);
map.addJunction(sj6, s6j4);
map.addJunction(s7j5, s6j4);

map.addJunction(s6j4, s7j5);
map.addJunction(sj4, s7j5);
map.addJunction(sj2, s7j5);
map.addJunction(j6, s7j5);

map.addJunction(s7j5, j6);
map.addJunction(c1, j6);
map.addJunction(s8, j6);

map.addJunction(j6, s8);
map.addJunction(j7, s8);

map.addJunction(s8, j7);
map.addJunction(s9, j7);

map.addJunction(j7, s9);
map.addJunction(j10, s9);

map.addJunction(s9, j10);
map.addJunction(j16, j10);
map.addJunction(s10j10, j10);

map.addJunction(j10, s10j10);
map.addJunction(sj9, s10j10);
map.addJunction(sj4, s10j10);
map.addJunction(j11, s10j10);

map.addJunction(s10j10, j11);
map.addJunction(sj5, j11);
map.addJunction(s11, j11);

map.addJunction(j11, s11);
map.addJunction(j12, s11);

map.addJunction(s11, j12);
map.addJunction(sj7, j12);
map.addJunction(s12j48, j12);

map.addJunction(j12, s12j48);
map.addJunction(s13, s12j48);
map.addJunction(c3, s12j48);

map.addJunction(s12j48, s13);
map.addJunction(j13, s13);

map.addJunction(s13, j13);
map.addJunction(sj14, j13);
map.addJunction(c4, j13);
map.addJunction(s14, j13);

map.addJunction(j13, s14);
map.addJunction(j14, s14);

map.addJunction(s14, j14);
map.addJunction(sj12, j14);
map.addJunction(sj8, j14);
map.addJunction(s15, j14);

map.addJunction(j14, s15);
map.addJunction(j15, s15);

map.addJunction(s15, j15);
map.addJunction(c5, j15);
map.addJunction(j16, j15);

map.addJunction(j15, j16);
map.addJunction(j10, j16);
map.addJunction(sj10, j16);
map.addJunction(s16, j16);

map.addJunction(j16, s16);
map.addJunction(j17, s16);

map.addJunction(s16, j17);
map.addJunction(sj10, j17);
map.addJunction(s17, j17);

map.addJunction(j17, s17);
map.addJunction(s18j18, s17);

map.addJunction(s17, s18j18);
map.addJunction(sj17, s18j18);
map.addJunction(sj11, s18j18);
map.addJunction(j19, s18j18);

map.addJunction(s18j18, j19);
map.addJunction(sj13, j19);
map.addJunction(s19j49, j19);

map.addJunction(j19, s19j49);
map.addJunction(sj15, s19j49);
map.addJunction(j20, s19j49);

map.addJunction(s19j49, j20);
map.addJunction(c6, j20);
map.addJunction(s20, j20);

map.addJunction(j20, s20);
map.addJunction(j21, s20);

map.addJunction(s20, j21);
map.addJunction(sj15, j21);
map.addJunction(s21, j21);

map.addJunction(j21, s21);
map.addJunction(j22, s21);

map.addJunction(s21, j22);
map.addJunction(c8, j22);
map.addJunction(s22, j22);

map.addJunction(j22, s22);
map.addJunction(j23, s22);

map.addJunction(s23, j23);
map.addJunction(sj16, j23);
map.addJunction(j24, j23);

map.addJunction(j23, j24);
map.addJunction(sj19, j24);
map.addJunction(s23, j24);

map.addJunction(j24, s23);
map.addJunction(j25, s23);

map.addJunction(s23, j25);
map.addJunction(c7, j25);
map.addJunction(sj18, j25);
map.addJunction(s24, j25);

map.addJunction(j25, s24);
map.addJunction(s25j26, s24);

map.addJunction(s24, s25j26);
map.addJunction(c9, s25j26);
map.addJunction(j27, s25j26);

map.addJunction(s25j26, j27);
map.addJunction(sj18, j27);
map.addJunction(s26, j27);

map.addJunction(j27, s26);
map.addJunction(j28, s26);

map.addJunction(s26, j28);
map.addJunction(sj23, j28);
map.addJunction(s27, j28);

map.addJunction(j28, s27);
map.addJunction(j29, s27);

map.addJunction(s27, j29);
map.addJunction(sj21, j29);
map.addJunction(sj20, j29);
map.addJunction(s28, j29);

map.addJunction(j29, s28);
map.addJunction(s29, s28);

map.addJunction(s28, s29);
map.addJunction(s30, s29);

map.addJunction(s29, s30);
map.addJunction(j30, s30);

map.addJunction(s30, j30);
map.addJunction(sj26, j30);
map.addJunction(sj22, j30);
map.addJunction(s31, j30);

map.addJunction(j30, s31);
map.addJunction(j31, s31);

map.addJunction(s31, j31);
map.addJunction(sj24, j31);
map.addJunction(sj25, j31);
map.addJunction(s32, j31);

map.addJunction(j31, s32);
map.addJunction(j32, s32);

map.addJunction(s32, j32);
map.addJunction(sj25, j32);
map.addJunction(s33j33, j32);

map.addJunction(j32, s33j33);
map.addJunction(c12, s33j33);
map.addJunction(s34, s33j33);

map.addJunction(s33j33, s34);
map.addJunction(j34, s34);

map.addJunction(s34, j34);
map.addJunction(sj28, j34);
map.addJunction(j35, j34);

map.addJunction(j34, j35);
map.addJunction(s35, j35);

map.addJunction(j35, s35);
map.addJunction(j36, s35);

map.addJunction(s35, j36);
map.addJunction(sj27, j36);
map.addJunction(s36, j36);

map.addJunction(j36, s36);
map.addJunction(s37, s36);

map.addJunction(s36, s37);
map.addJunction(j37, s37);

map.addJunction(s37, j37);
map.addJunction(j45, j37);
map.addJunction(c11, j37);
map.addJunction(s38, j37);

map.addJunction(j37, s38);
map.addJunction(j39, s38);

map.addJunction(s38, j39);
map.addJunction(s39, j39);

map.addJunction(j39, s39);
map.addJunction(j40, s39);

map.addJunction(s39, j40);
map.addJunction(sj29, j40);
map.addJunction(s40, j40);

map.addJunction(j40, s40);
map.addJunction(s41j41, s40);

map.addJunction(s40, s41j41);
map.addJunction(c13, s41j41);
map.addJunction(s42, s41j41);

map.addJunction(s41j41, s42);
map.addJunction(j43, s42);

map.addJunction(s42, j43);
map.addJunction(sj31, j43);
map.addJunction(s43, j43);

map.addJunction(j43, s43);
map.addJunction(j44, s43);

map.addJunction(s43, j44);
map.addJunction(sj33, j44);
map.addJunction(j45, j44);

map.addJunction(j44, j45);
map.addJunction(c14, j45);
map.addJunction(j37, j45);
map.addJunction(s44, j45);

map.addJunction(j45, s44);
map.addJunction(s45, s44);

map.addJunction(s44, s45);
map.addJunction(s46, s45);

map.addJunction(s45, s46);
map.addJunction(j46, s46);

map.addJunction(s46, j46);
map.addJunction(sj32, j46);
map.addJunction(s47, j46);

map.addJunction(j46, s47);
map.addJunction(s48, s47);

map.addJunction(s47, s48);
map.addJunction(j47, s48);

map.addJunction(s48, j47);
map.addJunction(sj30, j47);
map.addJunction(finnish, j47);

//Secondary Roads

//C1

map.addJunction(j6, c1);
map.addJunction(sj3, c1);

map.addJunction(c1, sj3);
map.addJunction(s1j1, sj3);
map.addJunction(sj2, sj3);

map.addJunction(sj3, sj2);
map.addJunction(s7j5, sj2);
map.addJunction(sj1, sj2);

map.addJunction(sj2, sj1);
map.addJunction(s6j4, sj1);
map.addJunction(sj0, sj1);

map.addJunction(sj1, sj0);
map.addJunction(s3j2, sj0);
map.addJunction(j3, sj0);

//C2-C3

map.addJunction(j7, c2);
map.addJunction(c14, c2);

map.addJunction(c2, c15);
map.addJunction(sj4, c15);

map.addJunction(c15, sj4);
map.addJunction(s10j10, sj4);
map.addJunction(s7j5, sj4);
map.addJunction(sj5, sj4);

map.addJunction(sj4, sj5);
map.addJunction(j11, sj5);
map.addJunction(sj6, sj5);

map.addJunction(sj5, sj6);
map.addJunction(s6j4, sj6);
map.addJunction(c3, sj6);

map.addJunction(sj6, c3);
map.addJunction(s12j48, c3);

//C4-C5

map.addJunction(j13, c4);
map.addJunction(sj7, c4);

map.addJunction(c4, sj7);
map.addJunction(j12, sj7);
map.addJunction(sj8, sj7);

map.addJunction(sj7, sj8);
map.addJunction(j14, sj8);
map.addJunction(sj9, sj8);

map.addJunction(sj8, sj9);
map.addJunction(s10j10, sj9);
map.addJunction(c5, sj9);

map.addJunction(sj9, c5);
map.addJunction(j15, c5);

//C6

map.addJunction(j20, c6);
map.addJunction(sj14, c6);

map.addJunction(c6, sj14);
map.addJunction(j13, sj14);
map.addJunction(sj13, sj14);

map.addJunction(sj14, sj13);
map.addJunction(j19, sj13);
map.addJunction(sj12, sj13);

map.addJunction(sj13, sj12);
map.addJunction(j14, sj12);
map.addJunction(sj11, sj12);

map.addJunction(sj12, sj11);
map.addJunction(s18j18, sj11);
map.addJunction(sj10, sj11);

map.addJunction(sj11, sj10);
map.addJunction(j17, sj10);
map.addJunction(j16, sj10);

//C7

map.addJunction(j25, c7);
map.addJunction(sj17, c7);

map.addJunction(c7, sj17);
map.addJunction(s18j18, sj17);
map.addJunction(sj16, sj17);

map.addJunction(sj17, sj16);
map.addJunction(j23, sj16);
map.addJunction(sj15, sj16);

map.addJunction(sj16, sj15);
map.addJunction(s19j49, sj15);
map.addJunction(j21, sj15);

//C8

map.addJunction(j22, c8);
map.addJunction(sj20, c8);

map.addJunction(c8, sj20);
map.addJunction(j29, sj20);
map.addJunction(sj19, sj20);

map.addJunction(sj20, sj19);
map.addJunction(j24, sj19);
map.addJunction(sj18, sj19);

map.addJunction(sj19, sj18);
map.addJunction(j27, sj18);
map.addJunction(j25, sj18);

//C9

map.addJunction(s25j26, c9);
map.addJunction(sj24, c9);

map.addJunction(c9, sj24);
map.addJunction(j31, sj24);
map.addJunction(sj23, sj24);

map.addJunction(sj24, sj23);
map.addJunction(j28, sj23);
map.addJunction(sj22, sj23);

map.addJunction(sj23, sj22);
map.addJunction(j30, sj22);
map.addJunction(sj21, sj22);

map.addJunction(sj22, sj21);
map.addJunction(j29, sj21);

//C10

map.addJunction(sj26, c10);

map.addJunction(c10, sj26);
map.addJunction(j30, sj26);
map.addJunction(sj25, sj26);

map.addJunction(sj26, sj25);
map.addJunction(j31, sj25);
map.addJunction(j32, sj25);

//C11-C12

map.addJunction(j37, c11);
map.addJunction(sj27, c11);

map.addJunction(c11, sj27);
map.addJunction(j36, sj27);
map.addJunction(sj28, sj27);

map.addJunction(sj27, sj28);
map.addJunction(j34, sj28);
map.addJunction(sj29, sj28);

map.addJunction(sj28, sj29);
map.addJunction(j40, sj29);
map.addJunction(c12, sj29);

map.addJunction(sj29, c12);
map.addJunction(s33j33, c12);

//C13-C14

map.addJunction(s41j41, c13);
map.addJunction(sj30, c13);

map.addJunction(c13, sj30);
map.addJunction(j47, sj30);
map.addJunction(sj31, sj30);

map.addJunction(sj30, sj31);
map.addJunction(j43, sj31);
map.addJunction(sj32, sj31);

map.addJunction(sj31, sj32);
map.addJunction(j46, sj32);
map.addJunction(sj33, sj32);

map.addJunction(sj32, sj33);
map.addJunction(j44, sj33);
map.addJunction(c14, sj33);

map.addJunction(sj33, c14);
map.addJunction(j45, c14);


export default map;