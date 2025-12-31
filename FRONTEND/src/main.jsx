import { createRoot } from "react-dom/client";
import { StrictMode } from 'react'

import './index.css'
import App from './App.jsx'
import {  RouterProvider } from 'react-router-dom'
import myRoutes from '../routes/route.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={myRoutes}/>
  </StrictMode>,
)
