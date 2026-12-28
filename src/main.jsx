import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App'
import { BouquetProvider } from './context/BouquetContext'
import './index.css'
ReactDOM.createRoot(document.getElementById('root')).render(
  <BrowserRouter><BouquetProvider><App /></BouquetProvider></BrowserRouter>
)
