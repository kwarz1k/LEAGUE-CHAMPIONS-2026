import { useState } from 'react'
import {BrowserRouter, Route, Routes} from 'react-router-dom'
import './App.css'
import Page1 from './Pages/PaGe1/Page1'
import Footer from './Footer/Footer'
function App() {
  return (
    <>
    <BrowserRouter>
      <Routes>
        <Route path='/' index element={<Page1/>}></Route>
      </Routes>
      <Footer/>
    </BrowserRouter>
    </>
  )
}

export default App
