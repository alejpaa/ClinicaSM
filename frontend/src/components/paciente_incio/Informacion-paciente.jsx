import { Input } from "../login-registro/Input"
import { Selector } from "../login-registro/Selector"
import "./Informacion-paciente.css"
import { FaEdit } from 'react-icons/fa';
import { FaSave } from 'react-icons/fa';

export const Informacion_paciente = () =>{
    return(
        <div className="contenedor">
            <section className="Identificacion">
                <div className="contenedor-subtitulo-edicion">
                    <h2 className="titulo-sec">Detalles del paciente e identificacion</h2>
                    <button className="boton-actualizar">
                        <FaEdit size={20} />
                    </button>
                </div>
                <div className="contenedor-inputs">
                    <Input label={"Apellido Paterno"}/>
                    <Input label={"Apellido Materno"}/>
                </div>
                <div className="contenedor-inputs">
                    <Input label={"Nombres"}/>
                    <Input label={"Correo Electrónico"}/>
                </div>
                <div className="contenedor-inputs">
                    <Input label={"Teléfono"}/>
                    <Input label={"DNI/Identificación"}/>
                </div>
                    <Input label={"Dirección"}/>
            </section>
            <section className="informacion-de-salud">
                <div className="contenedor-subtitulo-edicion">
                    <h2 className="titulo-sec">informacion de salud e identidad</h2>
                    <button className="boton-actualizar">
                        <FaEdit size={20} />
                    </button>
                </div>
                <div className="contenedor-inputs">
                    <Input type={"date"} label={"Fecha de Nacimiento"}/>
                    <Selector label={"Sexo"}/>
                </div>
                
                <Selector label={"Grupo Sanguíneo"}/>
                
            </section>
            <section className="gestion-contraseña">
                <div className="contenedor-inputs">
                    <h2 className="titulo-sec">Gestión de contraseña</h2>
                    <button className="boton-actualizar">
                        <FaEdit size={20} />
                    </button>
                </div>
                <div className="contenedor-inputs" >
                    <Input label={"Contraseña Actual"} type={"password"}/>
                    <Input label={"Nueva Contraseña"} type={"password"}/>
                </div>
                <Input label={"Confirmar nueva contraseña"} type={"password"}/>
            </section>
            <div className="contenedor-guadar-cambios">
                <button className="guardar-cambios">
                <FaSave style={{ marginRight: '8px' }} />
                Guardar todos los cambios
            </button>
            </div>
            
        </div>
    )
}