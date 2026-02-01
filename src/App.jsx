import React from 'react'
import { RouterProvider , createBrowserRouter } from 'react-router-dom'
import MainLayout from './layouts/MainLayout.jsx'
import Home from './components/Home/Home.jsx'
import Categories from './components/Categories/Categories.jsx'
import Products from './components/Products/Products.jsx'
import Cart from './components/Cart/Cart.jsx'
import Brands from './components/Brands/Brands.jsx'
import AuthLayout from './layouts/AuthLayout.jsx'
import Signin from './components/Signin/Signin.jsx'
import Signup from './components/Signup/Signup.jsx'
import NotFound from './components/NotFound/NotFound.jsx'
import ProtectedRoutes from './components/ProtectedRoutes/ProtectedRoutes.jsx'
import ProductDetails from './components/ProductDetails/ProductDetails.jsx'
import CartContextProvider from "./context/CartContext.jsx"
import { ToastContainer } from 'react-toastify';
import Address from './components/Address/Address.jsx'
import CategoriesContextProvider from './context/CategoriesContext.jsx'
import CategoriesDetails from './components/CategoriesDetails/CategoriesDetails.jsx'

export default function App() {
  const router = createBrowserRouter([
    {
      path: "/", element: <MainLayout />, children: [
        { index: true, element:<ProtectedRoutes><Home /></ProtectedRoutes>  },
        { path: "home", element: <ProtectedRoutes><Home /></ProtectedRoutes>  },
        {path:"categories" , element:<ProtectedRoutes><Categories/></ProtectedRoutes>},
        {path:"products" , element:<ProtectedRoutes><Products/></ProtectedRoutes>},
        {path:"cart" , element:<ProtectedRoutes><Cart/></ProtectedRoutes>},
        { path: "brands", element: <ProtectedRoutes><Brands /></ProtectedRoutes> },
        { path: "product-details/:id", element: <ProtectedRoutes><ProductDetails /></ProtectedRoutes> },
        { path: "categories-details/:id", element: <ProtectedRoutes><CategoriesDetails /></ProtectedRoutes> },
        { path: "address/:id", element: <ProtectedRoutes><Address /></ProtectedRoutes> },
           {path: "*", element:<NotFound/>},
      ]
    },
       {
      path: "/", element: <AuthLayout />, children: [
        { path: "signin", element: <Signin /> },
           { path: "signup", element: <Signup /> },
        
       
      ]
    },
    
  ])
  return <>
    <CartContextProvider>
      <CategoriesContextProvider>
        <RouterProvider router={router} />
      </CategoriesContextProvider>
       
    </CartContextProvider>
    <ToastContainer theme='colored' autoClose={600} />
   
  </>
}

