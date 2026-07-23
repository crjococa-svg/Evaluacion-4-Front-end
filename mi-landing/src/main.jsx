import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom' // 1. Importas el Router
import App from './App.jsx'
import 'bootstrap/dist/css/bootstrap.min.css' // Si usas Bootstrap

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter> {/* 2. Envuelves la app aquí */}
      <App />
    </BrowserRouter>
  </React.StrictMode>,
)