import { FaFacebookF, FaInstagram, FaYoutube, FaLinkedin } from "react-icons/fa"
import logo_nombre from '../../assets/img_logo_sinFondo_comp.png'

const Contactanos = () => {
  return (
    <div className='bg-blue-800 text-blue-200 w-full h-66 max-w-6xl mx-auto mt-12'>
      <div className='grid md:grid-cols-4 gap-8 px-8 py-6'>
        <div className=''>
          <img src={logo_nombre} alt="logo" className='' />
        </div>
        <div>
          <h1 className='text-xl font-semibold'>Sobre San Marcos</h1>
          <ul className="space-y-1 text-sm py-4">
            <li><a>Quiénes somos</a></li>
            <li><a>Nuestro equipo médico</a></li>
            <li><a>Atención al paciente</a></li>
            <li><a>Ubícanos</a></li>
          </ul>
        </div>
        <div>
          <h1 className='text-xl font-semibold'>Legales</h1>
          <ul className="space-y-1 text-sm py-4">
            <li><a>Términos y condiciones</a></li>
            <li><a>Política de privacidad</a></li>
            <li><a>Cookies</a></li>
          </ul>
        </div>
        <div>
          <h1 className='text-xl font-semibold'>Contáctanos</h1>
          <ul className="space-y-2 text-sm py-4">
            <li className="flex items-center gap-2">
              <FaFacebookF /> <a>Facebook</a>
            </li>
            <li className="flex items-center gap-2">
              <FaInstagram /> <a>Instagram</a>
            </li>
            <li className="flex items-center gap-2">
              <FaYoutube /> <a>YouTube</a>
            </li>
            <li className="flex items-center gap-2">
              <FaLinkedin /> <a>LinkedIn</a>
            </li>
          </ul>
        </div>
      </div>
      <div className="mt-4 px-10 text-left text-sm text-gray-500">
        Desarrollado por Grupo 3-BD
      </div>
    </div>
  )
}

export default Contactanos