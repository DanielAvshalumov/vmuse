import { CircularProgress, ImageList, ImageListItem, Box } from "@mui/material";
import FileService from "../service/FileService"
import { Buffer } from "buffer";

const Gallery = ({resimages, loading}) => {
   

    const handleImageUpload = (e) => {
        let img = e.target.src.substring(22);
        const formData = new FormData();
        formData.append("image_data", img)
        const res = FileService.uploadGenImageS3(formData)
            .then(result => {
                console.log(result);
            }).catch(err => {
                console.log(err);
            })
    }

    

    const images = resimages.map((item, key) => (
        <ImageListItem key={key} >
                <img className="download-pic" width={200} height={200}src={`data:image/png;base64,${item}`} onClick={handleImageUpload}/>
        </ImageListItem>
    ))

    return (
        <> 
             <Box bgcolor="white" sx={{ maxWidth:'auto', maxHeight:'auto' }} alignContent="center">
                {!loading ? 

                    <ImageList cols={4} variant="woven">
                        {images}
                    </ImageList> : 

                    <CircularProgress />

                }
            </Box>
        </>
    )
}

export default Gallery;