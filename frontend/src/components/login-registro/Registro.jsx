
//import { Login } from "./Login"
//import { useRef } from "react"
import "./Registro.css"
import { Input } from "./Input"
import imagen from '@assets/imgRegistro.jpg';
import { Selector } from "./Selector";
import { useState } from "react";
import { useRef } from "react";
import { useEffect } from "react";
import { toast } from 'react-toastify';




const Registro = ()=>{

    const [gruposSanguineos, setGruposSanguineos] = useState([]);

    useEffect(() => {const fetchGrupoSanguineo = async () => {
        const response = await fetch("http://localhost:4000/grupoSanguineo",
            {method : "GET",
            headers : {
                "Content-Type": "application/json",
            },
          }
        );
        const data = await response.json();
        setGruposSanguineos(data);
        console.log(data);
    }
        fetchGrupoSanguineo()
    }, []);

    const numero_documentoRef = useRef();
    const apellido_paternoRef = useRef();
    const apellido_maternoRef = useRef();   
    const nombresRef = useRef();
    const correoRef = useRef();
    const contraseñaRef = useRef();
    const telefonoRef = useRef();
    const fechaRef = useRef();
    const sexoRef = useRef();
    const direccionRef = useRef();
    const grupo_sanguineoRef = useRef();

    const handleSubmit = async() =>{ /*se movera a otro archivo, quiza*/ 
        const tipos_sangre = {
            "A+": 1,
            "A-": 2,
            "B+": 3,
            "B-": 4,
            "AB+": 5,
            "AB-": 6,
            "O+": 7,
            "O-": 8,
            "No conocido" : 9
        }

         const data = {
            dni: numero_documentoRef.current.value,
            apellido_paterno: apellido_paternoRef.current.value,
            apellido_materno: apellido_maternoRef.current.value,
            nombre: nombresRef.current.value,
            correo: correoRef.current.value,
            contraseña: contraseñaRef.current.value,
            telefono: telefonoRef.current.value,
            fecha_nacimiento: fechaRef.current.value,
            sexo: sexoRef.current.value,
            direccion: direccionRef.current.value,
            id_grupo_sanguineo: grupo_sanguineoRef.current.value? tipos_sangre[grupo_sanguineoRef.current.value] : null
        };
        const campos = [
        numero_documentoRef,
        apellido_paternoRef,
        apellido_maternoRef,
        nombresRef,
        correoRef,
        contraseñaRef,
        telefonoRef,
        fechaRef,
        sexoRef,
        direccionRef
    ];

    const algunCampoVacio = campos.some(ref => !ref.current.value.trim());
    if (algunCampoVacio) {
        toast.error("Por favor completa todos los campos requeridos.");
        return;
    }

        try{
            console.log("Datos que envío:", data);
            const response = await fetch("http://localhost:4000/paciente/registrar", { /** cambiar el puerto x el del .env */
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(data)
            });
            const result = await response.json();
            if(response.status === 201){
                toast.success("Paciente registrado exitosamente!");
            }
            console.log("Respuesta del servidor:", result);
        }catch(error){
            console.error("Error al registrar el usuario:", error);
            alert("Error al registrar paciente."+ error);
        }
    }

    return(
        <div className="div-generall">
            <div className="seccion-imagen">
                <img src={imagen} className="imagen"></img>
            </div>
            <div className="seccion-registro">
                
                    <h1 className="titulo">Registro de nuevo usuario</h1>
                    <h3 className="subtituloo">Ingresa tus datos personales para crear una cuenta</h3>
                    <div className="identificacion">
                        <Selector label={"Documento"} options={['DNI']} name = "tipo_documento"  />
                        <Input label={"Numero de Documento"} name = "num_documento" refInput={numero_documentoRef}/>
                    </div> 
                    <Input label={"Apellido Paterno"} name = "apellido_paterno" refInput={apellido_paternoRef}/>
                    <Input label={"Apellido Materno"} name = "apellido_materno" refInput={apellido_maternoRef}/>
                    <Input label={"Nombres"} name = "nombres" refInput={nombresRef}/>
                    <Input label={"Correo Electrónico"} name = "correo" refInput={correoRef}/>
                    <Input label={"Contraseña"}  type = "password" name = "contraseña" refInput={contraseñaRef}/>
                    <Input label={"Teléfono"} name = "telefono" refInput={telefonoRef}/>
                    <div className="fecha-genero" >
                        <Input label={"Fecha de nacimiento"} type="date" name="fecha" refInput={fechaRef}/>
                        <Selector label={"Sexo"} options={["Masculino","Femenino"]} name = "sexo" selectRef={sexoRef}/>
                    </div>
                    {/*<div className="ubicacion">
                        <Selector label={"Provincia"} options={[]}/>
                        <Selector label={"Ciudad"} options={[]}/>
                        <Selector label={"Distrito"} options={[]}/>
                    </div>*/ }
                    <Input label={"Ingrese dirección"} name = "direccion" refInput={direccionRef}/>
                    <Selector label={"Grupo sanguíneo"} options={gruposSanguineos.map(grupo => grupo.nombre)} name = "grupo_sanguineo" selectRef={grupo_sanguineoRef}/>
                    {/*<div className="estado-civil">
                        <Selector label={"Estado Civil"} options={[]}/>
                    </div>*/}
                  
                    <button onClick={handleSubmit} className="boton-registrar">Registrarme</button>
              
            </div>
        </div>
    )
}

export default Registro