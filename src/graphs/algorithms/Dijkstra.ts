import type { Graph } from "../Graph";
import type Vertex from "../Vertex";

const isEmpty = (list: Vertex[]) => {
    return list.length === 0;
}

const removeItem = (item: Vertex, list: Vertex[]) => {
    const index = list.indexOf(item);
    if (index > -1) {
        list.splice(index, 1);
    }
}

const getVertexWithMinDistance = (unvisitedList: Vertex[], distances: Record<string, number>) => {
    let minDistance = Infinity;
    let minVertex: Vertex | null = null;
    
    for (const vertex of unvisitedList) {
        const distance = distances[vertex.label];
        if (distance < minDistance) {
            minDistance = distance;
            minVertex = vertex;
        }
    }
    
    return minVertex;
}

const initializeDistances = (vertices: Vertex[], source: Vertex) => {
    const distances: Record<string, number> = {};
    for (const vertex of vertices) {
        distances[vertex.label] = vertex === source ? 0 : Infinity;
    }
    return distances;
}

const initializePrevious = (vertices: Vertex[]) => {
    const previous: Record<string, Vertex | null> = {};
    for (const vertex of vertices) {
        previous[vertex.label] = null;
    }
    return previous;
}

// ...existing code...
export const dijkstra = (graph: Graph, source: Vertex): {
    distances: Record<string, number>;
    previous: Record<string, Vertex | null>;
    source: Vertex | null;
} => {
    // Validaciones básicas
    if (!graph || typeof graph.getVertex !== "function") {
        console.error("Dijkstra: el parámetro 'graph' no es válido.", graph);
        return { distances: {} as Record<string, number>, previous: {} as Record<string, Vertex | null>, source: null };
    }
    const vertices = graph.getVertex();
    if (!vertices || vertices.length === 0) {
        console.warn("Dijkstra: el grafo no contiene vértices. Llamada abortada.", { graph, source });
        return { distances: {} as Record<string, number>, previous: {} as Record<string, Vertex | null>, source: null };
    }

    if (!source) {
        console.error("Dijkstra: el vértice 'source' es undefined o null.");
        return { distances: {} as Record<string, number>, previous: {} as Record<string, Vertex | null>, source: null };
    }

    // Asegurar que usamos la instancia que está dentro del grafo (coincidir por label)
    const sourceInGraph = vertices.find(v => v.label === source.label) ?? source;
    if (!vertices.includes(sourceInGraph)) {
        console.error(`Dijkstra: no se encontró el vértice source con label "${source?.label}" en el grafo. Llamada abortada.`);
        return { distances: {} as Record<string, number>, previous: {} as Record<string, Vertex | null>, source: null };
    }

    const unvisitedList: Vertex[] = [...vertices];
    const distances = initializeDistances(vertices, sourceInGraph);
    const previous = initializePrevious(vertices);

    // Marcar source como visitado usando la instancia del grafo
    sourceInGraph.setIsVisited(true);
    removeItem(sourceInGraph, unvisitedList);

    console.log(`Starting Dijkstra from vertex: ${sourceInGraph.label}`);
    console.log("Initial distances:", distances);

    while (!isEmpty(unvisitedList)) {
        const currentVertex = getVertexWithMinDistance(unvisitedList, distances);
        if (!currentVertex) break;

        currentVertex.setIsVisited(true);
        removeItem(currentVertex, unvisitedList);

        console.log(`\nProcessing vertex: ${currentVertex.label}`);
        console.log(`Current distance: ${distances[currentVertex.label]}`);

        for (const neighbor of currentVertex.getNeighbors()) {
            // Asegurarse de operar con la instancia del vecino que pertenece al grafo
            const neighborInGraph = vertices.find(v => v.label === neighbor.label) ?? neighbor;

            if (!neighborInGraph) continue;

            if (!neighborInGraph.getIsVisited()) {
                const edgeWeight = currentVertex.getEdgeWeight(neighborInGraph);
                if (typeof edgeWeight !== "number" || Number.isNaN(edgeWeight)) continue;

                const newDistance = (distances[currentVertex.label] ?? Infinity) + edgeWeight;

                if (newDistance < (distances[neighborInGraph.label] ?? Infinity)) {
                    distances[neighborInGraph.label] = newDistance;
                    previous[neighborInGraph.label] = currentVertex;
                    console.log(`Updated distance to ${neighborInGraph.label}: ${newDistance}`);
                }
            }
        }

        console.log("Unvisited vertices:", unvisitedList.map(v => v.label));
        console.log("Current distances:", distances);
    }

    console.log("\n=== DIJKSTRA RESULTS ===");
    console.log("Shortest distances from", sourceInGraph.label, ":");
    for (const vertex of vertices) {
        if (vertex !== sourceInGraph) {
            console.log(`To ${vertex.label}: ${distances[vertex.label]}`);
        }
    }

    console.log("\nShortest paths:");
    for (const vertex of vertices) {
        if (vertex !== sourceInGraph && distances[vertex.label] !== Infinity) {
            const path = reconstructPath(previous, sourceInGraph, vertex);
            console.log(`To ${vertex.label}: ${path.join(' -> ')}`);
        }
    }

    return {
        distances,
        previous,
        source: sourceInGraph
    };
}
// ...existing code...

const reconstructPath = (previous: Record<string, Vertex | null>, source: Vertex, target: Vertex): string[] => {
    const path: string[] = [];
    let current: Vertex | null = target;
    
    while (current && current !== source) {
        path.unshift(current.label);
        current = previous[current.label];
    }
    
    if (current === source) {
        path.unshift(source.label);
    }
    
    return path;
}
