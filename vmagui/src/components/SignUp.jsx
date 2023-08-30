import { FormLabel, TextField, Typography, Box, Button, Paper } from '@mui/material'
import { useState } from 'react'

const SignUp = ({ setUserName, setPassword }) => {

    const [firstName, setFirstName] = useState("");
    const [lastName, setLastName] = usetState("");

    return (
        <>
            <Paper>
                <Box display="flex" flexDirection="column" alignItems="center" mt={5}>
                    <Typography variant='h1' color="primary">Register</Typography>
                    <FormLabel>First Name</FormLabel>
                    <TextField />
                    <FormLabel>Last Name</FormLabel>
                    <TextField />
                    <FormLabel>User Name</FormLabel>
                    <TextField />
                    <FormLabel>Password</FormLabel>
                    <TextField />
                    <FormLabel>Email</FormLabel>
                    <TextField />
                    <FormLabel>Birthday</FormLabel>
                    <TextField />
                    <FormLabel>Phone Number</FormLabel>
                    <TextField />
                    <Button variant="contained"> Sign Up</Button>
                </Box>
            </Paper>
        </>
    )

}

export default SignUp;