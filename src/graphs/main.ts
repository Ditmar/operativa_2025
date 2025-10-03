import { Graph } from "./Graph";
//import { Bfs } from './paths/Bfs';
//import { Dfs } from './paths/Dfs'
import { prim } from './algorithms/Prim';
import { dijkstra } from './algorithms/Dijkstra';
import Vertex from "./Vertex";

export const main = () => {
    console.log("Iniciando la aplicación...");
    
    try {
        // Crear un nuevo grafo manualmente
        console.log("Creando nuevo grafo manualmente...");
        const graph = new Graph();
        
        // Si el grafo está vacío, creamos uno manualmente
        if (graph.getVertex().length === 0) {
            console.log("El grafo está vacío, creando vértices manualmente...");
            
            // Crear vértices
            const v1 = new Vertex("v1");
            const v2 = new Vertex("v2");
            const v3 = new Vertex("v3");
            const v4 = new Vertex("v4");
            const v5 = new Vertex("v5");
            
            // Añadir vértices al grafo
            graph.addVertex(v1);
            graph.addVertex(v2);
            graph.addVertex(v3);
            graph.addVertex(v4);
            graph.addVertex(v5);
            
            // Crear aristas
            const edge1 = v1.addNeighbor(v2, 10);
            const edge2 = v1.addNeighbor(v3, 3);
            const edge3 = v2.addNeighbor(v4, 5);
            const edge4 = v3.addNeighbor(v4, 8);
            const edge5 = v4.addNeighbor(v5, 2);
            const edge6 = v3.addNeighbor(v5, 7);
            
            // Añadir aristas al grafo
            graph.addEdges(edge1);
            graph.addEdges(edge2);
            graph.addEdges(edge3);
            graph.addEdges(edge4);
            graph.addEdges(edge5);
            graph.addEdges(edge6);
        }
        
        // Imprimir los vértices para depuración
        const vertices = graph.getVertex();
        console.log(`Vértices en el grafo (${vertices.length}):`, vertices.map(v => v.label));
        
        // Ejecutar el algoritmo de Prim
        console.log("Ejecutando algoritmo de Prim:");
        prim(graph);
        
        // Ejecutar Dijkstra (usa automáticamente el primer vértice como inicio)
        console.log("\nEjecutando algoritmo de Dijkstra:");
        
        // Verificar que el grafo tenga vértices
        if (vertices.length > 0) {
            console.log(`Encontrados ${vertices.length} vértices, ejecutando Dijkstra...`);
            dijkstra(graph);
        } else {
            console.error("No se encontraron vértices en el grafo");
        }
    } catch (error) {
        console.error("Error en la ejecución:", error);
    }
}