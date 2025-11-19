import React from "react";
import "./OurProgramme.css";

import education_icon from "../../assets/Desktop-Version-1.png";
import healthcare_icon from "../../assets/Desktop-Version-2.png";
import women_icon from "../../assets/Desktop-Version-3.png";
import livelihood_icon from "../../assets/Desktop-Version-4.png";
import grassroots_icon from "../../assets/16.jpg";
import disaster_icon from "../../assets/15.jpg";

const OurProgramme = () => {
  return (
    <div className="programmes-section">

      <h1 className="programmes-title">OUR PROGRAMMES</h1>

      <div className="programmes-grid">

        <div className="programme-item">
          <img src={education_icon} alt="Education" className="prog-icon" />

          <div className="prog-text-block">
            <h2 className="prog-heading" style={{ color: "#DDB568" }}>
              EDUCATION
            </h2>
            <p className="prog-description">
              Education, nutrition and holistic development of children
            </p>
          </div>
        </div>

        <div className="programme-item">
          <img src={healthcare_icon} alt="Healthcare" className="prog-icon" />

          <div className="prog-text-block">
            <h2 className="prog-heading" style={{ color: "#B39BC8" }}>
              HEALTHCARE
            </h2>
            <p className="prog-description">
              Taking healthcare services to doorsteps of hard to reach communities
            </p>
          </div>
        </div>

        <div className="programme-item">
          <img src={women_icon} alt="Women Empowerment" className="prog-icon" />

          <div className="prog-text-block">
            <h2 className="prog-heading" style={{ color: "#8CBDBA" }}>
              WOMEN EMPOWERMENT
            </h2>
            <p className="prog-description">
              Empowering adolescent girls & women through community engagement
            </p>
          </div>
        </div>

        <div className="programme-item">
          <img src={livelihood_icon} alt="Livelihood" className="prog-icon" />

          <div className="prog-text-block">
            <h2 className="prog-heading" style={{ color: "#C69C7B" }}>
              LIVELIHOOD
            </h2>
            <p className="prog-description">
              Skill training and placement support for underprivileged youth
            </p>
          </div>
        </div>

        <div className="programme-item">
          <img src={grassroots_icon} alt="Grassroots" className="prog-icon" />

          <div className="prog-text-block">
            <h2 className="prog-heading" style={{ color: "#27AE60" }}>
              EMPOWERING GRASSROOTS
            </h2>
            <p className="prog-description">
              Helping community-based organizations become sustainable and impactful
            </p>
          </div>
        </div>

        <div className="programme-item">
          <img src={disaster_icon} alt="Disaster Response" className="prog-icon" />

          <div className="prog-text-block">
            <h2 className="prog-heading" style={{ color: "#E67E59" }}>
              DISASTER RESPONSE
            </h2>
            <p className="prog-description">
              Reach out and respond to the needs of the affected communities
            </p>
          </div>
        </div>

      </div>
    </div>
    
  );
};

export default OurProgramme;
