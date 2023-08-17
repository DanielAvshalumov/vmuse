import { Divider, Grid, TextField, Button, ImageList, ImageListItem, CircularProgress, FormLabel } from "@mui/material";
import Gallery from "./Gallery";

const Advanced = ({ loading, setBatch, setSteps, setPrompt, resimages, handleRequest }) => {

    // const images = resimages.map((item, key) => (
    //     <ImageListItem key={key} >
    //         <img className="download-pic" width={200} height={200}src={`data:image/png;base64,${item}`}/>
    //     </ImageListItem>
    // ))

    return (
        <>
            <Grid container display={"flex"} justifyContent="space-around">
                <Grid item lg={6}  display="flex" flexDirection="column"  padding={4}> 
                    <FormLabel htmlFor="d" placeholder="Prompt">Prompt</FormLabel>
                    <TextField id="d" placeholder="Prompt" rows={2} multiline onChange={(e) => {setPrompt(e.target.value)}}/>
                    <FormLabel htmlFor="d" placeholder="Prompt"  sx={{ marginTop:"20px" }}>Sampling Steps</FormLabel>
                    <TextField placeholder="Sampling Steps" type="number" onChange={(e) => {setSteps(Number.parseInt(e.target.value))}} />
                    <FormLabel htmlFor="d" placeholder="Prompt" sx={{ marginTop:"20px" }}>Batch Count</FormLabel>
                    <TextField placeholder="Batch Count" type="number" onChange={(e) => {setBatch(Number.parseInt(e.target.value))}} />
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