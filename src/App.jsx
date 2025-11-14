import { useState } from 'react'
import { Outlet, useNavigate } from 'react-router-dom';

function App() {

  const img = 
  [ {
      link: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQcA-tkhRxx9tBplTk_O3h-vRAbg70Lb0qHlw&s"},
    {
      link: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT4GrI7kVfq7hVvAJlW2czaRzXX-G2Q0HcqaA&s"},
    {
      link:"https://s3.getstickerpack.com/storage/uploads/sticker-pack/gato/sticker_8.png?23f7c0c93eb2daaed2413cc4a458d7ca&d=200x200"},
    {
      link:"https://i.pinimg.com/236x/d1/89/f0/d189f0c43e8d75b471ccef897db5b1fd.jpg"
    }
  ]

  const navigate = useNavigate();
  let numero = Math.floor(Math.random() * 4);
  console.log(img[numero].link);
  
  return (
    <> 
      <div>
        <img src={img[numero].link}/>
        <h1>Elige la API que quieras probar</h1>
      </div>
      <div>
        <button onClick={() => navigate('/dog')}>Dog API</button>
        <button onClick={() => navigate('/country')}>Country API</button>
        <button onClick={() => navigate('/facts')}>Facts API</button>
      </div>
    </>
  )
}

export default App
