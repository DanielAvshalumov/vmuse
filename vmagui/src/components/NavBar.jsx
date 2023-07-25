import { AppBar, Toolbar, Button, Box, Typography } from "@mui/material"
import FingerprintIcon from '@mui/icons-material/Fingerprint';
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
            
                <AppBar position="relative" color="secondary">
                    <Toolbar >
                        <FingerprintIcon fontSize="large"/>
                        <Typography variant="h3" ml={2} mr={8}>VirtualMuse LLC</Typography>
                        <Box display="flex">
                            <Button variant="contained" sx={{ marginLeft:"25px "}} onClick={navDashboard} >Dashboard</Button>
                            <Button variant="contained" sx={{ marginLeft:"50px" }} onClick={navAdvanced}>Advanced</Button>
                            <Button variant="contained" sx={{ marginLeft:"50px "}} onClick={navProfile}>Profile</Button>
                        </Box>
                    </Toolbar>
                </AppBar>
            
        </>
    )
}

export default NavBar;