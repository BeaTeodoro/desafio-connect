import { BrowserRouter, Route, Routes } from "react-router-dom"
import Footer from "./components/footer/Footer"
import Header from "./components/header/Header"
import "./globalStyles.scss"
import Doacao from "./pages/doacao/Doacao"
import EventosEP from "./pages/eventosEP/EventosEP"
import Mentoria from "./pages/mentoria/Mentoria"
import PaginaInicial from "./pages/paginaInicial/PaginaInicial"
import Usuario from "./pages/usuario/Usuario"
import Voluntariado from "./pages/voluntariado/Voluntariado"

const App = () => {
  return (
    <BrowserRouter>
      <Header />
      <Routes>
        <Route path="/" element={<PaginaInicial />} />
        <Route path="/doacao" element={<Doacao />} />
        <Route path="/voluntariado" element={<Voluntariado />} />
        <Route path="/mentoria" element={<Mentoria />} />
        <Route path="/eventosEP" element={<EventosEP />} />
        <Route path="/usuario" element={<Usuario />} />
      </Routes>
      <Footer />
    </BrowserRouter>

  )
}

export default App
