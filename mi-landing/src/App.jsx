import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import VerPedidos from './pages/VerPedidos';
import AgregarPedido from './pages/AgregarPedido';
import EditarPedido from './pages/EditarPedido';
import EliminarPedido from './pages/EliminarPedido';
import './App.css';

export default function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<VerPedidos />} />
        <Route path="/agregar" element={<AgregarPedido />} />
        <Route path="/editar/:id" element={<EditarPedido />} />
        <Route path="/eliminar/:id" element={<EliminarPedido />} />
      </Routes>
    </BrowserRouter>
  );
}