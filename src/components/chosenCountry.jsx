import React from 'react';
import { data, useParams } from 'react-router-dom';
import { useEffect, useState } from 'react'
import { useNavigate } from "react-router-dom";

function Select() {

    const { id } = useParams();
    const [countryData, setCountryData] = useState([]);
    const [error, setError] = useState(false);
    const navigate = useNavigate();

    useEffect(() => {
        fetch(`https://restcountries.com/v3.1/name/${id}`)
        .then(res => res.json())
        .then(data => {
                if (data.status === 404 || data.message) {
                    setError(true);
                } else {
                    setCountryData(data);
                }
            })
            .catch(err => {
                setError(true);
            });
    }, [id]);
    
    if (error) {
        return <h2>Error al cargar los datos del país.</h2>;
    }

    if (!countryData[0]) {
        return <h2>Cargando país...</h2>;
    }


    return (<>
        <div>
            <h1>{countryData[0].name.common}</h1>
            <img src={countryData[0].flags.png} alt={`Bandera de ${countryData[0].name.common}`} style={{ maxWidth: "300px", borderRadius: "8px"}}/>
            <div>Capital: {countryData[0].capital ? countryData[0].capital[0] : 'N/A'}</div>
            <div>Región: {countryData[0].region}</div>
            <div>Población: {countryData[0].population.toLocaleString()}</div>
            <div>Region: {countryData[0].region} y SubRegion: {!countryData[0].subregion ? countryData[0].subregion : "N/A" }</div>
            <div>{countryData[0].flags.alt}</div>
            <div>
                <button onClick={() => navigate('/country')}>Volver a la búsqueda</button>
            </div>
        </div>
    </>)
    
}

export default Select;