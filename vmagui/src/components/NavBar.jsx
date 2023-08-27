import { AppBar, Toolbar, Button, Box, Typography } from "@mui/material"
import { useNavigate } from "react-router-dom";
import Gateway from "../service/Gateway";

const NavBar = () => {

    const nav = useNavigate();

    const signIn = async () => {
        let result = await Gateway.authenticate().then( (res) => {
            console.log(res);
        })
        console.log(result)
    }

    const set = () => {
        let res = Gateway.setSesh();
    }

    const get = () => {
        let res = Gateway.getCredentials();
        console.log("get creds")
    }
    const navProfile = () => {
        nav("/profile");
    }
    const navAdvanced = () => {
        nav("/advanced");
    }
    const navDashboard = () => {
        nav("/dashboard");
    }

    return (
        <>
            
                <AppBar position="relative" style={{ background:'transparent', boxShadow :'none' }}>
                    <Toolbar >
                        <Typography variant="h3" ml={2} mr={8}>VirtualMuse</Typography>
                        <Box display="flex">
                            
                            <Button  sx={{ marginLeft:"25px", color:"white"}} onClick={navDashboard} >Generate</Button>
                            <Button  sx={{ marginLeft:"50px", color:"white" }} onClick={navAdvanced}>Advanced</Button>
                            <Button  sx={{ marginLeft:"50px", color:"white"}} onClick={navProfile}>Train</Button>

                            <Button variant="contained" sx={{ marginLeft: "750px" }} onClick={set} >Sign Out</Button>
                            <Button variant="standard" sx={{ color: "white" }} onClick={get}>Sign Up</Button>
                        </Box>
                    </Toolbar>
                </AppBar>
            
        </>
    )
}

export default NavBar;