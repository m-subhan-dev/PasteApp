import { createBrowserRouter,RouterProvider } from 'react-router-dom'
import Navbar from './components/Navbar'
import Home from './components/Home'
import Paste from './components/Paste'
import View from './components/View'
import './App.css'

function App() { 
  const router=createBrowserRouter([
    {
      path:'/',
      element:(
       <div>
        <Navbar/>
        <Home/>
       </div>),
    },
    {
      path:'/paste',
      element:(
      <div>
        <Navbar/>
        <Paste/>
       </div>),
    },
    {
      path:'/paste/:id',
      element:(
      <div>
        <Navbar/>
        <View/>
       </div>),
    },
  ])
  
  return (
    <>
     
     <div>
      <RouterProvider router={router}/>
     </div>
    </>
  )
}

export default App
