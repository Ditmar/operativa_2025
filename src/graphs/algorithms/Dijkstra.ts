import type { Graph } from "../Graph";
import type Vertex from "../Vertex";

export const dijkstra = (graph: Graph) => {
    // Paso 0: Obtener todos los vértices y verificar que no esté vacío
    const allVertices = graph.getVertex();
console.log("Total vértices:", allVertices.length);
    console.log("Vértices:", allVertices);
    console.log("Graph object:", graph);

    if (allVertices.length === 0) {
        console.log("Grafo vacío");
        return { distances: new Map(), previous: new Map() };
    }

    // Tomar el primer vértice como inicio, igual que Prim
    const startVertex = allVertices[0];
    
    console.log("=== ALGORITMO DE DIJKSTRA ===");
    console.log(`Vértice inicial: ${startVertex.label}\n`);
    
    // Inicialización
    const distances: Map<Vertex, number> = new Map();
    const previous: Map<Vertex, Vertex | null> = new Map();
    const unvisited: Set<Vertex> = new Set();
    
    // Inicializar todas las distancias como infinito, excepto el inicio
    for (const vertex of allVertices) {
        distances.set(vertex, Infinity);
        previous.set(vertex, null);
        unvisited.add(vertex);
    }
    distances.set(startVertex, 0);
    
    // Paso 1: Procesamiento iterativo
    while (unvisited.size > 0) {
        // Encontrar el vértice no visitado con la distancia mínima
        let currentVertex: Vertex | null = null;
        let minDistance = Infinity;
        
        for (const vertex of unvisited) {
            const distance = distances.get(vertex)!;
            if (distance < minDistance) {
                minDistance = distance;
                currentVertex = vertex;
            }
        }
        
        if (!currentVertex) break;
        
        // Remover el vértice actual de no visitados
        unvisited.delete(currentVertex);
        
        // Actualizar distancias de los vecinos
        for (const neighbor of currentVertex.getNeighbors()) {
            if (!unvisited.has(neighbor)) continue;
            
            const edgeWeight = currentVertex.getEdgeWeight(neighbor);
            const currentDistance = distances.get(currentVertex)!;
            const neighborDistance = distances.get(neighbor)!;
            const newDistance = currentDistance + edgeWeight;
            
            if (newDistance < neighborDistance) {
                // Mostrar la decisión tomada
                console.log(`✓ ACTUALIZACIÓN: ${currentVertex.label} → ${neighbor.label}`);
                console.log(`  Peso: ${edgeWeight}`);
                console.log(`  Distancia: ${currentDistance} + ${edgeWeight} = ${newDistance}`);
                console.log(`  Ruta: ${getCurrentPath(previous, currentVertex)} → ${neighbor.label}\n`);
                
                distances.set(neighbor, newDistance);
                previous.set(neighbor, currentVertex);
            }
        }
        
        // Log para debugging (similar a tu Prim)
        console.log("Vértice actual: ", currentVertex.label);
        console.log("Distancias: ", Array.from(distances.entries()).map(([v, d]) => `${v.label}: ${d}`));
        console.log("No visitados: ", Array.from(unvisited).map(v => v.label));
        console.log("---");
    }
    
    // Mostrar resultados finales
    console.log("=== RESULTADOS FINALES ===");
    console.log(`Rutas más cortas desde ${startVertex.label}:\n`);
    
    for (const [vertex, distance] of distances.entries()) {
        if (vertex !== startVertex && distance < Infinity) {
            const path = getShortestPath(previous, vertex);
            const pathString = path.map(v => v.label).join(" → ");
            console.log(`📍 A ${vertex.label}: ${pathString}`);
            console.log(`   Distancia total: ${distance}`);
        }
    }
    
    console.log("\nDistancias mínimas:");
    for (const [vertex, distance] of distances.entries()) {
        console.log(`  ${vertex.label}: ${distance}`);
    }
    
    return { distances, previous };
};

// Función auxiliar para mostrar la ruta actual
const getCurrentPath = (previous: Map<Vertex, Vertex | null>, vertex: Vertex): string => {
    const path: string[] = [];
    let current: Vertex | null = vertex;
    
    while (current !== null) {
        path.unshift(current.label);
        current = previous.get(current) || null;
    }
    
    return path.join(" → ");
};

// Función para reconstruir el camino más corto
export const getShortestPath = (previous: Map<Vertex, Vertex | null>, target: Vertex): Vertex[] => {
    const path: Vertex[] = [];
    let current: Vertex | null = target;
    
    while (current !== null) {
        path.unshift(current);
        current = previous.get(current) || null;
    }
    
    return path;
};