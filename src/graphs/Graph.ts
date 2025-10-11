import type Edges from "./Edges";
import Vertex from "./Vertex";

export class Graph {
    vertexList: Vertex[];
    edgeList: Edges[];
    constructor() {
        this.vertexList = [];
        this.edgeList = [];
        const v1: Vertex = new Vertex("v1");
        const v2: Vertex = new Vertex("v2");
        const v3: Vertex = new Vertex("v3");
        const v4: Vertex = new Vertex("v4");
        const v5: Vertex = new Vertex("v5");
        const v6: Vertex = new Vertex("v6");
        const edge1 = v1.addNeighbor(v2, 700);
        const edge2 =  v1.addNeighbor(v3, 200);
        const edge3 = v2.addNeighbor(v1, 700);
        const edge4 = v2.addNeighbor(v3, 300);
        const edge5 = v2.addNeighbor(v4, 200);
        const edge6 = v2.addNeighbor(v6, 400);
        const edge7 = v3.addNeighbor(v1, 200);
        const edge8 = v3.addNeighbor(v2, 300);
        const edge9 = v3.addNeighbor(v4, 700);
        const edge10 = v3.addNeighbor(v5, 600);
        const edge11 = v4.addNeighbor(v2, 200);
        const edge12 = v4.addNeighbor(v3, 700);
        const edge13 = v4.addNeighbor(v5, 300);
        const edge14 = v4.addNeighbor(v6, 100);
        const edge15 = v5.addNeighbor(v3, 600);
        const edge16 = v5.addNeighbor(v4, 300);
        const edge17 = v5.addNeighbor(v6, 500);
        const edge18 = v6.addNeighbor(v2, 400);
        const edge19 = v6.addNeighbor(v4, 100);
        const edge20 = v6.addNeighbor(v5, 500);
        
        
        this.addVertex(v1);
        this.addVertex(v2);
        this.addVertex(v3);
        this.addVertex(v4);
        this.addVertex(v5);
        this.addVertex(v6);
        this.addEdges(edge1);
        this.addEdges(edge2);
        this.addEdges(edge3);
        this.addEdges(edge4);
        this.addEdges(edge5);
        this.addEdges(edge6);
        this.addEdges(edge7);
        this.addEdges(edge8);
        this.addEdges(edge9);
        this.addEdges(edge10);
        this.addEdges(edge11);
        this.addEdges(edge12);
        this.addEdges(edge13);
        this.addEdges(edge14);
        this.addEdges(edge15);
        this.addEdges(edge16);
        this.addEdges(edge17);
        this.addEdges(edge18);
        this.addEdges(edge19);
        this.addEdges(edge20);

    }
    public addVertex(vertex: Vertex) {
        this.vertexList.push(vertex);
    }
    public addEdges(edges: Edges) {
        this.edgeList.push(edges);
    }
    public getVertex() {
        return this.vertexList;
    }
    public getEdges() {
        return this.edgeList;
    }
}