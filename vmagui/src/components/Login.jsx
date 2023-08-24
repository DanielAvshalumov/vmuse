import { Box, Button, TextField, Typography } from "@mui/material";
import { useState } from "react";


const Login = () => {

    const [username, setUserName] = useState("")
    const [password, setPassword] = useState("")

    const handleFormChange = (e) => {

    }

    return (
        <>
            <Box display="flex" flexDirection="column" alignItems="center" mt={25}>
                <Typography variant="h1" color="primary" mb={5}>Log In</Typography>
                <TextField placeholder="User Name" variant="filled" color="secondary" name="username" />
                <TextField placeholder="Password" variant="filled" color="secondary" name="password" />
                <Button variant="contained"> Submit </Button>
            </Box>
        </>
    )
}

export default Login;