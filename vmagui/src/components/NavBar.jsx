import { AppBar, Toolbar, Button, Box, Typography } from "@mui/material"
import { useNavigate } from "react-router-dom";
const NavBar = () => {

    const nav = useNavigate();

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
                            
                            <Button  sx={{ marginLeft:"25px", color:"white"}} onClick={navDashboard} >Dashboard</Button>
                            <Button  sx={{ marginLeft:"50px", color:"white" }} onClick={navAdvanced}>Advanced</Button>
                            <Button  sx={{ marginLeft:"50px", color:"white"}} onClick={navProfile}>Profile</Button>

                            <Button variant="contained" sx={{ marginLeft: "750px" }}>Sign Out</Button>
                            <Button variant="standard" sx={{ color: "white" }}>Sign Up</Button>
                        </Box>
                    </Toolbar>
                </AppBar>
            
        </>
    )
}

export default NavBar;