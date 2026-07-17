  import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

import {
  createBrowserRouter,
  createRoutesFromElements,
  Route,
  RouterProvider
} from "react-router-dom"

import './index.css'

import MyLayout from './layouts/MyLayout'
import HomePage from './pages/HomePage'
import HomeAppl from './pages/HomeAppl'
import Mens from './pages/Mens'
import Womens from './pages/Womens'
import Books from './pages/Books'

const router = createBrowserRouter(

  createRoutesFromElements(

    <Route path="/" element={<MyLayout />}>

      <Route index element={<HomePage />} />

      <Route path="homeAppl" element={<HomeAppl />} />

      <Route path="mens" element={<Mens />} />

      <Route path="womens" element={<Womens />} />

      <Route path="books" element={<Books />} />

    </Route>

  )

)

createRoot(document.getElementById('root')).render(

  <StrictMode>

    <RouterProvider router={router} />

  </StrictMode>

)