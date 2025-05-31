
function Header() {

  return (
    <>
        <nav class="bg-blue-800 py-2 relative">
          <div class="container mx-auto flex justify-between items-center shadow-blue-200">
            <img src="./src/assets/logo_clinica.png" alt="Logo" class="mx-auto m-1 w-14 h-14"/>
            <div class="flex flex-grow items-center justify-between font-semibold text-white">
              <div class=" container flex space-x-4 justify-center items-center">
                <a href="/" class=" hover:text-blue-300 mr-7">INICIO</a>
                <a href="/about" class=" hover:text-blue-300 mr-7">NOSOTROS</a>
                <a href="/contact" class=" hover:text-blue-300 mr-7">ESPECIALIDADES</a>
                <a href="/contact" class=" hover:text-blue-300">CONTÁCTANOS</a>
              </div>
              <div class="flex items-center space-x-4">
                <a href="/login" class="rounded-2xl p-3 outline hover:bg-blue-200 hover:text-blue-900">INGRESAR</a>
                <a href="/register" class="rounded-2xl p-3 hover:bg-blue-200 bg-blue-300 hover:text-blue-900">REGISTRARSE</a>
              </div>
            </div>
          </div>
        </nav>
    </>
  )
}

export default Header