import { useEffect, useState } from 'react'
import './App.css'

function App() {
  const [fact,setFact] = useState("facto de gatito")

  useEffect(()=>{
    fetch("https://catfact.ninja/fact")
    .then(res=>res.json())
    .then(data=>setFact(data.fact))
  },[])


  return (
    <>
      <h1>App de gatitos</h1>
      <p>{fact}</p>
    </>
  )
}

export default App
