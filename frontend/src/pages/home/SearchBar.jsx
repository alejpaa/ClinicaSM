import {useState} from 'react';

function SearchBar({placeholder = "Busca la especialidad en la que deseas atenderte", onSearch}) {
  const [query, setQuery] = useState("")

  const handleChange = (e) => {
    setQuery(e.target.value)
    if (typeof onSearch === 'function') {
      onSearch(e.target.value)
    }
  }

  const handleClear = () => {
    setQuery("")
    if (typeof onSearch === 'function') {
      onSearch("")
    }
  }

  return (
    <div className="relative w-full h-14 max-w-2xl mx-auto">
      {/* Contenedor blanco con bordes redondeados y sombra */}
      <div className="flex items-center h-14 bg-white rounded-xl shadow-md px-4 py-2">
        {/* Ícono de lupa a la izquierda */}
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="h-5 w-5 text-gray-400"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M21 21l-6-6m2-7a7 7 0 10-14 0 7 7 0 0014 0z"
          />
        </svg>

        {/* Input de búsqueda */}
        <input
          type="text"
          className="flex-1 ml-2 bg-transparent outline-none text-gray-700 placeholder-gray-400"
          placeholder={placeholder}
          value={query}
          onChange={handleChange}
        />

        {/* Botón para limpiar el texto (solo si hay algo escrito) */}
        {query.length > 0 && (
          <button
            onClick={handleClear}
            className="text-gray-400 hover:text-gray-600 focus:outline-none"
          >
            {/* Ícono de “X” para borrar */}
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        )}
      </div>
    </div>
  )
}

export default SearchBar