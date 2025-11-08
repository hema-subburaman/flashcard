import React from 'react'
import GridBoard from "./components/GridBoard"
import './App.css'
const App = () => {

  return (
    <div className="max-w-[900px] mx-auto pt-16 px-4">
      <h1 className='bg-white text-center text-2xl font-medium text-fuchsia-900 rounded-lg py-2 mb-10'>Memory Game</h1>
      <GridBoard />
    </div>
  )
}

export default App
