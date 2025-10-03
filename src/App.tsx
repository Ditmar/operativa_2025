import './App.css'
import { useEffect, useState } from 'react'
import Vertex from './graphs/Vertex'
import { dijkstra } from './graphs/algorithms/Dijkstra'

function App() {
  const [output, setOutput] = useState<string[]>([]);
  
  useEffect(() => {
    // Crear un grafo directamente en el componente
    const v1 = new Vertex("A");
    const v2 = new Vertex("B");
    const v3 = new Vertex("C");
    const v4 = new Vertex("D");
    const v5 = new Vertex("E");
    
    // Crear aristas
    v1.addNeighbor(v2, 10);
    v1.addNeighbor(v3, 3);
    v2.addNeighbor(v4, 5);
    v3.addNeighbor(v4, 8);
    v4.addNeighbor(v5, 2);
    v3.addNeighbor(v5, 7);
    
    // Crear grafo simplificado para la prueba
    const testGraph = {
      getVertex: () => [v1, v2, v3, v4, v5]
    };
    
    // Capturar la salida de la consola
    const originalConsoleLog = console.log;
    const logs: string[] = [];
    
    console.log = (...args) => {
      const message = args.map(arg => 
        typeof arg === 'object' ? JSON.stringify(arg) : String(arg)
      ).join(' ');
      logs.push(message);
      originalConsoleLog(...args);
    };
    
    // Ejecutar Dijkstra
    dijkstra(testGraph);
    
    // Restaurar console.log
    console.log = originalConsoleLog;
    
    // Actualizar el estado con los logs
    setOutput(logs);
  }, []);

  return (
    <div className="App">
      <h1>Algoritmo de Dijkstra</h1>
      <div className="output">
        {output.map((line, index) => (
          <div key={index} className="log-line">{line}</div>
        ))}
      </div>
    </div>
  )
}

export default App
