import "./Login.css"
const Input = ({type,label,name,ref})=>{

  
    return(
        <>
            <div className="input-container">
                        
                <input type={type} required className="input" placeholder=""  name={name} ref ={ref}/>
                
                <label className="floating-label">{label}</label>
                        
            </div>
        </>
    )
}

export { Input }