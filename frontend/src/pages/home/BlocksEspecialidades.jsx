import { useRef, useState, useEffect } from "react";

const BlocksEspecialidades = () => {
  const scrollRef = useRef(null);
  const [especialidades, setEspecialidades] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchEspecialidades = async () => {
      try {
        const response = await fetch('http://localhost:4000/especialidad?limit=16');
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

  // Función para desplazar el contenedor a la derecha
  const scrollRight = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({
        left: 300,
        behavior: "smooth",
      });
    }
  };

  // Función para desplazar el contenedor a la izquierda
  const scrollLeft = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({
        left: -300,
        behavior: "smooth",
      });
    }
  };

  // Skeleton para loading
  const SkeletonCard = () => (
    <div className="relative bg-white rounded-2xl p-6 shadow-lg">
      <div className="w-12 h-12 bg-gray-200 rounded-full mb-4 animate-pulse"></div>
      <div className="w-3/4 h-4 bg-gray-200 rounded animate-pulse"></div>
    </div>
  );

  return (
    <section className="bg-blue-200 rounded-3xl m-4 py-12">
      {/* ---------------- TITULO SUPERIOR ---------------- */}
      <div className="max-w-5xl mx-auto text-blue-800 px-4 sm:px-6 lg:px-8 mb-8">
        <div className="flex items-center">
          {/* Ícono de estrella */}
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-8 w-8 text-brand-blue"
            viewBox="0 0 20 20"
            fill="currentColor"
          >
            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.957a1 1 0 00.95.69h4.158c.969 0 1.371 1.24.588 1.81l-3.37 2.447a1 1 0 00-.364 1.118l1.287 3.957c.3.921-.755 1.688-1.54 1.118l-3.37-2.447a1 1 0 00-1.176 0l-3.37 2.447c-.784.57-1.838-.197-1.539-1.118l1.286-3.957a1 1 0 00-.364-1.118L2.068 9.384c-.783-.57-.38-1.81.588-1.81h4.158a1 1 0 00.95-.69l1.286-3.957z" />
          </svg>

          {/* Texto principal: parte normal + parte en azul */}
          <h2 className="ml-3 text-2xl font-bold text-blue-800">
            Conoce todas nuestras especialidades médicas.{" "}
            <span className="text-brand-blue">Tu salud es nuestra prioridad</span>
          </h2>
        </div>
      </div>

      {/* ----------- CONTENEDOR CON SCROLL (2 filas fijas) ----------- */}
      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Grid con 2 filas y "columnas automáticas" */}
        <div
          ref={scrollRef}
          className="grid grid-flow-col grid-rows-2 auto-cols-[minmax(240px,1fr)] gap-6 overflow-x-auto pb-4 scrollbar-none"
        >
          {loading ? (
            // Mostrar skeleton cards mientras carga
            Array.from({ length: 12 }).map((_, index) => (
              <SkeletonCard key={index} />
            ))
          ) : (
            // Mostrar especialidades reales de la API
            especialidades.map((especialidad) => (
              <a
                href={`/especialidad/${especialidad.nombre}`}
                key={especialidad.id_especialidad}
                className="relative bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow duration-300 group cursor-pointer"
              >
                {/* Imagen o ícono por defecto */}
                <div className="w-12 h-12 bg-blue-50 rounded-full flex items-center justify-center mb-4 overflow-hidden">
                  {especialidad.IMG ? (
                    <img 
                      src={especialidad.IMG} 
                      alt={especialidad.nombre}
                      className="w-full h-full object-contain"
                      onError={(e) => {
                        // Si falla la imagen, mostrar ícono por defecto
                        e.target.style.display = 'none';
                        e.target.nextSibling.style.display = 'flex';
                      }}
                    />
                  ) : null}
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className={`h-6 w-6 text-brand-blue ${especialidad.IMG ? 'hidden' : 'flex'}`}
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                    style={especialidad.IMG ? {display: 'none'} : {}}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                    />
                  </svg>
                </div>

                {/* Nombre de la especialidad */}
                <p className="text-gray-800 font-medium">{especialidad.nombre}</p>

                {/* Flecha que aparece al hacer hover */}
                <div className="absolute top-1/2 right-4 transform -translate-y-1/2 bg-blend-color rounded-2xl p-2 hover:bg-blue-50">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-5 w-5 text-gray-500"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                  >
                    <path
                      fillRule="evenodd"
                      d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z"
                      clipRule="evenodd"
                    />
                  </svg>
                </div>
              </a>
            ))
          )}
        </div>

        {/* ---------------- ENLACE A "Ver todas las especialidades" ---------------- */}
        <div className="mt-2 flex items-center justify-between">
          <a
            href="/especialidades"
            className="text-brand-blue text-blue-800 font-medium hover:text-blue-500 text-sm"
          >
            + Ver todas las especialidades
          </a>

          {/* Línea divisoria horizontal */}
          <div className="flex-1 h-px bg-gray-300 mx-4"></div>

          {/* Botones de navegación (flechas) */}
          <div className="flex space-x-2">
            <button
              onClick={scrollLeft}
              className="p-2 bg-white rounded-full shadow hover:bg-gray-100 focus:outline-none"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5 text-gray-600"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M15 19l-7-7 7-7"
                />
              </svg>
            </button>
            <button
              onClick={scrollRight}
              className="p-2 bg-white rounded-full shadow hover:bg-gray-100 focus:outline-none"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5 text-gray-600"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M9 5l7 7-7 7"
                />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BlocksEspecialidades;