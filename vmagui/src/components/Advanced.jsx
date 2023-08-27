import { Divider, Grid, TextField, Button, ImageList, ImageListItem, CircularProgress, FormLabel } from "@mui/material";
import Gallery from "./Gallery";

const Advanced = ({ loading, setBatch, setSteps, setPrompt, setCfg, resimages, handleRequest }) => {


    return (
        <>
            <Grid container display={"flex"} justifyContent="space-around">
                <Grid item lg={6}  display="flex" flexDirection="column"  padding={4}> 
                    <FormLabel htmlFor="d" >Prompt</FormLabel>
                    <TextField id="d" rows={2} multiline onChange={(e) => {setPrompt(e.target.value)}}/>
                    <FormLabel htmlFor="d" sx={{ marginTop:"20px" }}>Sampling Steps</FormLabel>
                    <TextField type="number" onChange={(e) => {setSteps(Number.parseInt(e.target.value))}} />
                    <FormLabel htmlFor="d" sx={{ marginTop:"20px" }}>Batch Count</FormLabel>
                    <TextField type="number" onChange={(e) => {setBatch(Number.parseInt(e.target.value))}} />
                    <FormLabel sx={{ marginTop:"20px" }}>Cfg</FormLabel>
                    <TextField type="number" onChange={e => {setCfg(Number.parseInt(e.target.value))}} />
                    <Button variant="contained" onClick={handleRequest} sx={{ marginTop:"20px" }}>Generate</Button>
                </Grid>
                <Grid item lg={6}>
                    <Gallery loading={loading} resimages={resimages} />
                </Grid>
            </Grid>
        </>
    )
}

export default Advanced;