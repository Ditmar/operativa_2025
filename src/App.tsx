import './App.css'
import { useEffect } from 'react'
import { main } from './graphs/main'
function App() {
  
  useEffect(() => {
    main();
  },[]);

  return (
    <>
      <div>
        Graphs;
        yarn
      </div>
    </>
  )
}

export default App
