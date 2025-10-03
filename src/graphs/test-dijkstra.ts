import { Graph } from "./Graph";
import { printDijkstraResult } from './paths/Dijkstra';

// Crear una instancia del grafo
const graph: Graph = new Graph();

// Ejecutar algoritmo de Dijkstra
console.log("\nEjecutando algoritmo de Dijkstra:");
const startVertex = graph.getVertex()[0]; // Comenzando desde el primer vértice (v1)
printDijkstraResult(startVertex, graph);

// Mostrar mensaje de finalización
console.log("\nPrueba de Dijkstra completada.");