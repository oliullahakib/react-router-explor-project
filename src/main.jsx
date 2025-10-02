import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { createBrowserRouter, RouterProvider } from 'react-router'
import Root from './components/Layouts/Root.jsx'
import About from './components/Pages/About.jsx'
import Home from './components/Pages/Home.jsx'
import Contact from './components/Pages/Contact.jsx'
import axios from 'axios'
import PlantDetails from './components/Pages/PlantDetails.jsx'
import Cart from './components/Pages/Cart.jsx'
import Loding from './components/Loding.jsx'

const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    children: [
      {
        index:true,
        hydrateFallbackElement:<Loding/>,
        loader:()=>axios("https://openapi.programming-hero.com/api/plants"),
        Component: Home
      },
      {
        path: "/about",
        Component: About
      },
      {
        path: "/contact",
        Component: Contact
      },
      {
        path: "/:id",
        hydrateFallbackElement:<Loding/>,
        loader:({params})=>axios(`https://openapi.programming-hero.com/api/plant/${params.id}`),
        Component: PlantDetails
      },
      {
        path: "/cart",
        Component: Cart
      },
    ]
  },

])

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
