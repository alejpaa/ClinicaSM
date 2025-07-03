import HomePage from "@pages/home/HomePage.jsx"
import MainLayout from "@layouts/MainLayout.jsx"
import Login from "./components/login-registro/Login.jsx"
import Registro from "./components/login-registro/Registro.jsx"
import Nosotros from "@pages/home/Nosotros.jsx"

import Inicio from "./components/medico_inicio/inicio.jsx"
import Perfil from "./components/medico_inicio/perfil.jsx";

import MedicoLayout from "./components/medico_inicio/MedicoLayout.jsx"

import Triaje from "./components/medico_inicio/triaje.jsx"
import CitasProgramadasDoctor from "./components/medico_inicio/cita.jsx" 

import PacienteTriaje from "./components/medico_inicio/PacienteTriaje.jsx"
import Horario from "./components/medico_inicio/horario.jsx"
import Turno from "./components/medico_inicio/turno.jsx"; 
import HistorialPacientes from "./components/medico_inicio/HistorialPacientes.jsx";
import AdministrarMedicos from "./components/medico_inicio/AdministrarMedicos.jsx";
import AdministrarHorarios from "./components/medico_inicio/AdministrarHorarios.jsx";
import DetallePaciente from "./components/medico_inicio/DetallePaciente.jsx";
import ErrorBoundary from "./components/medico_inicio/ErrorBoundary.jsx";
import EditarMedico from "./components/medico_inicio/EditarMedico.jsx";

import { BrowserRouter as Router, Routes, Route } from "react-router-dom"

import  Inicio_paciente2  from "./components/paciente_incio/Inicio_paciente2.jsx"
import { Informacion_paciente } from "./components/paciente_incio/Informacion-paciente.jsx"
import { Pantalla_inicial } from "./components/paciente_incio/Pantalla_inicial.jsx"
import { SacarCita } from "./components/paciente_incio/SacarCita.jsx"
import { HistorialDeCitas } from "./components/paciente_incio/HistorialDeCitas.jsx"
import CitasProgramadas  from "./components/paciente_incio/CitasProgramadas.jsx"
import Especialidades from "@pages/Especialidades/Especialidades.jsx"
import EspecialidadDetalle from "@pages/Especialidades/EspecialidadDetalle.jsx"

import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';



const App = () => {
  return (
    <Router>
      <Routes>
         {/* MainLayout */}
        <Route path="/" element={<MainLayout />}>
          {/* Aquí puedes agregar rutas que se renderizarán dentro del MainLayout */}
          <Route index element={<HomePage />} />
          <Route path="nosotros" element={<Nosotros />} />
          <Route path="especialidades" element={<Especialidades />} /> 
          <Route path="especialidad/:nombreEspecialidad" element={<EspecialidadDetalle />} />
        </Route>
        
        <Route path="/login" element={<Login/>}/>
        <Route path="/registro" element={<Registro/>}/>
        {/* Puedes agregar más rutas aquí según sea necesario */}

        {/* Rutas anidadas del médico */}
        <Route path="/inicio_medico/:id" element={<MedicoLayout />}>
          <Route index element={<Inicio />} />
          <Route path="perfil" element={<Perfil />} />
          <Route path="cita" element={<CitasProgramadasDoctor />} /> 
          <Route path="triaje" element={<Triaje />} />
          <Route path="triaje/registrar/:id_admision" element={<PacienteTriaje />} />
          <Route path="horario" element={<Horario />} />
          <Route path="horario/:id_turno" element={<Turno />} />
          <Route path="historial-pacientes" element={<HistorialPacientes />} />
          <Route path="historial-pacientes/detalle-paciente" element={<DetallePaciente />} />
          <Route path="administrar-medicos" element={<AdministrarMedicos />} />
          <Route path="administrar-horarios" element={
            <ErrorBoundary>
              <AdministrarHorarios />
            </ErrorBoundary>
          } />
          <Route path="editar-medico/:id" element={<EditarMedico />} />
        </Route>
        <Route path="/inicio_paciente/:numero_historia_clinica" element={<Inicio_paciente2/>}>
              <Route index element={<Pantalla_inicial/>}/>
              <Route path="mi_informacion" element={<Informacion_paciente/>}/>
              <Route path="mis_doctores" element={<SacarCita/>}/>
              <Route path="historial_citas" element={<HistorialDeCitas/>}/>
              <Route path="citas_programadas" element={<CitasProgramadas/>}/>{/*estaba : CitasProgramadas */}
        
              {/* Puedes agregar más rutas anidadas aquí si es necesario */}
        </Route>
      
      </Routes>
      <ToastContainer position="top-right" autoClose={3000} />
    </Router>
  )
}

export default App