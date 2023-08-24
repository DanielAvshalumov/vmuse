import { FunctionComponent } from "react";
import styles from "./Train.module.css";
const Train: FunctionComponent = () => {
  return (
    <div className={styles.train}>
      <img
        className={styles.bgGradientImgIcon}
        alt=""
        src="/bggradientimg2@2x.png"
      />
      <div className={styles.goToGeneratePage}>
        <div className={styles.text}>Go to Generate Page</div>
        <img
          className={styles.arrowRight1Icon}
          alt=""
          src="/arrowright-1@2x.png"
        />
      </div>
      <img
        className={styles.bgGradientImgIcon1}
        alt=""
        src="/bggradientimg1@2x.png"
      />
      <div className={styles.trainYourModel}>Train Your Model</div>
      <div className={styles.uploadContainer}>
        <div className={styles.uploadPicsBttn}>
          <div className={styles.text1}>Upload Your Pics</div>
          <img className={styles.photo1Icon} alt="" src="/photo-1@2x.png" />
        </div>
        <div className={styles.uploadContainerChild} />
      </div>
      <div className={styles.uploadProgressBar}>
        <div className={styles.progressPercentage}>Loading Bar %</div>
      </div>
    </div>
  );
};

export default Train;
