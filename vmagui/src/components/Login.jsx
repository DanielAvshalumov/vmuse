import { Box, Button, TextField, Typography } from "@mui/material";
import { useEffect, useState } from "react";
import Gateway from "../service/Gateway";
import { useNavigate } from "react-router-dom";

const Login = ( {username, password, setUserName, setPassword, setToken}) => {

    const [error,setError] = useState("");

    const nav = useNavigate();

    const signIn = async () => {
        let result = await Gateway.authenticate({username:username, password:password}).then(res => {
            const statusCode = res.status
            console.log('res status',res.status);
            if(statusCode === 200) {
                setToken(res.data.token);
                nav("/profile");
            } else{
                setError("Authentication Failed");
            }
        }).catch(err => {
            console.log('failed');
            setError("Authentication Failed");
            console.log(err);
        })
        console.log("res",result)
    }


    useEffect(() => {
        console.log(username,password)
    },[username,password]);

    return (
        <>
            <Box display="flex" flexDirection="column" alignItems="center" mt={25}>
                <Typography variant="h1" color="primary" mb={5}>Log In</Typography>
                <TextField 
                    label="User Name" 
                    variant="filled" 
                    color="secondary" 
                    name="username" 
                    InputLabelProps={{ style:{color:"white"}}} 
                    onChange={(e) =>{ setUserName(e.target.value)}}
                    sx={{ input: {color: 'white'} }}/>
                <TextField 
                    label="Password" 
                    variant="filled" 
                    color="secondary" 
                    name="password" 
                    InputLabelProps={{ style:{color:"white"}}} 
                    onChange={(e) => { setPassword(e.target.value)}}
                    sx={{ input: {color: 'white'} }}/>
                <Button variant="contained" onClick={signIn} sx={{ marginTop:"30px" }} > Submit </Button>
                {error.length > 0 && true ? <Typography variant="body1" mt={3} sx={{ color:"white" }} >{error}</Typography> : ""}
                <Typography variant="h4" color="primary" mb={3} mt={4}>Don't have an account?</Typography>
                <Button variant="contained" onClick={() => {nav('/register')}}>Register</Button>
                <Typography variant="h5" color="primary" mt={3}>Confirm your Account</Typography>
                <TextField label="Confirmation Code" InputLabelProps={{ style:{color:"white"}}} sx={{ marginBottom:"4px" }}/>
                <Button variant="contained">Confirm</Button>
            </Box>
        </>
    )
}

export default Login;