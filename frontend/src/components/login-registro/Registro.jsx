import { Login } from "./Login"
import { useRef } from "react"
import "./Registro.css"
import { Input } from "./Input"
import imagen from '../../assets/imgRegistro.jpg';
import { Selector } from "./Selector";

export const Registro = ()=>{
    return(
        <div className="div-general">
            <div className="seccion-imagen">
                <img src={imagen} className="imagen"></img>
            </div>
            <div className="seccion-registro">
                
                    <h1 className="titulo">Registro de nuevo usuario</h1>
                    <h3 className="subtituloo">Ingresa tus datos personales para crear una cuenta</h3>
                    <div className="identificacion">
                        <Selector label={"Documento"} options={[]} />
                        <Input label={"Numero de Documento"}/>
                    </div> 
                    <Input label={"Apellido Paterno"} />
                    <Input label={"Apellido Materno"}/>
                    <Input label={"Nombres"}/>
                    <Input label={"Correo Electrónico"}/>
                    <Input label={"Teléfono"}/>
                    <div className="fecha-genero">
                        <Input label={"Fecha de nacimiento"}/>
                        <Selector label={"Género"} options={["Masculino","Femeninio","No lo se"]}/>
                    </div>
                    <div className="ubicacion">
                        <Selector label={"Provincia"} options={[]}/>
                        <Selector label={"Ciudad"} options={[]}/>
                        <Selector label={"Distrito"} options={[]}/>
                    </div>
                    <Input label={"Ingrese dirección"}/>
                    <div className="estado-civil">
                        <Selector label={"Estado Civil"} options={[]}/>
                    </div>
                   
                    <button className="boton-registrar">Registrarme</button>
              
        
            </div>
        </div>
    )
}