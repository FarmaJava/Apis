import { createRoot } from 'react-dom/client';
import { BrowserRouter, Route, Routes, Navigate } from "react-router-dom";
import './index.css';
import React from 'react';

import App from './App.jsx';
import DogAPI from './components/dogAPI.jsx';
import CountryAPI from './components/countryAPI.jsx';
import Root from './components/root.jsx'
import Facts from './components/facts.jsx';
import Select from './components/chosenCountry.jsx';

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Root />}>
          <Route index element={<Navigate to="/inicio" replace />} />
          <Route path='inicio' element={<App/>} />
          <Route path="dog" element={<DogAPI />} />
          <Route path="country" element={<CountryAPI />}/>
          <Route path='country/:id' element={<Select />} />
          <Route path='facts' element={<Facts/>} />
        </Route>
      </Routes>
    </BrowserRouter>
  </React.StrictMode>
)
