import { Box, Button, TextField, Typography } from "@mui/material";
import { useEffect, useState } from "react";
import Gateway from "../service/Gateway";
import { useNavigate } from "react-router-dom";


const Login = ( {username, password, setUserName, setPassword}) => {

    const nav = useNavigate();

    const signIn = async () => {
        let result = await Gateway.authenticate({username:username, password:password}).then(res => {
            console.log(res);
            nav("/profile");
        }).catch(err => {
            console.log(err);
        })
        console.log(result)
    }

    useEffect(() => {
        console.log(username,password)
    },[username,password]);

    return (
        <>
            <Box display="flex" flexDirection="column" alignItems="center" mt={25}>
                <Typography variant="h1" color="primary" mb={5}>Log In</Typography>
                <TextField label="User Name" variant="filled" color="secondary" name="username" InputLabelProps={{ style:{color:"white"}}} onChange={(e) =>{ setUserName(e.target.value)}}/>
                <TextField label="Password" variant="filled" color="secondary" name="password" InputLabelProps={{ style:{color:"white"}}} onChange={(e) => { setPassword(e.target.value)} }/>
                <Button variant="contained" onClick={signIn}> Submit </Button>
            </Box>
        </>
    )
}

export default Login;