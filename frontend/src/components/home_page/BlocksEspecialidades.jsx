import { useRef } from "react";

const SPECIALTIES = [
  {
    name: "Cardiología",
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        className="h-6 w-6 text-brand-blue"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={2}
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M3 12.75l6-6 4 4 8-8M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
        />
      </svg>
    ),
  },
  {
    name: "Cirugía plástica y reparadora",
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        className="h-6 w-6 text-brand-blue"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={2}
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M12 2c.512 0 1.024.195 1.414.586L20.5 9.672a2 2 0 010 2.828l-8.707 8.707a2 2 0 01-2.828 0L3.293 12.5a2 2 0 010-2.828l7.086-7.086A1.998 1.998 0 0112 2z"
        />
      </svg>
    ),
  },
  {
    name: "Endocrinología",
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        className="h-6 w-6 text-brand-blue"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={2}
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M12 8c-1.657 0-3 .895-3 2v4h6v-4c0-1.105-1.343-2-3-2zM7 16h10m-5-8V4m0 4c2.485 0 4 1.567 4 3.5V18a2 2 0 01-2 2H9a2 2 0 01-2-2v-2.5C7 9.567 8.515 8 11 8z"
        />
      </svg>
    ),
  },
  {
    name: "Geriatría",
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        className="h-6 w-6 text-brand-blue"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={2}
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M16 7a4 4 0 10-8 0v5h8V7zM8 12v1m8-1v1m-8 2h8m-8 2h8m-8 2h8"
        />
      </svg>
    ),
  },
  {
    name: "Cirugía general",
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        className="h-6 w-6 text-brand-blue"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={2}
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M9 12h6m-3-3v6m6 2a2 2 0 002-2v-1a2 2 0 00-2-2h-2v-2a8 8 0 10-16 0v2H3a2 2 0 00-2 2v1a2 2 0 002 2h2v3m4-3v3m4-3v3"
        />
      </svg>
    ),
  },
  {
    name: "Dermatología",
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        className="h-6 w-6 text-brand-blue"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={2}
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M12 3C7.038 3 3 7.038 3 12s4.038 9 9 9 9-4.038 9-9S16.962 3 12 3zm0 2a7 7 0 017 7h-7V5zm0 7h7a7 7 0 01-7 7v-7z"
        />
      </svg>
    ),
  },
  {
    name: "Gastroenterología",
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        className="h-6 w-6 text-brand-blue"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={2}
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M4 19a8 8 0 1116 0H4zM12 11a4 4 0 100-8 4 4 0 000 8z"
        />
      </svg>
    ),
  },
  {
    name: "Ginecología y obstetricia",
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        className="h-6 w-6 text-brand-blue"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={2}
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M12 12c2.21 0 4-1.79 4-4S14.21 4 12 4 8 5.79 8 8s1.79 4 4 4zm0 2c-3.31 0-6 2.69-6 6v1h12v-1c0-3.31-2.69-6-6-6z"
        />
      </svg>
    ),
  },
  {
    name: "Neurología",
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        className="h-6 w-6 text-brand-blue"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={2}
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M12 2a2 2 0 012 2v2a2 2 0 11-4 0V4a2 2 0 012-2zm-6 8a2 2 0 012-2h2a2 2 0 110 4H8a2 2 0 01-2-2zm12 0a2 2 0 012-2h2a2 2 0 110 4h-2a2 2 0 01-2-2zM6 16a2 2 0 00-2 2v2a2 2 0 104 0v-2a2 2 0 00-2-2zm12 0a2 2 0 00-2 2v2a2 2 0 104 0v-2a2 2 0 00-2-2zm-9.293 2.707a1 1 0 010-1.414l1.414-1.414a1 1 0 011.414 1.414L10.121 18.707a1 1 0 01-1.414 0zm8.586-1.414a1 1 0 011.414 0l1.414 1.414a1 1 0 01-1.414 1.414L15.879 18.707a1 1 0 010-1.414z"
        />
      </svg>
    ),
  },
  {
    name: "Oncología",
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        className="h-6 w-6 text-brand-blue"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={2}
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M12 4c-4.411 0-8 3.589-8 8s3.589 8 8 8a8 8 0 000-16zm0 0v8m0-8h4m-4 0H8"
        />
      </svg>
    ),
  },
  {
    name: "Otorrinolaringología",
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        className="h-6 w-6 text-brand-blue"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={2}
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M15 12h.01M12 15h.01M9 12h.01M12 9h.01M12 4v1M12 19v1M4 12H5M19 12h1"
        />
      </svg>
    ),
  },
  {
    name: "Traumatología",
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        className="h-6 w-6 text-brand-blue"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={2}
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M9 12l2 2 4-4m-8 4a8 8 0 1116 0 8 8 0 01-16 0z"
        />
      </svg>
    ),
  },
  {
    name: "Pediatría",
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        className="h-6 w-6 text-brand-blue"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={2}
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M12 14a3 3 0 100-6 3 3 0 000 6zm-6 8v-2a4 4 0 014-4h0a4 4 0 014 4v2m4-2v-2a4 4 0 014-4h0a4 4 0 014 4v2"
        />
      </svg>
    ),
  },
  {
    name: "Psiquiatría",
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        className="h-6 w-6 text-brand-blue"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={2}
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M12 3v3m0 12v3m9-9h-3m-12 0H3m9-9c4.418 0 8 3.582 8 8a8 8 0 11-16 0c0-4.418 3.582-8 8-8z"
        />
      </svg>
    ),
  },
  {
    name: "Oftalmología",
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        className="h-6 w-6 text-brand-blue"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={2}
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M12 12c-5 0-9 4-9 4s4 4 9 4 9-4 9-4-4-4-9-4z"
        />
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M12 8a4 4 0 100 8 4 4 0 000-8z"
        />
      </svg>
    ),
  },
  {
    name: "Urología",
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        className="h-6 w-6 text-brand-blue"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={2}
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M12 4v16m8-8H4"
        />
      </svg>
    ),
  },
];

const BlocksEspecialidades = () => {
  const scrollRef = useRef(null);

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
        {/* Grid con 2 filas y “columnas automáticas” */}
        <div
          ref={scrollRef}
          className="grid grid-flow-col grid-rows-2 auto-cols-[minmax(240px,1fr)] gap-6 overflow-x-auto pb-4 scrollbar-none"
        >
          {SPECIALTIES.map((item, idx) => (
            <div
              key={idx}
              className="relative bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow duration-300 group"
            >
              {/* Fondo circular + icono */}
              <div className="w-12 h-12 bg-blue-50 rounded-full flex items-center justify-center mb-4">
                {item.icon}
              </div>

              {/* Nombre de la especialidad */}
              <p className="text-gray-800 font-medium">{item.name}</p>

              {/* Flecha que aparece al hacer hover */}
              <div className="absolute top-1/2 right-4 transform -translate-y-1/2 bg-blend-color rounded-2xl p-2 hover:bg-blue-50">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-5 w-5  text-gray-500"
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
            </div>
          ))}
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
  )
}

export default BlocksEspecialidades