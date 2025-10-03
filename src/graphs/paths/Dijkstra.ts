import type Vertex from "../Vertex";
import type { Graph } from "../Graph";

interface DistanceMap {
  [key: string]: number;
}

interface PreviousMap {
  [key: string]: Vertex | null;
}

export const Dijkstra = (graph: Graph, startVertex: Vertex) => {
  // Inicializar distancias y nodos previos
  const distances: DistanceMap = {};
  const previous: PreviousMap = {};
  const unvisited: Vertex[] = [];

  // Inicializar todos los vértices
  graph.getVertex().forEach(vertex => {
    distances[vertex.label] = vertex === startVertex ? 0 : Infinity;
    previous[vertex.label] = null;
    unvisited.push(vertex);
    vertex.setIsVisited(false);
  });

  while (unvisited.length > 0) {
    // Encontrar el vértice con la menor distancia
    let currentVertex: Vertex | null = null;
    let minDistance = Infinity;

    for (const vertex of unvisited) {
      if (distances[vertex.label] < minDistance) {
        minDistance = distances[vertex.label];
        currentVertex = vertex;
      }
    }

    // Si no hay vértice con distancia finita, terminamos
    if (!currentVertex || minDistance === Infinity) {
      break;
    }

    // Marcar como visitado y remover de la lista de no visitados
    currentVertex.setIsVisited(true);
    const index = unvisited.indexOf(currentVertex);
    if (index > -1) {
      unvisited.splice(index, 1);
    }

    // Actualizar distancias de los vecinos
    for (const neighbor of currentVertex.getNeighbors()) {
      if (!neighbor.getIsVisited()) {
        const weight = currentVertex.getEdgeWeight(neighbor);
        const totalDistance = distances[currentVertex.label] + weight;

        if (totalDistance < distances[neighbor.label]) {
          distances[neighbor.label] = totalDistance;
          previous[neighbor.label] = currentVertex;
        }
      }
    }
  }

  return { distances, previous };
};

// Función para reconstruir el camino más corto desde el origen hasta un destino
export const getShortestPath = (
  endVertex: Vertex,
  previous: PreviousMap
): Vertex[] => {
  const path: Vertex[] = [];
  let current: Vertex | null = endVertex;

  while (current) {
    path.unshift(current);
    current = previous[current.label];
  }

  return path;
};

// Función para imprimir el resultado del algoritmo de Dijkstra
export const printDijkstraResult = (
  startVertex: Vertex,
  graph: Graph
): void => {
  const { distances, previous } = Dijkstra(graph, startVertex);
  
  console.log(`Distancias más cortas desde ${startVertex.label}:`);
  graph.getVertex().forEach(vertex => {
    if (vertex !== startVertex) {
      const distance = distances[vertex.label];
      const path = getShortestPath(vertex, previous);
      const pathStr = path.map(v => v.label).join(" -> ");
      
      console.log(`A ${vertex.label}: ${distance === Infinity ? "No hay camino" : distance}`);
      console.log(`Camino: ${pathStr}`);
    }
  });
};