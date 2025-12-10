import React from 'react'
import {BrowserRouter, Routes, Route} from "react-router-dom"
import Index from './Layout/Index'
import Notfound from './pages/Notfound'
const App = () => {
  return (
   <>
   <BrowserRouter>
   <Routes>


    <Route path='/' element={<Index/>}/>
        <Route path='/*' element={<Notfound/>}/>


   </Routes>
   </BrowserRouter>
   </>
  )
}

export default App