import { useState } from 'react';
import React from 'react';
import Home from './pages/Home';
import { Routes, Route } from 'react-router-dom';
import Favorites from './pages/Favorites';
import { MovieProvider } from './Contexts/MovieContext';
import NavBar from './components/NavBar';
import "./css/App.css";

function App() {
  return (
  <MovieProvider>
   <NavBar />
   <main className="main-content">
    <Routes>
      <Route path="/" element={ <Home /> } />
       <Route path="/favorites" element={ <Favorites /> } />
    </Routes>
   
   </main>
   </MovieProvider>
  )
}


export default App
