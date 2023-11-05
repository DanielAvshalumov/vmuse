import { Divider, Grid, TextField, Button, ImageList, ImageListItem, CircularProgress, FormLabel } from "@mui/material";
import Gallery from "./Gallery";

const Advanced = ({ loading, setBatch, setSteps, setPrompt, setCfg, resimages, handleRequest }) => {

    const style = {
        input: {
            color: '#2EFF22'
        }
    }


    return (
        <>
            <Grid container display={"flex"} justifyContent="space-around">
                <Grid item lg={6}  display="flex" flexDirection="column"  padding={4}> 
                    <FormLabel htmlFor="d" sx={{ color:'white' }}>Prompt</FormLabel>
                    <TextField id="d" rows={2} multiline  onChange={(e) => {setPrompt(e.target.value)}} InputProps={{style:{color:'white'}}}/>
                    <FormLabel htmlFor="d" sx={{ marginTop:"20px", color: 'white' }}>Sampling Steps</FormLabel>
                    <TextField type="number"  onChange={(e) => {setSteps(Number.parseInt(e.target.value))}} sx={{ input: {color: 'white'} }}/>
                    <FormLabel htmlFor="d" sx={{ marginTop:"20px", color:'white' }}>Batch Count</FormLabel>
                    <TextField type="number"  onChange={(e) => {setBatch(Number.parseInt(e.target.value))}} sx={{ input: {color: 'white'} }}/>
                    <FormLabel sx={{ marginTop:"20px", color:'white' }}>Cfg</FormLabel>
                    <TextField type="number"  onChange={e => {setCfg(Number.parseInt(e.target.value))}} sx={{ input: {color: 'white'} }}/>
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