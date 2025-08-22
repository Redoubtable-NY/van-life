import { useState } from 'react'
import viteLogo from '/vite.svg'
import { BrowserRouter, Routes, Route, Link} from 'react-router-dom'
import About from './pages/about.jsx'
import Home from './pages/home.jsx'
import Vans from './pages/vans.jsx'
import VanDetail from './pages/vanDetail.jsx'

import "./server.js"

function App() {
  return (
    <BrowserRouter>
      <nav className='site-nav'>
        <div className="nav-contents">
          <Link className='logo' to="/">#VANLIFE</Link>
          <div className='link-container'>
            <Link to="/about">About</Link>
            <Link to="/vans">Vans</Link>
          </div>
        </div>
      </nav>
      <Routes>
        <Route path="/" element={<Home />}/>
        <Route path="/about" element={<About />}/>
        <Route path="/vans/" element={<Vans />}/>
        <Route path="/vans/:id" element={<VanDetail />}/>
      </Routes>
    </BrowserRouter>
  )
}

export default App
