import { Graph } from "./Graph";
//import { Bfs } from './paths/Bfs';
//import { Dfs } from './paths/Dfs'
//import { prim } from "./algorithms/Prim";
import { dijkstra } from "./algorithms/Dikjstra";

export const main = () => {
    const graph: Graph = new Graph();
  // prim(graph);
    dijkstra(graph, "v1");

};
