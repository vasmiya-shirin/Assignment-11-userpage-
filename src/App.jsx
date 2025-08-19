import { useState } from 'react'
import './App.css'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Layout from './components/Layout'
import About from './pages/About'
import Home from './pages/Home'
import User from './pages/User'
import NotFound from './pages/NotFound'
import UserList from './pages/UserList'

function App() {
    const router=createBrowserRouter([
      {
        path:'/',
        element:<Layout/>,
        children:[
          {path:"/",element:<Home/>},
          {path:"about",element:<About/>},
          {path:"users",element:<UserList/>},
          {path:"users/:userId",element:<User />},
          {path:"*",element:<NotFound/>}
        ]
      }
    ])

  return <RouterProvider router={router}/>
  
}

export default App
