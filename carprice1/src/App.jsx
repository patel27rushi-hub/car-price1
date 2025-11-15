import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import img from './assets/image/img1.jpg'
import {BrowserRouter,Routers,Route} from 'react-router-dom'
import Home from'./components/pages/Home'
function App() {
  
  return (
    <>
   <BrowserRouter>
   <header/>
   <Routers>
    <Route path="/" element={<Home/}></Route>
    </Routers></BrowserRouter>
    
     <img src={img}alt=""/>
    </>
  )
}

export default App;
