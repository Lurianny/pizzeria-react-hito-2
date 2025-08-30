import './App.css'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import PizzasProvider from './context/PizzasContext'

// Importamos nuestros componentes y vistas
import Navbar from './components/Navbar'
import Home from './views/Home'
import Pizza from './views/Pizza'
import Carrito from './views/Carrito'

function App() {
  return (
    <>
      <PizzasProvider>
        <BrowserRouter>
          <Navbar />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/pizza/:id" element={<Pizza />} />
            <Route path="/carrito" element={<Carrito />} />
          </Routes>
        </BrowserRouter>
      </PizzasProvider>
    </>
  )
}

export default App
