import logo from '@assets/logo_clinica.png'

const Header = () => {
  return (
    <div className="sticky top-0 z-50">
      <header className="bg-blue-800 py-2 relative rounded-3xl shadow-lg shadow-blue-200 m-4">
        <div className="container mx-auto flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          
          <a href="/">
            <img src={logo} alt="Logo" className="w-14 h-14" />
          </a>

          <div className="text-center">
            <h1 className="text-3xl font-bold font-serif italic text-blue-200">
              Clínica San Marcos
            </h1>
          </div>
          <div className="flex flex-col md:flex-row items-center space-y-2 md:space-y-0 md:space-x-4">
            <a href="/login" className="rounded-2xl p-3 outline hover:bg-blue-200 hover:text-blue-900 text-white">
              INGRESAR
            </a>
            <a href="/registro" className="rounded-2xl p-3 hover:bg-blue-200 bg-blue-400 hover:text-blue-900 text-white">
              REGISTRARSE
            </a>
          </div>
        </div>
      </header>
    </div>
  )
}

export default Header