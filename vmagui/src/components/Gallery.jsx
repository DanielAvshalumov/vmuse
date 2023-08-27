import { CircularProgress, ImageList, ImageListItem } from "@mui/material";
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

    const containerStyle = {
        position: 'relative',
        display: 'inline-block',
        overflow: 'hidden',
      };

      const imageStyle = {
        maxWidth: '100%',
        height: 'auto',
        transition: 'filter 0.3s',
      };

      const deleteButtonStyle = {
        position: 'absolute',
        top: '50%',
        left: '50%',
        transform: 'translate(-50%, -50%)',
        backgroundColor: '#ff0000',
        color: '#fff',
        border: 'none',
        padding: '8px 16px',
        borderRadius: '4px',
        cursor: 'pointer',
        transition: 'opacity 0.3s, transform 0.3s',
        opacity: 0,
        transform: 'translate(-50%, -50%) scale(0.8)',
      };

      const enter = () => {deleteButtonStyle.opacity = 1;deleteButtonStyle.transform = 'translate(-50%, -50%)';console.log("hey")};

      const leave = () => {deleteButtonStyle.opacity = 0;deleteButtonStyle.transform = 'translate(-50%, -50%) scale(0.8)';}

    const images = resimages.map((item, key) => (
        <ImageListItem key={key} >
            <div style={containerStyle} 
            onClick={enter}
            onMouseLeave={leave}>
                <img className="download-pic" width={200} height={200}src={`data:image/png;base64,${item}`} onClick={handleImageUpload} style={imageStyle}/>
                <button style={deleteButtonStyle}>Delete</button>
            </div>
        </ImageListItem>
    ))

    return (
        <>
             {!loading ? 

                <ImageList cols={4} variant="woven">
                    {images}
                </ImageList> : 

                <CircularProgress />

            }
        </>
    )
}

export default Gallery;