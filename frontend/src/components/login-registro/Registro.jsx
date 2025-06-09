//import { Login } from "./Login"
//import { useRef } from "react"
import "./Registro.css"
import { Input } from "./Input"
import imagen from '../../assets/imgRegistro.jpg';
import { Selector } from "./Selector";

const Registro = ()=>{
    return(
        <div className="div-general">
            <div className="seccion-imagen">
                <img src={imagen} className="imagen"></img>
            </div>
            <div className="seccion-registro">
                
                    <h1 className="titulo">Registro de nuevo usuario</h1>
                    <h3 className="subtituloo">Ingresa tus datos personales para crear una cuenta</h3>
                    <div className="identificacion">
                        <Selector label={"Documento"} options={['DNI']} name = "tipo_documento" />
                        <Input label={"Numero de Documento"} name = "num_documento"/>
                    </div> 
                    <Input label={"Apellido Paterno"} name = "apellido_paterno"/>
                    <Input label={"Apellido Materno"} name = "apellido_materno"/>
                    <Input label={"Nombres"} name = "nombres"/>
                    <Input label={"Correo Electrónico"} name = "correo"/>
                    <Input label={"Contraseña"}  type = "password" name = "contraseña"/>
                    <Input label={"Teléfono"} name = "telefono"/>
                    <div className="fecha-genero">
                        <Input label={"Fecha de nacimiento"} type="date" name="fecha"/>
                        <Selector label={"Sexo"} options={["Masculino","Femeninio"]} name = "sexo"/>
                    </div>
                    {/*<div className="ubicacion">
                        <Selector label={"Provincia"} options={[]}/>
                        <Selector label={"Ciudad"} options={[]}/>
                        <Selector label={"Distrito"} options={[]}/>
                    </div>*/ }
                    <Input label={"Ingrese dirección"} name = "direccion"/>
                    <Selector label={"Grupo sanguíneo"} options={[]} name = "grupo_sanguineo"/>
                    {/*<div className="estado-civil">
                        <Selector label={"Estado Civil"} options={[]}/>
                    </div>*/}
                  
                    <button className="boton-registrar">Registrarme</button>
              
            </div>
        </div>
    )
}

export default Registro