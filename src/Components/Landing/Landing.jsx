import React from "react";
import "./Landing.css";

import img1 from "../../assets/home1.webp";
import img2 from "../../assets/home2.webp";
import img3 from "../../assets/home3.webp";
import img4 from "../../assets/home4.webp";

const Landing = () => {
  return (
    <div className="landing-container">
      <div className="slider">
        <div className="slide"><img src={img1} alt="slide1" /></div>
        <div className="slide"><img src={img2} alt="slide2" /></div>
        <div className="slide"><img src={img3} alt="slide3" /></div>
        <div className="slide"><img src={img4} alt="slide4" /></div>
      </div>

      
    </div>
  );
};

export default Landing;
