import './HistorialDeCitas.css';
import { use, useEffect, useState } from "react";


export const HistorialDeCitas = () => {

    const [historial, setHistorial]   = useState([]);
    const [cargando, setCargando]     = useState(true);
    const [error,    setError]        = useState(null);

    const idPaciente = localStorage.getItem("id_paciente");

    useEffect(()=>{
        const cargarHistorial = async () => {
        
            try{
                
                const response = await fetch(`http://localhost:4000/paciente/historial_citas/${idPaciente}`,
                {
                  method: "GET",  
                  headers : {
                    "Content-Type": "application/json",
                  },
                  credentials: 'include'  
                });

                if(response.ok){
                    const data = await response.json();
                    setHistorial(data);
                }
                
            }catch(error){
                console.error("Error al cargar el historial de citas:", error);
                setError(error);
            }finally{
                setCargando(false);
            }

        }

        if(idPaciente){
              cargarHistorial(); 
            }
    },[idPaciente])


    if (cargando) return <p>Cargando historial…</p>;
    if (error)    return <p>{error}</p>;
  return (
    <div className="historial-contenedor">
      <h2 className='historial-wrapperh2'>Historial de Citas</h2>

      <table className="historial-table">
        <thead>
          <tr>
            <th>#</th>
            <th>Fecha</th>
            <th>Nombre de médico</th>
            <th>Diagnóstico</th>
            <th>Tratamiento</th>
            <th>Estado</th>
          </tr>
        </thead>

        <tbody>
          {historial.map((cita, index) => (
            <tr key={index}>
              <td>{index + 1}</td>
              <td>{new Date(cita.fecha_atencion).toLocaleDateString("es-PE")}</td>
              <td>{cita.nombre}</td>
              <td>{cita.diagnostico}</td>
              <td>{cita.tratamiento}</td>
              <td className={
                cita.estado === 'Alta' ? 'estado-finalizado'
                : cita.estado === 'activo' ? 'estado-pendiente'
                : 'estado-cancelado'
              }>
                {cita.estado}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};
