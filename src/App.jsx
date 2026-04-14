import Navbar from './components/Navbar'
import { Routes, Route } from 'react-router-dom'

import Home from './pages/Home'
import Animations from './pages/Animations'
import About from './pages/About'

import ProjectDetail from './pages/ProjectDetail'

import ScrollToTop from "./components/ScrollToTop"

function App() {
  return (
    <>
      <Navbar />
      <ScrollToTop />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/animations" element={<Animations />} />
        <Route path="/about" element={<About />} />
        <Route path="/project/:id" element={<ProjectDetail />} />
      </Routes>
    </>
  )
}

export default App