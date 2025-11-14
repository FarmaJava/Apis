import { useNavigate } from "react-router-dom";
import { useEffect, useState } from 'react'

function DogAPI() {
    const navigate = useNavigate();
    const [img, setImg] = useState('');

    const Generateimg = () => {
        fetch(`https://dog.ceo/api/breeds/image/random `)
        .then(res => res.json())
        .then(data => setImg(data.message));
    }

    useEffect(() => {
        Generateimg();
    }, []);

    return (<>  
            <div><strong>Dog API Component</strong></div>
            <div>
                <img src={img} style={{ maxWidth: "500px", maxHeight: "300px", borderRadius: "8px"}} />
            </div>
            <div style={{ marginTop: '20px' }}>
                <button onClick={() => Generateimg()}>Generar Imagen</button>
                <button onClick={() => navigate('/inicio')}>Volver al inicio</button>
            </div>
        </>
    )
}

export default DogAPI