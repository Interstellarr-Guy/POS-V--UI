import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import ProductTiles from './components/uiComponents/ProductTiles'
import BillSummary from './components/uiComponents/BillSummary'

function App() {
  const [count, setCount] = useState(0)

  return (
    
     <div className='flex w-full h-screen bg-[#333] overflow-hidden'>
      <aside className='w-[27%]'><BillSummary /> </aside>
      
     <ProductTiles />
     </div>
        
  )
}

export default App
