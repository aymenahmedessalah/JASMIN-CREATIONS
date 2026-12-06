import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'
import AppPlayful from './AppPlayful'
import './styles.css'
const Root = window.location.pathname.replace(/\\/$/, '') === '/playful' ? AppPlayful : App
ReactDOM.createRoot(document.getElementById('root')!).render(<React.StrictMode><Root /></React.StrictMode>)
