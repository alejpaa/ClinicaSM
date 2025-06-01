import './Login.css'
import imagen from '../assets/intro-stella.png';
import { FaFacebookF } from 'react-icons/fa';
import { FcGoogle } from 'react-icons/fc'


export const Login =() =>{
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
                    <div className="input-container">
                        
                        <input type="email" required className="input" placeholder=" "  />
                        <label className="floating-label">Correo Electrónico</label>
                        
                    </div>
                    <div className="input-container">
                        
                        <input type="password" required className="input" placeholder=" "  />
                        <label className="floating-label">Contraseña</label>
                        
                    </div>
                </div>
                
                <div className="recuperar">
                <a className="olvidar_contraseña">Olvidé mi contraseña</a>
                </div>
                <br/>
                <button id="ingresaUsuario" className='ingresar'>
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
                    <a className='registro'>Regístrate aquí</a>
                </div> 
            </section>
        </div>
    )
}