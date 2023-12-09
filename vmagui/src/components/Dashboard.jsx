import { Box, Grid, TextField, Button } from "@mui/material";
import Gallery from "./Gallery";


const Dashboard = ({ resimages, loading, prompt, setPrompt, handleRequest }) => {

    return (
        <>
            <Box>
                <Grid container display="flex">
                    <Grid item display="flex" flexDirection="column" lg={6}>
                        <Box display="flex" flexDirection="column" padding={8}>
                            <Box display="flex" mb={5}>
                                <TextField placeholder="Prompt" sx={{ marginRight:"20px" }}/>
                                <Button variant="contained">Generate</Button>
                            </Box>
                            <Box display="flex" flexDirection="column" mt={4}>
                                <Button variant="contained" onClick={() => {
                                    setPrompt("Cowboy")
                                    setTimeout(() => {},2000)
                                    handleRequest()
                                }}>Cowboy</Button>
                                <Button variant="contained" onClick={() => {
                                    setPrompt("Astronaut")
                                    setTimeout(() => {},2000)
                                    handleRequest()
                                }}>Astronaut</Button>
                                <Button variant="contained" onClick={() => {
                                    setPrompt("Jedi")
                                    setTimeout(() => {},2000)
                                    handleRequest()
                                }}>Star Wars</Button>
                                <Button variant="contained" onClick={() => {
                                    setPrompt("Medieval Knight")
                                    setTimeout(() => {handleRequest()},2000)
                                    
                                }}>Medieval Knight</Button>
                            </Box>
                        </Box>

                        <Box>

                        </Box>
                    </Grid>
                    <Grid item lg={6} >
                        <Gallery resimages={resimages} loading={loading} />
                    </Grid>
                </Grid>
            </Box>
        </>
    )
}

export default Dashboard;