import './Login.css'
import imagen from '../../assets/intro-stella.png';
import { Input } from './Input';
import { useRef } from 'react';
import { useNavigate } from 'react-router-dom';

const LoginMedico = () => {

    const navigate = useNavigate();
    const emailRef = useRef();
    const contraseñaRef = useRef();

    const handleLogin = async () => {
        const email = emailRef.current.value;
        const password = contraseñaRef.current.value;

        if (email.trim() === "" || password.trim() === "") {
            alert("Por favor, completa todos los campos.");
            return;
        }

        try {
            const response = await fetch("http://localhost:4000/medico/login", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    correo: email,
                    password: password
                })
            });

            const data = await response.json();

            if (response.ok) {
                alert("Inicio de sesión exitoso.");
                console.log(data);

                // Guardamos el ID del médico en localStorage
                localStorage.setItem("id_medico", data.medico.id_medico.toString());
                navigate(`/medico/${data.medico.id_medico}`);
            } else {
                alert("Error en el login: " + data.error);
            }
        } catch (error) {
            console.error("Error al iniciar sesión:", error);
        }
    };

    return (
        <div className="dividir">
            <section className="section">
                <img src={imagen} className='imagen' alt="Imagen médica" />
            </section>
            <section className="section">
                <header className='header'>
                    <h1>Acceso para Médicos</h1>
                </header>
                <p className='subtitulo'>Por favor, ingrese sus credenciales</p>

                <div className='div-input'>
                    <Input type={"email"} label={"Correo electrónico"} name={"email"} ref={emailRef} />
                    <Input type={"password"} label={"Contraseña"} name={"password"} ref={contraseñaRef} />
                </div>

                <div className="recuperar">
                    <a className="olvidar_contraseña">¿Olvidaste tu contraseña?</a>
                </div>
                <br />
                <button onClick={handleLogin} id="ingresaUsuario" className='ingresar'>
                    Ingresar
                </button>

                <hr className='linea' />
                <div className='sin-cuenta'>
                    <p className='parrafo'>¿Eres nuevo en la plataforma?</p>
                    <a className='registro-inferior'>Solicita acceso al administrador</a>
                </div>
            </section>
        </div>
    );
};

export default LoginMedico;
