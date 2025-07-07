import { useEffect, useState } from "react";
import CarruselImage from "../../pages/home/CarruselImage";

export const Pantalla_inicial = () => {
    const [nombrePaciente, setNombrePaciente] = useState("");
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const obtenerDatosPaciente = async () => {
            try {
                const idPaciente = localStorage.getItem("id_paciente");
                console.log("ID del paciente desde localStorage:", idPaciente);
                
                if (!idPaciente) {
                    console.log("No se encontró ID del paciente en localStorage");
                    setNombrePaciente("Usuario");
                    setLoading(false);
                    return;
                }

                const response = await fetch(`http://localhost:4000/paciente/sesion_iniciada/${idPaciente}`, {
                    method: "GET",
                    headers: {
                        "Content-Type": "application/json",
                    },
                    credentials: 'include'
                });

                console.log("Response status:", response.status);
                
                if (response.ok) {
                    const data = await response.json();
                    console.log("=== DATOS RECIBIDOS ===");
                    console.log("Datos completos:", data);
                    console.log("Tipo de data:", typeof data);
                    console.log("Es array?:", Array.isArray(data));
                    
                    if (data && typeof data === 'object') {
                        console.log("Todas las propiedades:", Object.keys(data));
                        console.log("Valor de 'nombre':", data.nombre);
                        console.log("Valor de 'nombres':", data.nombres);
                        
                        // Intentar diferentes campos posibles
                        const nombre = data.nombre || data.nombres || data.Nombre || data.Nombres || "Usuario";
                        console.log("Nombre final seleccionado:", nombre);
                        setNombrePaciente(nombre);
                    } else {
                        console.log("Los datos no son un objeto válido");
                        setNombrePaciente("Usuario");
                    }
                } else {
                    console.log("Error en la respuesta:", response.status);
                    const errorData = await response.json();
                    console.log("Error data:", errorData);
                    setNombrePaciente("Usuario");
                }
            } catch (error) {
                console.error("Error al obtener datos del paciente:", error);
                setNombrePaciente("Usuario");
            } finally {
                setLoading(false);
            }
        };

        obtenerDatosPaciente();
    }, []);

    if (loading) {
        return (
            <div className="flex items-center justify-center h-64">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
            </div>
        );
    }

    return (
        <div className="w-full max-w-6xl mx-auto p-4 space-y-8">
            {/* Mensaje de bienvenida */}
            <div className="text-center mb-8">
                <h1 className="text-4xl md:text-5xl font-bold text-blue-500 mb-2">
                    ¡Bienvenido, {nombrePaciente}!
                </h1>
                <h2 className="text-lg text-blue-400">
                    Nos alegra tenerte de vuelta. Aquí puedes gestionar tus citas médicas y consultar tu historial.
                </h2>
            </div>

            {/* Carrusel de imágenes */}
            <div className="w-full">
                <CarruselImage />
            </div>

            {/* Información adicional */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
                <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-blue-500">
                    <div className="flex items-center mb-3">
                        <svg className="w-6 h-6 text-blue-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3a1 1 0 011-1h6a1 1 0 011 1v4h3a1 1 0 011 1v8a1 1 0 01-1 1H5a1 1 0 01-1-1V8a1 1 0 011-1h3z" />
                        </svg>
                        <h3 className="text-lg font-semibold text-gray-800">Citas Médicas</h3>
                    </div>
                    <p className="text-gray-600 text-sm">
                        Programa y gestiona tus citas médicas con nuestros especialistas.
                    </p>
                </div>

                <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-green-500">
                    <div className="flex items-center mb-3">
                        <svg className="w-6 h-6 text-green-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                        </svg>
                        <h3 className="text-lg font-semibold text-gray-800">Historial Médico</h3>
                    </div>
                    <p className="text-gray-600 text-sm">
                        Consulta tu historial médico y el seguimiento de tus tratamientos.
                    </p>
                </div>

                <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-purple-500">
                    <div className="flex items-center mb-3">
                        <svg className="w-6 h-6 text-purple-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                        </svg>
                        <h3 className="text-lg font-semibold text-gray-800">Perfil Personal</h3>
                    </div>
                    <p className="text-gray-600 text-sm">
                        Actualiza tu información personal y preferencias de cuenta.
                    </p>
                </div>
            </div>
        </div>
    );
}