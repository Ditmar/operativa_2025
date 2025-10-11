import type { Graph } from "../Graph";
import type Vertex from "../Vertex";

const isEmpty = (list: Vertex[]): boolean => {
    return list.length === 0;
};

const removeItem = (item: Vertex, list: Vertex[]): void => {
    const index = list.indexOf(item);
    if (index > -1) {
        list.splice(index, 1);
    }
};

const getVertexWithMinDistance = (unvisitedList: Vertex[]): Vertex | null => {
    if (isEmpty(unvisitedList)) return null;
    let minVertex: Vertex | null = null;
    let minDistance = Infinity;
    for (const vertex of unvisitedList) {
        if (vertex.getDistance() < minDistance) {
        minDistance = vertex.getDistance();
        minVertex = vertex;
        }
    }
    return minVertex;
};

const updateDistances = (
    currentVertex: Vertex,
    unvisitedList: Vertex[]
): void => {
    const currentDistance = currentVertex.getDistance();
    for (const neighbor of currentVertex.getNeighbors()) {
        if (unvisitedList.includes(neighbor)) {
        const edgeWeight = currentVertex.getEdgeWeight(neighbor);
        const newDistance = currentDistance + edgeWeight;
        if (newDistance < neighbor.getDistance()) {
            neighbor.setDistance(newDistance);
            neighbor.setPredecessor(currentVertex);
        }
        }
    }
};

const getShortestPath = (targetVertex: Vertex): Vertex[] => {
    const path: Vertex[] = [];
    let current: Vertex | null = targetVertex;
    while (current !== null) {
        path.unshift(current);
        current = current.getPredecessor();
    }
    return path;
};

const printResults = (graph: Graph, sourceVertex: Vertex): void => {
    console.log("\n=== RESULTADOS DEL ALGORITMO DE DIJKSTRA ===");
    console.log(`Vértice origen: ${sourceVertex.label}\n`);
    const vertices = graph.getVertex();
    for (const vertex of vertices) {
        const distance = vertex.getDistance();
        const distanceStr = distance === Infinity ? "∞" : distance.toString();
        console.log(`Distancia a ${vertex.label}: ${distanceStr}`);
        if (distance !== Infinity && vertex !== sourceVertex) {
        const path = getShortestPath(vertex);
        const pathStr = path.map((v) => v.label).join(" → ");
        console.log(`Camino más corto: ${pathStr}`);
        }
        console.log("---");
    }
};

export const dijkstra = (graph: Graph, sourceLabel: string = "v1"): void => {
    const vertices = graph.getVertex();
    const unvisitedList: Vertex[] = [...vertices];
    for (const vertex of vertices) {
        vertex.reset();
    }
    const sourceVertex = vertices.find((v) => v.label === sourceLabel);
    if (!sourceVertex) {
        console.error(`Vértice origen "${sourceLabel}" no encontrado en el grafo`);
        return;
    }
    sourceVertex.setDistance(0);
    console.log(`Iniciando Dijkstra desde: ${sourceVertex.label}\n`);
    while (!isEmpty(unvisitedList)) {
        const currentVertex = getVertexWithMinDistance(unvisitedList);
        if (!currentVertex || currentVertex.getDistance() === Infinity) {
        console.log("No hay más vértices alcanzables.");
        break;
        }
        currentVertex.setIsVisited(true);
        removeItem(currentVertex, unvisitedList);
        updateDistances(currentVertex, unvisitedList);
        console.log(
        `Procesando: ${
            currentVertex.label
        } (distancia: ${currentVertex.getDistance()})`
        );
        console.log(
        `No visitados restantes: ${unvisitedList
            .map((v) => v.label)
            .join(", ")}\n`
        );
    }
    printResults(graph, sourceVertex);
};
