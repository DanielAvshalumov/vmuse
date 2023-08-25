import { useState } from 'react'
import { Box, Card } from '@mui/material'
import Main from './components/Main'
import Login from './components/Login';
import { BrowserRouter, Route, Routes, useLocation, useNavigate } from "react-router-dom";

function App() {

  const [username, setUserName] = useState("")
  const [password, setPassword] = useState("")

  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Login username={username} password={password} setUserName={setUserName} setPassword={setPassword}/>} />
          <Route index path="/*" element = {<Main />} />
        </Routes>
      
      </BrowserRouter>
    </>
  )
}

export default App
