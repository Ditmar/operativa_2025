import type { Graph } from "../Graph";
import type Vertex from "../Vertex";

// Estructura para almacenar la distancia y el camino previo
interface DistanceInfo {
    distance: number;
    previousVertex: Vertex | null;
}

/**
 * Implementación del algoritmo de Dijkstra para encontrar el camino más corto
 * desde un vértice origen a todos los demás vértices del grafo.
 * 
 * @param graph - El grafo sobre el cual ejecutar el algoritmo
 * @returns Void - Imprime los resultados en la consola
 */
export const dijkstra = (graph: Graph) => {
    // Obtener todos los vértices del grafo
    const vertices = graph.getVertex();
    
    if (vertices.length === 0) {
        console.error("El grafo no tiene vértices");
        return;
    }
    
    // Usar el primer vértice como inicio
    const startVertex = vertices[0];
    console.log(`Iniciando Dijkstra desde el vértice: ${startVertex.label}`);
    
    // Inicializar las distancias
    const distances: Map<Vertex, DistanceInfo> = new Map();
    
    // Conjunto de vértices no visitados
    const unvisitedVertices: Vertex[] = [];
    
    // Inicializar todas las distancias como infinito excepto el vértice de inicio
    for (const vertex of vertices) {
        if (vertex === startVertex) {
            distances.set(vertex, { distance: 0, previousVertex: null });
        } else {
            distances.set(vertex, { distance: Infinity, previousVertex: null });
        }
        unvisitedVertices.push(vertex);
    }
    
    // Mientras haya vértices no visitados
    while (unvisitedVertices.length > 0) {
        // Encontrar el vértice con la distancia mínima
        let currentVertex: Vertex | null = null;
        let minDistance = Infinity;
        
    s    for (const vertex of unvisitedVertices) {
            const distInfo = distances.get(vertex);
            if (distInfo && distInfo.distance < minDistance) {
                minDistance = distInfo.distance;
                currentVertex = vertex;
            }
        }
        
        // Si no hay más vértices alcanzables, salir del bucle
        if (!currentVertex || minDistance === Infinity) {
            break;
        }
        
        // Eliminar el vértice actual de los no visitados
        const index = unvisitedVertices.indexOf(currentVertex);
        if (index > -1) {
            unvisitedVertices.splice(index, 1);
        }
        
        // Para cada vecino del vértice actual
        for (const neighbor of currentVertex.getNeighbors()) {
            // Calcular la nueva distancia
            const currentDistInfo = distances.get(currentVertex);
            if (!currentDistInfo) continue;
            
            const weight = currentVertex.getEdgeWeight(neighbor);
            const newDistance = currentDistInfo.distance + weight;
            
            // Si encontramos un camino más corto, actualizar la distancia
            const neighborDistInfo = distances.get(neighbor);
            if (neighborDistInfo && newDistance < neighborDistInfo.distance) {
                distances.set(neighbor, {
                    distance: newDistance,
                    previousVertex: currentVertex
                });
            }
        }
    }
    
    // Mostrar resultados
    console.log(`\n--- Resultados del algoritmo de Dijkstra desde ${startVertex.label} ---`);
    for (const vertex of vertices) {
        const distInfo = distances.get(vertex);
        if (distInfo) {
            console.log(`Distancia a ${vertex.label}: ${distInfo.distance === Infinity ? 'No alcanzable' : distInfo.distance}`);
            
            // Reconstruir y mostrar el camino
            if (distInfo.distance !== Infinity && vertex !== startVertex) {
                const path: string[] = [vertex.label];
                let current = distInfo.previousVertex;
                
                while (current) {
                    path.unshift(current.label);
                    const currentDistInfo = distances.get(current);
                    current = currentDistInfo ? currentDistInfo.previousVertex : null;
                }
                
                console.log(`Camino: ${path.join(' -> ')}`);
            }
        }
    }
    
    return distances;
}