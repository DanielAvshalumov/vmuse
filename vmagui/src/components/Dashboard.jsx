import { Box, Grid, TextField, Button } from "@mui/material";
import Gallery from "./Gallery";


const Dashboard = ({ resimages, loading }) => {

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
                            <Box display="flex">
                                <Button variant="contained">Overfit</Button>
                                <Button variant="contained">Sharpen</Button>
                                <Button variant="contained">Lorem</Button>
                                <Button variant="contained">Ipsum</Button>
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