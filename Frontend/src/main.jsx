import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { Home } from './pages/home.jsx';
import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';

const root = createRoot(document.getElementById('root'));


root.render(
  <React.StrictMode>
    <BrowserRouter>
    <Routes>
      <Route path='/' element={<Home/>}/>
    </Routes>
    </BrowserRouter>
  </React.StrictMode>
)
