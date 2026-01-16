import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import Pomodoro from './Pomodoro/Pomodoro.jsx'
import ColorPicker from './ColorPicker/ColorPicker.jsx'
import ToDoList from './ToDoList/ToDoList.jsx'
import Stopwatch from './Stopwatch/Stopwatch.jsx'
import ProductivityApp from './ProductivityApp/ProductivityApp.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ProductivityApp />
  </StrictMode>,
)
