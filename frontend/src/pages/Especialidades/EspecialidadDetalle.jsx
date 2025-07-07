import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';

const EspecialidadDetalle = () => {
  const { nombreEspecialidad } = useParams();
  const navigate = useNavigate();
  const [especialidad, setEspecialidad] = useState(null);
  const [medicos, setMedicos] = useState([]);
  const [loading, setLoading] = useState(true);

  const handleReservarCita = () => {
    const idPaciente = localStorage.getItem('id_paciente');
    
    if (idPaciente) {
      // Pasar la especialidad como parámetro de consulta
      const especialidadParam = encodeURIComponent(especialidad.nombre);
      navigate(`/inicio_paciente/${idPaciente}/mis_doctores?especialidad=${especialidadParam}`);
    } else {
      navigate('/login');
    }
  };

  useEffect(() => {
    


    const fetchEspecialidadDetalle = async () => {
      try {
        setLoading(true);
        
        // Obtener todas las especialidades
        const response = await fetch('http://localhost:4000/especialidad/');
        if (response.ok) {
          const especialidades = await response.json();
          
          // Buscar la especialidad por nombre (decodificar URL)
          const nombreDecodificado = decodeURIComponent(nombreEspecialidad);
          const especialidadEncontrada = especialidades.find(
            esp => esp.nombre.toLowerCase() === nombreDecodificado.toLowerCase()
          );
          
          if (especialidadEncontrada) {
            setEspecialidad(especialidadEncontrada);
            
            // Opcional: Obtener médicos de esta especialidad
            await fetchMedicosPorEspecialidad(especialidadEncontrada.id_especialidad);
          } else {
            setError('Especialidad no encontrada');
          }
        }
      } catch (error) {
        console.error('Error al cargar especialidad:', error);
        setError('Error al cargar la información');
      } finally {
        setLoading(false);
      }
    };

    const fetchMedicosPorEspecialidad = async (idEspecialidad) => {
      try {
        // Ajusta esta URL según tu API de médicos
        const response = await fetch(`http://localhost:4000/especialidad/${idEspecialidad}`);
        if (response.ok) {
          const medicosData = await response.json();
          setMedicos(medicosData);
        }
      } catch (error) {
        console.error('Error al cargar médicos:', error);
        // No es crítico, continúa sin médicos
      }
    };

    if (nombreEspecialidad) {
      fetchEspecialidadDetalle();
    }
  }, [nombreEspecialidad]);

  // Skeleton Components
  const SkeletonHero = () => (
    <section className="bg-gradient-to-br from-blue-700 to-blue-500 text-white py-20 px-5">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center mb-4">
          <button 
            onClick={() => navigate('/especialidades')}
            className="text-white hover:text-blue-200 mr-4"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <span className="text-blue-200">Especialidades</span>
        </div>
        
        <div className="flex items-center gap-8">
          {/* Skeleton imagen */}
          <div className="w-32 h-32 bg-white bg-opacity-20 rounded-2xl flex items-center justify-center flex-shrink-0">
            <div className="w-24 h-24 bg-white bg-opacity-30 rounded-lg animate-pulse"></div>
          </div>
          
          {/* Skeleton información */}
          <div className="flex-1">
            <div className="h-12 bg-white bg-opacity-30 rounded mb-4 animate-pulse"></div>
            <div className="h-6 bg-white bg-opacity-20 rounded animate-pulse w-3/4"></div>
          </div>
        </div>
      </div>
    </section>
  );

  const SkeletonContent = () => (
    <section className="py-16 px-5">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12">
          {/* Skeleton información detallada */}
          <div>
            <div className="h-8 bg-gray-200 rounded mb-6 animate-pulse"></div>
            <div className="space-y-3">
              <div className="h-4 bg-gray-200 rounded animate-pulse"></div>
              <div className="h-4 bg-gray-200 rounded animate-pulse w-5/6"></div>
              <div className="h-4 bg-gray-200 rounded animate-pulse w-4/6"></div>
            </div>
            
            <div className="h-6 bg-gray-200 rounded mb-4 mt-8 animate-pulse w-1/3"></div>
            <div className="space-y-2">
              {Array.from({ length: 4 }).map((_, i) => (
                <div key={i} className="h-4 bg-gray-200 rounded animate-pulse w-5/6"></div>
              ))}
            </div>
          </div>

          {/* Skeleton sección de citas */}
          <div>
            <div className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100">
              <div className="h-6 bg-gray-200 rounded mb-6 animate-pulse w-1/2"></div>
              
              <div className="space-y-4 mb-8">
                {Array.from({ length: 3 }).map((_, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-gray-200 rounded-full animate-pulse"></div>
                    <div className="h-4 bg-gray-200 rounded animate-pulse flex-1"></div>
                  </div>
                ))}
              </div>
              
              <div className="h-12 bg-gray-200 rounded-xl animate-pulse"></div>
              <div className="h-4 bg-gray-200 rounded mt-4 animate-pulse w-2/3 mx-auto"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );


  return (
    <div>
      <div className="min-h-screen bg-gray-50">
        {/* Hero Section - Skeleton o contenido real */}
        {loading || !especialidad ? (
          <SkeletonHero />
        ) : (
          <section className="bg-gradient-to-br from-blue-700 to-blue-500 text-white py-20 px-5">
            <div className="max-w-4xl mx-auto">
              
              <div className="flex items-center gap-8">
                {/* Imagen de la especialidad */}
                <div className="w-32 h-32 bg-white bg-opacity-20 rounded-2xl flex items-center justify-center flex-shrink-0">
                  {especialidad.IMG ? (
                    <img 
                      src={especialidad.IMG} 
                      alt={especialidad.nombre}
                      className="w-24 h-24 object-contain"
                    />
                  ) : (
                    <svg className="w-16 h-16 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                    </svg>
                  )}
                </div>
                
                {/* Información */}
                <div className="flex-1">
                  <h1 className="text-4xl md:text-5xl font-bold mb-4">{especialidad.nombre}</h1>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* Contenido principal - Skeleton o contenido real */}
        {loading || !especialidad ? (
          <SkeletonContent />
        ) : (
          <section className="py-16 px-5">
            <div className="max-w-6xl mx-auto">
              <div className="grid md:grid-cols-2 gap-12">
                {/* Información detallada */}
                <div>
                  <h2 className="text-3xl font-bold text-gray-800 mb-6">Acerca de {especialidad.nombre}</h2>
                  
                  <div className="prose prose-lg text-gray-600">
                    {especialidad.concepto ? (
                      <p className="text-lg leading-relaxed mb-6">{especialidad.concepto}</p>
                    ) : (
                      <p className="text-lg leading-relaxed mb-6">
                        Especialidad médica dedicada al diagnóstico, tratamiento y seguimiento de pacientes 
                        con condiciones específicas de esta área de la medicina.
                      </p>
                    )}
                    
                    <h3 className="text-xl font-semibold text-gray-800 mb-4">¿Cuándo consultar?</h3>
                    <ul className="list-disc list-inside space-y-2 text-gray-600">
                      <li>Consultas preventivas y chequeos regulares</li>
                      <li>Síntomas específicos relacionados con esta especialidad</li>
                      <li>Seguimiento de tratamientos previos</li>
                      <li>Segunda opinión médica</li>
                    </ul>
                  </div>
                </div>

                {/* Sección de citas */}
                <div>
                  <div className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100">
                    <h3 className="text-2xl font-bold text-gray-800 mb-6">Reserva tu cita</h3>
                    
                    <div className="space-y-4 mb-8">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                          <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                          </svg>
                        </div>
                        <span className="text-gray-600">Horarios disponibles de Lunes a Viernes</span>
                      </div>
                      
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                          <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                          </svg>
                        </div>
                        <span className="text-gray-600">Profesionales especializados</span>
                      </div>
                      
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                          <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                          </svg>
                        </div>
                        <span className="text-gray-600">Instalaciones modernas</span>
                      </div>
                    </div>
                    
                    <button 
                      onClick={handleReservarCita}
                      className="w-full bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-semibold py-4 px-6 rounded-xl transition-all duration-300 hover:-translate-y-1"
                    >
                      Reservar Cita
                    </button>
                    
                    
                  </div>
                </div>
              </div>

              {/* Médicos de la especialidad */}
              {medicos.length > 0 && (
                <div className="mt-16">
                  <h2 className="text-3xl font-bold text-gray-800 mb-8 text-center">
                    Nuestros Especialistas en {especialidad.nombre}
                  </h2>
                  
                  <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {medicos.map((medico) => (
                      <div key={medico.id} className="bg-white rounded-xl p-6 shadow-md border border-gray-100">
                        <div className="text-center">
                          <div className="w-20 h-20 bg-gray-200 rounded-full mx-auto mb-4"></div>
                          <h3 className="font-semibold text-gray-800">{medico.nombre}</h3>
                          <p className="text-gray-600 text-sm">{medico.titulo || 'Especialista'}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </section>
        )}
      </div>
    </div>
  );
};

export default EspecialidadDetalle;