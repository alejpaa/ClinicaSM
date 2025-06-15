import HomePage from "./components/home_page/HomePage.jsx"
import Login from "./components/login-registro/Login.jsx"
import Registro from "./components/login-registro/Registro.jsx"
import Nosotros from "./components/home_page/Nosotros.jsx"

import Inicio from "./components/medico_inicio/inicio.jsx"
import Perfil from "./components/medico_inicio/perfil.jsx";
 {/* import CIta from "./components/medico_inicio/cita.jsx" 
 */}
import MedicoLayout from "./components/medico_inicio/MedicoLayout.jsx"

import Triaje from "./components/medico_inicio/triaje.jsx"
import PacienteTriaje from "./components/medico_inicio/PacienteTriaje.jsx"
import Horario from "./components/medico_inicio/horario.jsx"
import Turno from "./components/medico_inicio/turno.jsx"; 

import { BrowserRouter as Router, Routes, Route } from "react-router-dom"

import  Inicio_paciente2  from "./components/paciente_incio/Inicio_paciente2.jsx"
import { Informacion_paciente } from "./components/paciente_incio/Informacion-paciente.jsx"
import { Pantalla_inicial } from "./components/paciente_incio/Pantalla_inicial.jsx"
import { MisDoctoresPaciente } from "./components/paciente_incio/MisDoctoresPaciente.jsx"
import { HistorialDeCitas } from "./components/paciente_incio/HistorialDeCitas.jsx"
import CitasProgramadas  from "./components/paciente_incio/CitasProgramadas.jsx"
import ProximasCitasCard from "./components/paciente_incio/CartillaCitaPaciente.jsx"


const App = () => {
  return (
    <Router>
      <Routes>
         {/* Rutas generales */}
        <Route path="/" element={<HomePage/>}/>
        <Route path="/login" element={<Login/>}/>
        <Route path="/registro" element={<Registro/>}/>
        <Route path="/nosotros" element={<Nosotros/>}/>
        {/* Puedes agregar más rutas aquí según sea necesario */}

        {/* Rutas anidadas del médico */}
        <Route path="/inicio_medico/:id" element={<MedicoLayout />}>
          <Route index element={<Inicio />} />
          <Route path="perfil" element={<Perfil />} />
          {/* <Route path="cita" element={<CIta />} /> */}
          <Route path="triaje" element={<Triaje />} />
          <Route path="triaje/registrar/:id_admision" element={<PacienteTriaje />} />
          <Route path="horario" element={<Horario />} />
          <Route path="horario/:id_turno" element={<Turno />} />
        </Route>
        <Route path="/inicio_paciente/:numero_historia_clinica" element={<Inicio_paciente2/>}>
              <Route index element={<Pantalla_inicial/>}/>
              <Route path="mi_informacion" element={<Informacion_paciente/>}/>
              <Route path="mis_doctores" element={<MisDoctoresPaciente/>}/>
              <Route path="historial_citas" element={<HistorialDeCitas/>}/>
              <Route path="citas_programadas" element={<CitasProgramadas/>}/>
        
              {/* Puedes agregar más rutas anidadas aquí si es necesario */}
        </Route>
      
      </Routes>
    </Router>
  )
}

export default App