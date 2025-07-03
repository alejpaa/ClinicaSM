import './Login.css';
import imagen from '../../assets/intro-stella.png';
import { FaFacebookF } from 'react-icons/fa';
import { FcGoogle } from 'react-icons/fc';
import { Input } from './Input';
import { useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';


const Login = () => {
    const navigate = useNavigate();
    const emailRef = useRef();
    const contraseñaRef = useRef();
    const [esMedico, setEsMedico] = useState(false);

    const handleLogin = async () => {
        const email = emailRef.current.value;
        const password = contraseñaRef.current.value;

        if (email.trim() === "" || password.trim() === "") {
            alert("Por favor, completa todos los campos.");
            return;
        }

        try {
            const endpoint = esMedico
                ? "http://localhost:4000/medico/login"
                : "http://localhost:4000/paciente/login";

            const response = await fetch(endpoint, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    correo: email,
                    password: password,
                }),
                credentials: 'include'
            });

            const data = await response.json();

            if (response.ok) {
                toast.success("Inicio de sesión exitoso.");
                console.log(data);

                if (esMedico) {
                    localStorage.setItem("id_medico", data.medico.id_medico.toString());
                    navigate(`/inicio_medico/${data.medico.id_medico}`);
                } else {
                    localStorage.setItem("id_paciente", data.paciente.numero_historia_clinica.toString());
                    navigate(`/inicio_paciente/${data.paciente.numero_historia_clinica}`);
                }
            } else {
                toast.error("Error en el login: " + data.error);
            }
        } catch (error) {
            console.error("Error al iniciar sesión:", error);
        }
    };

    return (
        <div className="dividir">
            <section className="section">
                <img src={imagen} className='imagen' alt="Intro Stella" />
            </section>

            <section className="section">
                {/* Botón fijo para cambiar entre modo médico/paciente */}
                <button onClick={() => setEsMedico(prev => !prev)} className='modo-rol'>
                    {esMedico ? "¿Eres paciente?" : "¿Eres médico?"}
                </button>

                <header className='header'>
                    <h1>Inicia Sesión</h1>
                </header>
                <p className='subtitulo'>Ingresa tus datos como {esMedico ? "médico" : "paciente"}</p>

                <div className='div-input'>
                    <Input type={"email"} label={"Correo electrónico"} name={"email"} refInput={emailRef} />
                    <Input type={"password"} label={"Contraseña"} name={"password"} refInput={contraseñaRef} />
                </div>

                <div className="recuperar">
                    <a className="olvidar_contraseña">Olvidé mi contraseña</a>
                </div>
                <br />
                <button onClick={handleLogin} id="ingresaUsuario" className='ingresar'>
                    Ingresar
                </button>

                <hr className='linea' />
                <div className='footer'>
                    <button id="ingreso_google" className='formasLogear'>
                        <FcGoogle size={24} />
                        Ingresar con Google
                    </button>
                    <button id="ingreso_fb" className='formasLogear'>
                        <FaFacebookF size={20} color="#1877F2" />
                        Ingresar con Facebook
                    </button>
                </div>

                <hr className='linea' />
                {!esMedico && (
                    <div className='sin-cuenta'>
                        <p className='parrafo'>¿No tienes una cuenta?</p>
                        <a className='registro-inferior' onClick={() => navigate(`/registro`)}>Regístrate aquí</a>
                    </div>
                )}
            </section>
        </div>
    );
};

export default Login;
