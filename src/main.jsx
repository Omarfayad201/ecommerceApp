import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import "../node_modules/bootstrap/dist/css/bootstrap.min.css"
import "../node_modules/bootstrap/dist/js/bootstrap.bundle.js"
import "../node_modules/@fortawesome/fontawesome-free/css/all.min.css"
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import './index.css'

const query = new QueryClient()
createRoot(document.getElementById('root')).render(

    <QueryClientProvider client={query}>
        <App />
    </QueryClientProvider>
    

)
