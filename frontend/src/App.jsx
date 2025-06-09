import HomePage from "./components/home_page/HomePage.jsx"
import Login from "./components/login-registro/Login.jsx"
import Registro from "./components/login-registro/Registro.jsx"
import { BrowserRouter as Router, Routes, Route } from "react-router-dom"

const App = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<HomePage/>}/>
        <Route path="/login" element={<Login/>}/>
        <Route path="/registro" element={<Registro/>}/>
        {/* Puedes agregar más rutas aquí según sea necesario */}
      </Routes>
    </Router>
  )
}

export default App