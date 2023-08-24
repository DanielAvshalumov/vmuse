import { FunctionComponent } from "react";
import styles from "./Gallery.module.css";
const Gallery: FunctionComponent = () => {
  return (
    <div className={styles.gallery}>
      <img
        className={styles.bgGradientImgIcon}
        alt=""
        src="/bggradientimg2@2x.png"
      />
      <img
        className={styles.bgGradientImgIcon1}
        alt=""
        src="/bggradientimg1@2x.png"
      />
      <img className={styles.galleryIcon} alt="" src="/gallery.svg" />
      <div className={styles.bttn}>
        <div className={styles.text}>Create your own</div>
      </div>
      <div className={styles.communityGallery}>Community Gallery</div>
    </div>
  );
};

export default Gallery;
