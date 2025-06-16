import "./Selector.css"
import "./Login.css"

const Selector = ({label,name,selectRef,options=[] ,disabled = false })=>{
    return(
        <>
            <div className="selector-container">

                <select className="selector" ref={selectRef} name={name} defaultValue={selectRef?.current?.value} disabled={disabled}>
                  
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