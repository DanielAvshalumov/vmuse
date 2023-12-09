import { useState, useEffect } from 'react'
import { Box, Card } from '@mui/material'
import Main from './components/Main'
import Login from './components/Login';
import { BrowserRouter, Route, Routes, useNavigate } from "react-router-dom";
import SignUp from './components/SignUp';

function App() {

  const [username, setUserName] = useState("")
  const [password, setPassword] = useState("")
  const [token, setToken] = useState("");

  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/register" element={<SignUp username={username} setUserName={setUserName} password={password} setPassword={setPassword}/>} />
          <Route path="/" element={<Login username={username} password={password} setUserName={setUserName} setPassword={setPassword} setToken={setToken}/>} />
          <Route index path="/*" element = {<Main token={token} username={username}/>} />
        </Routes>
      
      </BrowserRouter>
    </>
  )
}

export default App
