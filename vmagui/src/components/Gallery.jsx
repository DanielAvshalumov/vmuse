import { CircularProgress, ImageList, ImageListItem } from "@mui/material";


const Gallery = ({resimages, loading}) => {

    const images = resimages.map((item, key) => (
        <ImageListItem key={key} >
            <img className="download-pic" width={200} height={200}src={`data:image/png;base64,${item}`} onClick={e => console.log(e)}/>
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