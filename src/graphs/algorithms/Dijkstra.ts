// src/graphs/algorithms/Dijkstra.ts
import { Graph } from "../Graph";
import Vertex from "../Vertex";

/**
 * Ejecuta Dijkstra en el grafo desde startLabel.
 * Devuelve un objeto { etiqueta: distancia } o undefined si start no existe.
 */
export function dijkstra(graph: Graph, startLabel: string): Record<string, number> | undefined {
    // Obtener lista de vértices con tipo explícito
    const vertexList: Vertex[] = graph.getVertex();

    // Buscar vértice inicial
    const startVertex = vertexList.find((v) => v.label === startLabel);
    if (!startVertex) {
        console.error("El vértice inicial no existe:", startLabel);
        return;
    }

    // Inicializar distancias y visitados
    const distances: Record<string, number> = {};
    const visited: Record<string, boolean> = {};

    for (const v of vertexList) {
        distances[v.label] = Infinity;
        visited[v.label] = false;
    }
    distances[startLabel] = 0;

    // Repetir |V| veces (o hasta que no haya vértices alcanzables)
    for (let iter = 0; iter < vertexList.length; iter++) {
        // Escoger vértice no visitado con menor distancia
        let minVertex: Vertex | null = null;
        let minDistance = Infinity;

        for (const v of vertexList) {
            if (!visited[v.label] && distances[v.label] < minDistance) {
                minDistance = distances[v.label];
                minVertex = v;
            }
        }

        // Si no encontramos ninguno accesible, terminamos
        if (minVertex === null) break;

        // Marcar como visitado
        visited[minVertex.label] = true;

        // Usar una variable con tipo claro para que TS no infiera never
        const current: Vertex = minVertex;

        // Recorrer vecinos — anotamos el tipo del parámetro neighbor para evitar 'implicit any'
        const neighbors = current.getNeighbors();
        for (const neighbor of neighbors as Vertex[]) {
            // getEdgeWeight devuelve number (según tu Vertex)
            const weight: number = current.getEdgeWeight(neighbor);
            const newDistance = distances[current.label] + weight;

            if (newDistance < distances[neighbor.label]) {
                distances[neighbor.label] = newDistance;
            }
        }
    }

    console.log("Dijkstra — distancias desde", startLabel);
    console.table(distances);

    return distances;
}
