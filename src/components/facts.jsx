import { useNavigate } from "react-router-dom";
import { useEffect, useState } from 'react'

function Facts() {
    const navigate = useNavigate();
    const [factsday, setFactsday] = useState("");
    const [facts, setFacts] = useState("");

    useEffect(() => {
        fetch(`https://uselessfacts.jsph.pl/api/v2/facts/random`)
        .then(res => res.json())
        .then(data => setFacts(data.text))
    }, [])

    useEffect(() => {
        fetch(`https://uselessfacts.jsph.pl/api/v2/facts/today`)
        .then(res => res.json())
        .then(data => setFactsday(data.text))
    }, [])

    return (<>
        <div style={{marginTop: "10px", marginInline: "10px"}}>
            <div><strong>Facts Component</strong></div>
            <div>El dato del Dia es: {factsday}</div>
            <div>Un dato random es: {facts}</div>
            <div>
                <button onClick={() => navigate('/inicio')}>Volver al inicio</button>
            </div>
        </div>
    </>
    )
}

export default Facts