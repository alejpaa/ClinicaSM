import './Login.css'
import imagen from '../../assets/intro-stella.png';
import { FaFacebookF } from 'react-icons/fa';
import { FcGoogle } from 'react-icons/fc'
import { Input } from './Input';
import { useRef } from 'react';
import { useNavigate } from 'react-router-dom';



const Login =() =>{

    const navigate = useNavigate();
    const emailRef = useRef();
    const contraseñaRef = useRef();

    {/*const  handleLogin = () =>{
        console.log("email: "+emailRef.current.value) //.value porque el Ref hace refeernica a un input
        console.log("email: "+contraseñaRef.current.value)
    }*/}
    
    const handleLogin = async () => {
        const email = emailRef.current.value;
        const password = contraseñaRef.current.value;

        if(email.trim() ==="" || password.trim() === "") {
            alert("Por favor, completa todos los campos.");
            return;
        }
        try{
            const response =  await fetch("http://localhost:4000/paciente/login",{
            method : "POST",
            headers : {
                "Content-Type": "application/json",
            },
            body : JSON.stringify({
                correo : email,
                password : password
            })
            } )
            const data = await response.json();

            if(response.ok) {
                alert("Inicio de sesión exitoso.");
                console.log(data); 

                // Guardamos al paciente en localStorage
                localStorage.setItem("id_paciente",  data.paciente.numero_historia_clinica.toString());
                navigate(`/inicio_paciente/${data.paciente.numero_historia_clinica}`);
            } else {
                alert("Error en el login: " + data.error);
            }
        }catch(error) {
            console.error("Error al iniciar sesión:", error);
        } 
    }
    return(
        <div className = "dividir"> 
            <section className = "section">
                <img src={imagen}  className='imagen'></img>
            </section>
            <section className = "section">
                <header className='header'>
                    <h1> Inicia Sesión</h1>
                </header>
                <p className='subtitulo'>Ingresa tus datos</p>

                <div className='div-input'>
                    <Input type={"email"} label={"Correo electronico"}  name={"email"} ref={emailRef} />
                    <Input type={"password"} label={"Constraseña"}   name={"password"} ref={contraseñaRef} />
                </div>
                
                <div className="recuperar">
                <a className="olvidar_contraseña">Olvidé mi contraseña</a>
                </div>
                <br/>
                <button onClick={handleLogin} id="ingresaUsuario" className='ingresar'>
                    Ingresar
                </button>
                <hr className='linea'/> 
                <div className='footer'> 
            
                    <button id="ingreso_fb" className='formasLogear'>
                        <FcGoogle size={24} />
                        Ingresar con Google
                    </button>
                    <button id="ingreso_google" className='formasLogear'>
                        <FaFacebookF font-size={20} color="#1877F2" />
                        Ingresar con Facebook
                    </button>
                    
                </div>
                <hr className='linea'/>
                <div className='sin-cuenta'>
                    <p className='parrafo'>¿No tienes una cuenta?</p>
                    <a className='registro-inferior'>Regístrate aquí</a>
                </div> 
            </section>
        </div>
    )
}

export default Login