import { useState } from 'react'
import Pedras from './Components/pedras';
import './App.css'
import './Components/pedras.css';


function App(){
  const [count, setCount] = useState(0);
  
  return (
   <>

<Pedras />

</>


  )

}

export default App
