import { useNavigate } from "react-router-dom";
import { useEffect, useState } from 'react'

function CountryAPI() {

    const [pais, setPais] = useState("");
    const navigate = useNavigate()

    const handleSubmit = (e) => {
    e.preventDefault(); // evita recargar la página
    navigate(`/country/${pais}`);
    };

    return (<>  
            <div>Country API Component</div>
            <div>   
                <form style={{ display: "flex", flexDirection: "column", gap: "10px" }} onSubmit={handleSubmit}>
                    <label>Escribe el Nombre del Pais</label>
                    <input type="text" onChange={(e) => setPais(e.target.value)} ></input>
                    <button type="submit">Busqueda</button>
                </form>
            </div>
                <div style={{ marginTop: '20px' }}>
            <button onClick={() => navigate('/inicio')}>
                Volver al inicio
            </button>
            </div>
        </>
    );
}

export default CountryAPI;