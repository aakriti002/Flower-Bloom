import { Routes, Route, useLocation } from 'react-router-dom'
import { motion } from 'framer-motion'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import FlowerCollection from './pages/FlowerCollection'
import BouquetBuilder from './pages/BouquetBuilder'
import PersonaliseMessage from './pages/PersonaliseMessage'
import FinalPreview from './pages/FinalPreview'
import MyCreations from './pages/MyCreations'
import About from './pages/About'

export default function App() {
  const { pathname } = useLocation()
  return (<>
    <Navbar />
    {/* key makes each page fade in */}
    <motion.main key={pathname} initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mx-auto min-h-screen max-w-6xl p-5">
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/flowers" element={<FlowerCollection />} />
        <Route path="/create" element={<BouquetBuilder />} />
        <Route path="/message" element={<PersonaliseMessage />} />
        <Route path="/preview" element={<FinalPreview />} />
        <Route path="/creations" element={<MyCreations />} />
        <Route path="/about" element={<About />} />
        <Route path="*" element={<Home />} />
      </Routes>
    </motion.main>
    <Footer />
  </>)
}
