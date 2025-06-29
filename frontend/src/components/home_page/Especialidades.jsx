import { useState, useEffect } from 'react';
import Header from '../home_page/Header';
import Contactanos from '../home_page/Contactanos';

const Especialidades = () => {
  const [especialidades, setEspecialidades] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchEspecialidades = async () => {
      try {
        const response = await fetch('http://localhost:4000/especialidad/');
        if (response.ok) {
          const data = await response.json();
          setEspecialidades(data);
        }
      } catch (error) {
        console.error('Error al cargar especialidades:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchEspecialidades();
  }, []);

  // Skeleton cards para mostrar mientras carga
  const SkeletonCard = () => (
    <div className="bg-white rounded-xl p-6 shadow-md border border-gray-100 flex flex-col items-center text-center">
      <div className="w-20 h-20 mb-4 bg-gray-200 rounded-lg animate-pulse"></div>
      <div className="w-3/4 h-4 bg-gray-200 rounded mb-3 animate-pulse"></div>
      <div className="w-full h-3 bg-gray-200 rounded mb-2 animate-pulse"></div>
      <div className="w-5/6 h-3 bg-gray-200 rounded mb-2 animate-pulse"></div>
      <div className="w-2/3 h-3 bg-gray-200 rounded animate-pulse"></div>
    </div>
  );

  return (
    <div>
      <Header />
      
      <div className="min-h-screen bg-gray-50">
        {/* Nose podria poner acaxd */}
        {/* <section className="bg-gradient-to-br from-blue-700 to-blue-500 text-white py-20 px-5 text-center">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Nuestras Especialidades Médicas
            </h1>
            <p className="text-lg md:text-xl max-w-2xl mx-auto opacity-90 leading-relaxed">
              En Clínica San Marcos contamos con más de 40 especialidades médicas 
              para brindarte la mejor atención en salud
            </p>
          </div>
        </section> */}

        {/* Grid de Especialidades */}
        <section className="py-16 px-5">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-center text-3xl md:text-4xl font-bold text-blue-700 mb-12">
              Todas nuestras especialidades ({especialidades.length})
            </h2>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {loading ? (
                // Mostrar skeleton cards mientras carga
                Array.from({ length: 12 }).map((_, index) => (
                  <SkeletonCard key={index} />
                ))
              ) : (
                // Mostrar especialidades reales
                especialidades.map((especialidad) => (
                  <a 
                    key={especialidad.id_especialidad} 
                    href={`/especialidad/${especialidad.nombre}`} 
                    className="bg-white rounded-xl p-6 shadow-md hover:shadow-xl transition-all duration-300 border border-gray-100 hover:border-blue-400 hover:-translate-y-2 flex flex-col items-center text-center group"
                  >
                    <figure className="w-20 h-20 mb-4 flex items-center justify-center">
                      {especialidad.IMG ? (
                        <img 
                          src={especialidad.IMG} 
                          alt={especialidad.nombre}
                          className="w-full h-full object-contain"
                          onError={(e) => {
                            e.target.style.display = 'none';
                            e.target.nextSibling.style.display = 'flex';
                          }}
                        />
                      ) : null}
                      <div 
                        className={`w-full h-full bg-gradient-to-br from-blue-500 to-blue-700 rounded-lg flex items-center justify-center ${especialidad.IMG ? 'hidden' : 'flex'}`}
                        style={especialidad.IMG ? {display: 'none'} : {}}
                      >
                        <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                        </svg>
                      </div>
                    </figure>
                    
                    <h3 className="text-lg font-bold text-gray-800 mb-3 group-hover:text-blue-600 transition-colors duration-300">
                      {especialidad.nombre}
                    </h3>
                    
                    {especialidad.concepto && (
                      <p className="text-sm text-gray-600 leading-relaxed line-clamp-3">
                        {especialidad.concepto}
                      </p>
                    )}
                    
                    <div className="mt-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <span className="text-blue-600 font-semibold text-sm">
                        Ver más información →
                      </span>
                    </div>
                  </a>
                ))
              )}
            </div>

            {/* Mensaje si no hay especialidades */}
            {!loading && especialidades.length === 0 && (
              <div className="text-center py-16">
                <p className="text-xl text-gray-500">
                  No se pudieron cargar las especialidades en este momento.
                </p>
              </div>
            )}
          </div>
        </section>
      </div>

      <Contactanos />
    </div>
  );
};

export default Especialidades;