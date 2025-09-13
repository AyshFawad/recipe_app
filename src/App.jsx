import Search from './Components/Search'
import './App.css'
import { useState } from 'react'

function App() {
  const [searchTerm,setSearchTerm] = useState("");

  return (
    <main>
      <div className='pattern' />
      <div className='wrapper'>
      <header>
        <img src="./hero-img.jpg" alt="hero image" />
        <h1>What's <span className='text-gradient'>Cooking</span></h1>
        <Search searchTerm={searchTerm} setSearchTerm={setSearchTerm}/>
      </header>
      </div>
    </main>
  )
}

export default App
