import { Graph } from "./Graph";
//import { Bfs } from './paths/Bfs';
//import { Dfs } from './paths/Dfs'
import { prim } from './algorithms/Prim';
import { printDijkstraResult } from './paths/Dijkstra';

export const main = () => {
    const graph: Graph = new Graph();
    
    // Ejecutar algoritmo de Prim
    console.log("Ejecutando algoritmo de Prim:");
    prim(graph);
    
    // Ejecutar algoritmo de Dijkstra
    console.log("\nEjecutando algoritmo de Dijkstra:");
    const startVertex = graph.getVertex()[0]; // Comenzando desde el primer vértice (v1)
    printDijkstraResult(startVertex, graph);
}