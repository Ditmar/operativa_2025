import Vertex from "./Vertex";
import { dijkstra } from "./algorithms/Dijkstra";

// Clase simplificada de Graph para pruebas
class TestGraph {
    vertexList: Vertex[] = [];
    
    constructor() {
        // Crear vértices
        const v1 = new Vertex("A");
        const v2 = new Vertex("B");
        const v3 = new Vertex("C");
        const v4 = new Vertex("D");
        const v5 = new Vertex("E");
        
        // Añadir vértices al grafo
        this.vertexList.push(v1, v2, v3, v4, v5);
        
        // Crear aristas
        v1.addNeighbor(v2, 10);
        v1.addNeighbor(v3, 3);
        v2.addNeighbor(v4, 5);
        v3.addNeighbor(v4, 8);
        v4.addNeighbor(v5, 2);
        v3.addNeighbor(v5, 7);
    }
    
    getVertex() {
        return this.vertexList;
    }
}

// Función para ejecutar la prueba
export function testDijkstra() {
    console.log("=== PRUEBA DEL ALGORITMO DE DIJKSTRA ===");
    
    // Crear grafo de prueba
    const testGraph = new TestGraph();
    
    // Verificar que el grafo tenga vértices
    const vertices = testGraph.getVertex();
    console.log(`Vértices en el grafo (${vertices.length}):`, vertices.map(v => v.label));
    
    // Ejecutar Dijkstra
    if (vertices.length > 0) {
        console.log(`Ejecutando Dijkstra desde el vértice ${vertices[0].label}...`);
        dijkstra(testGraph);
    } else {
        console.error("No hay vértices en el grafo de prueba");
    }
}

// Ejecutar la prueba
testDijkstra();