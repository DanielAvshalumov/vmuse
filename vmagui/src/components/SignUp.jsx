import { FormLabel, TextField, Typography, Box, Button, Paper } from '@mui/material'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom';

const SignUp = ({ setUserName, setPassword }) => {

    const nav = useNavigate();

    const [firstName, setFirstName] = useState("");
    const [lastName, setLastName] = useState("");
    const [email, setEmail] = useState("");
    const [birhtday, setBirthday] = useState("");
    const [phoneNumber, setPhoneNumber] = useState("");

    return (
        <>
                <Box display="flex" flexDirection="column" alignItems="center" mt={5}>
                    <Typography variant='h1' color="primary">Register</Typography>
                    <FormLabel sx={{ color:"white" }}>First Name</FormLabel>
                    <TextField sx={{ input: {color: 'white'} }}/>
                    <FormLabel sx={{ color:"white" }}>Last Name</FormLabel>
                    <TextField sx={{ input: {color: 'white'} }} />
                    <FormLabel sx={{ color:"white" }}>User Name</FormLabel>
                    <TextField sx={{ input: {color: 'white'} }}/>
                    <FormLabel sx={{ color:"white" }}>Password</FormLabel>
                    <TextField sx={{ input: {color: 'white'} }}/>
                    <FormLabel sx={{ color:"white" }}>Email</FormLabel>
                    <TextField sx={{ input: {color: 'white'} }}/>
                    <FormLabel sx={{ color:"white" }}>Birthday</FormLabel>
                    <TextField sx={{ input: {color: 'white'} }}/>
                    <FormLabel sx={{ color:"white" }}>Phone Number</FormLabel>
                    <TextField sx={{ input: {color: 'white'} }}/>
                    <Button variant="contained"> Sign Up</Button>
                    <Button variant="contained" onClick={() =>{nav("/")}}>Go Back</Button>
                </Box>
        </>
    )

}

export default SignUp;