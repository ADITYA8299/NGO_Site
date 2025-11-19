import React from "react";
import "./LandingNext.css";

const LandingNext = () => {
  return (
    <div className="landing-next">
      <div className="landing-text">
        <p>
          Established in 2002, Smile Foundation is an Indian development organization, impacting the lives of over 20 lakh children and their families every year. We have more than 400 projects on education, healthcare, livelihood, and women empowerment in over 2,000 remote villages and urban slums across 27 states of India.
          <br/>
          <br/>
          </p>
          <p className="res-none">
          Smile Foundation works as a catalyst in the cycle of change, complementing and supplementing government efforts (view details) to achieve the Sustainable Development Goals. We sensitize and partner with like-minded institutions and individuals to implement high-impact programmes that enable access, enhance quality and help bring long term behavioural change at the grassroots.
        </p>

        <a className="read-more" href="/ReadMore">
          read more →
        </a>
      </div>
    </div>
  );
};

export default LandingNext;
