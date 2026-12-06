import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'
import AppPlayful from './AppPlayful'
import './styles.css'
const path = window.location.pathname
const normalizedPath = path.endsWith('/') ? path.slice(0, -1) : path
const Root = normalizedPath === '/playful' ? AppPlayful : App
ReactDOM.createRoot(document.getElementById('root')!).render(<React.StrictMode><Root /></React.StrictMode>)
