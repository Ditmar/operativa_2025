import { Graph } from "./Graph";
import Vertex from "./Vertex";
//import { Bfs } from './paths/Bfs';
//import { Dfs } from './paths/Dfs'
//import { prim } from './algorithms/Prim';
import { dijkstra } from './algorithms/Dijkstra';

export const main = () => {
    // Ejemplo (colócalo en main.ts o donde llamas a dijkstra)
const graph = new Graph();
graph.addVertex(new Vertex("A"));
graph.addVertex(new Vertex("B"));
const source = graph.getVertex().find(v => v.label === "A"); // instancia del grafo
if (!source) throw new Error("No se encontró source en el grafo");
dijkstra(graph, source);
}