import "./Login.css"
const Input = ({type,label,name,refInput,disabled = false})=>{

  
    return(
        <>
            <div className="input-container">
                        
                <input type={type} required className="input" placeholder=""  name={name} ref ={refInput}
                 defaultValue={refInput?.current?.value } disabled={disabled} />
                
                <label className="floating-label">{label}</label>
                        
            </div>
        </>
    )
}

export { Input }