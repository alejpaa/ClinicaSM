import "./Selector.css"
import "./Login.css"

const Selector = ({label,name,selectRef,options=[]})=>{
    return(
        <>
            <div className="selector-container">

                <select className="selector" ref={selectRef} name={name}>
                  
                    <option value="" disabled selected hidden></option>
                        {options.map((opcion, index=opcion) => (
                        <option key={index} value={opcion}>
                            {opcion}
                    </option>
                  ))}
                </select>
                <label className="floating-label">{label}</label>
            </div>
        
        </>

    )
}

export { Selector }