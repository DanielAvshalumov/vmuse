import { FormLabel, TextField, Typography, Box, Button, Paper } from '@mui/material'
import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom';
import Gateway from '../service/Gateway';

const SignUp = ({  username, password, setUserName, setPassword }) => {

    const nav = useNavigate();

    const [firstName, setFirstName] = useState("");
    const [lastName, setLastName] = useState("");
    const [email, setEmail] = useState("");
    const [birthdate, setBirthdate] = useState("");
    const [phoneNumber, setPhoneNumber] = useState("");

    const signUp = () => {
        let result = Gateway.authorize({
            firstName: firstName,
            lastName: lastName,
            email: email,
            birthdate: birthdate,
            phoneNumber: phoneNumber
        })
        .then(res => {
            console.log('success',res)
        })
        .catch(err => {
            console.log('failed',err)
        })
    }

    useEffect(() => {
        console.log(firstName,lastName,username,password,email,birthdate,phoneNumber)
    },[firstName,lastName,username,password,email,birthdate,phoneNumber])

    return (
        <>
                <Box display="flex" flexDirection="column" alignItems="center" mt={5}>
                    <Typography variant='h1' color="primary">Register</Typography>
                    <FormLabel sx={{ color:"white" }}>First Name</FormLabel>
                    <TextField onChange={(e) => {setFirstName(e.target.value)}} sx={{ input: {color: 'white'} }}/>
                    <FormLabel sx={{ color:"white" }}>Last Name</FormLabel>
                    <TextField onChange={(e) => {setLastName(e.target.value)}} sx={{ input: {color: 'white'} }} />
                    <FormLabel sx={{ color:"white" }}>User Name</FormLabel>
                    <TextField onChange={(e) => {setUserName(e.target.value)}} sx={{ input: {color: 'white'} }}/>
                    <FormLabel sx={{ color:"white" }}>Password</FormLabel>
                    <TextField onChange={(e) => {setPassword(e.target.value)}} sx={{ input: {color: 'white'} }}/>
                    <FormLabel sx={{ color:"white" }}>Email</FormLabel>
                    <TextField onChange={(e) => {setEmail(e.target.value)}} sx={{ input: {color: 'white'} }}/>
                    <FormLabel sx={{ color:"white" }}>Birthday</FormLabel>
                    <TextField onChange={(e) => {setBirthdate(e.target.value)}} sx={{ input: {color: 'white'} }}/>
                    <FormLabel sx={{ color:"white" }}>Phone Number</FormLabel>
                    <TextField onChange={(e) => {setPhoneNumber(e.target.value)}} sx={{ input: {color: 'white'} }}/>
                    <Button variant="contained" onClick={signUp} >Sign Up</Button>
                    <Button variant="contained" onClick={() =>{nav("/")}}>Go Back</Button>
                </Box>
        </>
    )

}

export default SignUp;