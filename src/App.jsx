import { Routes, Route } from 'react-router-dom'
import Nav from './components/Nav.jsx'
import Footer from './components/Footer.jsx'
import ScrollToTop from './components/ScrollToTop.jsx'
import Homepage from './pages/Homepage.jsx'
import Method from './pages/Method.jsx'
import InnerCircle from './pages/InnerCircle.jsx'

export default function App() {
  return (
    <div className="min-h-screen flex flex-col bg-linen text-charcoal font-body">
      <ScrollToTop />
      <Nav />
      <main className="flex-1 pt-20">
        <Routes>
          <Route path="/" element={<Homepage />} />
          <Route path="/method" element={<Method />} />
          <Route path="/inner-circle" element={<InnerCircle />} />
        </Routes>
      </main>
      <Footer />
    </div>
  )
}
