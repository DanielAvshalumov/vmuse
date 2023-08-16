import { FunctionComponent } from "react";
import "./Train.css";
const Train: FunctionComponent = () => {
  return (
    <div className="train">
      <img
        className="bg-gradient-img-icon"
        alt=""
        src="/bggradientimg@2x.png"
      />
      <div className="go-to-generate-page">
        <div className="text">Go to Generate Page</div>
        <img className="arrow-right-1-icon" alt="" src="/arrowright-1@2x.png" />
      </div>
      <img
        className="bg-gradient-img-icon1"
        alt=""
        src="/bggradientimg1@2x.png"
      />
      <div className="train-your-model">Train Your Model</div>
      <div className="upload-container">
        <div className="upload-pics-bttn">
          <div className="text1">Upload Your Pics</div>
          <img className="photo-1-icon" alt="" src="/photo-1@2x.png" />
        </div>
        <div className="upload-container-child" />
      </div>
      <div className="upload-progress-bar">
        <div className="progress" />
        <div className="progress-percentage">75%</div>
      </div>
      <div className="upload-time-text">Upload complete in 10 seconds...</div>
    </div>
  );
};

export default Train;
