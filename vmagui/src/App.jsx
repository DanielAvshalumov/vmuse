import { useState } from 'react'
import { Box, Card } from '@mui/material'
import Main from './components/Main'
import { BrowserRouter, Route, Routes, useLocation, useNavigate } from "react-router-dom";

function App() {
  

  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route index path="/*" element = {<Main />} />
        </Routes>
      
      </BrowserRouter>
    </>
  )
}

export default App
