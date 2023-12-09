import { FormControl, Grid, InputLabel, MenuItem, Paper, Select, Typography, Button, CircularProgress, Grow, ImageListItem, ImageList, Box, LinearProgress } from "@mui/material";
import {useState, useEffect} from 'react'
import ProfilePicture from "../00003-898910079.png"
import FileService from "../service/FileService";
import Gateway from "../service/Gateway";

const Profile = ({ setLoading, loading, username }) => {

    const [files, setFiles] = useState([]);
    const [library, setLibrary] = useState([]);
    const [hover, setHover] = useState(null);
    const [progress, setProgress] = useState(0);

    const handleFileSelect = (e) => {
        setFiles(e.target.files);
    }

    const handleImageUpload = async () => {
        let count = 0
        for(let i = 0; i < files.length; i++) {
            let formData = new FormData();
            console.log(files[i])
            formData.append("image",files[i],`${count++}`);
            const res = await FileService.uploadImageS3(formData).then(response => {
                console.log(response);
            }).catch(err => {
                console.log(err);
            })
        }
    }

    const handleInitialLibrary = async () => {
        setLoading(true);
        const res = await FileService.getImagesS3().then(data => {
            setLibrary(data.data.response_data);
        })
        setLoading(false);
        console.log('cookie:',document.cookie);
    }

    useEffect(() => {
        handleInitialLibrary();
    },[])
    
    const uploadAnimation = () => {
        const timer = setInterval(() => {
        setProgress((oldProgress) => {
        if (oldProgress === 100) {
          return 0;
        }
        oldProgress += 1
      });
    }, 5000);

    };
    

    useEffect(() => {
        console.log(files);
    },[files]);

    useEffect(() => {
        console.log("library",library);
    },[library])

    const handleMouseEnter = (index) => {
        setHover(index);
    };

    const libraryElement = () => {
        const res = library.map((item,key) => {
            return (
            <ImageListItem key={key} onMouseEnter={() => handleMouseEnter(key)} onMouseLeave={() => {setHover(null)}} style={{
                position: 'relative',
                display: 'inline-block',
                opacity: hover === key ? 0.7 : 1,
                transition: 'opacity 0.3s ease-in-out',
                cursor: 'pointer',
              }}>
                    <img src={item} width={'100%'} style={{display:'block'}}/>
                    {
                        hover === key &&
                        <Button name={item} variant="contained" style={{position:"absolute",
                        transform: 'translate(70%, -120%)' }}
                        onClick={(e) => {
                            const fileName = e.target.name;
                            let key = fileName.substring(fileName.indexOf('/',8)+1,fileName.indexOf('?'));
                            console.log(key);
                            FileService.deleteImageS3(key).then(res => {
                                setLibrary(prev => (prev.filter(word => word !== fileName)));
                                console.log(res);
                            })
                        }}
                        >Delete</Button>
                    }
            </ImageListItem>
            )
        })
        return res
    }

    return (
        <>
            <Grid container display="flex" padding={2}>
                <Grid item display="flex" flexDirection="column" lg={6}>
                    <Paper elevation={6} sx={{ padding:"15px"}}>
                        <Typography variant="h2" textAlign="center">
                            Training Zone
                        </Typography>
                        <Typography variant="h6" mt={1}>
                            Upload your "likeness"
                        </Typography>
                        <FormControl>
                            <input id="likeness-upload" type="file" onChange={handleFileSelect}/>
                            <Button variant="contained" onClick={uploadAnimation}>Upload</Button>
                        </FormControl>
                        {<Box mt={4} sx={{ width: '100%' }}>
                            <LinearProgress variant="determinate" value={progress} />
                        </Box>}
                    </Paper>
                    <Paper elevation={4} sx={{ marginTop:"10px"}}>
                        <Typography variant="h2" textAlign="center">
                            Gallery
                        </Typography>
                        { !loading ?
                        <Grow in={library.length > 0} 
                        timeout={3000}>
                            <ImageList variant="masonry" cols={4}>
                                {libraryElement()}
                            </ImageList>
                        </Grow>
                        : <CircularProgress />
                        }
                    </Paper>
                </Grid>
                <Grid item display="flex" flexDirection="column" ml={"auto"} >
                    <img src={ProfilePicture} style={{borderRadius:"10px",marginBottom:"15px"}}/>
                    <InputLabel id="model-label">Model</InputLabel>
                    <Select labelId="model-label" color="secondary">
                        <MenuItem value="1edcca19-3f4e-4604-a95d-63bbd95dec68">Base</MenuItem>
                        <MenuItem value="1edcca19-3f4e-4604-a95d-63bbd95dec68">Base Same One</MenuItem>
                        <MenuItem value="1edcca19-3f4e-4604-a95d-63bbd95dec68">Base Same Two</MenuItem>
                    </Select>
                </Grid>
            </Grid>
        </>
    )
}

export default Profile;