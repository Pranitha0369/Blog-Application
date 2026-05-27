import React from 'react';
import './App.css';
import Navbar from './Components/Navbar';
import { BrowserRouter,Routes,Route } from 'react-router-dom';
import Home from './Components/Home';
import Send from './Components/Send';
import Update from './Components/Update';
import Delete from './Components/Delete';


function App() {
  return(
  <BrowserRouter>
    <Navbar />
      <Routes>
        <Route path="/Home" element  ={<Home />} />
        <Route path="/Send" element={<Send />} />
        <Route path="/Update" element={<Update />} />
        <Route path="/Delete" element={<Delete/>} />
      </Routes>
  </BrowserRouter>
  )
}

export default App
