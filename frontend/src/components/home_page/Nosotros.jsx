import enfermera from "../../assets/img_enfermera.png"
import doctor from "../../assets/img_doctor_home.png"
import ambiente from "../../assets/icons/ambiente_home.svg"
import maletin from "../../assets/icons/medico_home.svg"
import especialidades from "../../assets/icons/heart_home.svg"
import Header from "./Header"
import Contactanos from "./Contactanos"

const Nosotros = () =>{
  return (
    <div>
      <Header/>
      <section className="bg-white py-12 px-6 md:px-20 text-gray-800">
        <div className="max-w-6xl mx-auto space-y-12">
          <div className="text-center bg-blue-200 rounded-b-2xl shadow-lg p-8 mb-12">
            <h1 className="text-4xl font-bold text-blue-700 mb-2">Nosotros</h1>
            <h3 className="text-lg text-gray-600">
              En Clínica San Marcos estamos comprometidos con el bienestar de nuestros pacientes y sus familias.
              Ofrecemos una atención médica integral, combinando tecnología de vanguardia con un equipo humano profesional y cercano.
            </h3>
          </div>

          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <h2 className="text-3xl font-semibold text-blue-600 mb-2">Excelencia médica con calidez humana</h2>
              <h3 className="text-xl text-gray-700">
                Nuestra misión es llevar tranquilidad a cada paso del tratamiento. Contamos con instalaciones equipadas
                y protocolos de calidad, siempre respaldados por valores éticos y un equipo médico altamente capacitado.
              </h3>
            </div>

            <div>
              <img src={doctor} alt="Doctor" className="w-full h-60 object-cover rounded-lg shadow-md mb-4" />
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <img src={enfermera} alt="Enfermera" className="w-full h-60 object-cover rounded-lg shadow-md mb-4" />
            </div>

            <div>
              <h2 className="text-3xl font-semibold text-blue-600 mb-2">Nuestro equipo</h2>
              <h3 className="text-xl text-gray-700">
                Médicos, enfermeros y técnicos en salud que comparten el compromiso de tu cuidado. Fomentamos la capacitación constante
                y el trabajo colaborativo para garantizar una atención humana y profesional en todo momento.
              </h3>
            </div>
          </div>

          <div>
            <h3 className="text-2xl font-bold text-blue-600 text-center mb-6 ">¿Por qué elegirnos?</h3>
              <div className="grid md:grid-cols-3 gap-10">
                <div className="text-center p-4 rounded-3xl shadow-xl hover:bg-neutral-100">
                  <img src={maletin} alt="Maletín médico" className="w-12 h-12 mx-auto mb-4" />
                  <h3 className="font-bold">Experiencia comprobada</h3>
                  <h3 className="">Cientos de pacientes confían en nosotros cada año</h3>
                </div>
                <div className="text-center p-4 rounded-3xl shadow-xl hover:bg-neutral-100">
                  <img src={ambiente} alt="Maletín médico" className="w-12 h-12 mx-auto mb-4" />
                  <h3 className="font-bold">Ambiente seguro y moderno</h3>
                  <h3 className="">Consultorios ordenados y equipados para brindarte confianza y tranquilidad</h3>
                </div>
                <div className="text-center p-4 rounded-3xl shadow-xl hover:bg-neutral-100">
                  <img src={especialidades} alt="Maletín médico" className="w-12 h-12 mx-auto mb-4" />
                  <h3 className="font-bold">Variedad de especialidades</h3>
                  <h3 className="">+30 especialidades para cuidar de ti y tus seres queridos</h3>
                </div>
              </div>
          </div>

          <div className="text-center mt-12">
            <h2 className="text-2xl font-semibold italic text-blue-600">
              Clínica San Marcos, tu lugar de confianza para cuidar tu salud y la de los tuyos
            </h2>
            <h2 className="text-2xl italic text-gray-600">
              Porque la mejor medicina combina técnica, calidez y compromiso.
            </h2>
          </div>
        </div>
      </section>
      <Contactanos/>
    </div>
  )
}

export default Nosotros