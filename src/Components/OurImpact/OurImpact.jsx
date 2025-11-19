import "./OurImpact.css";
import CountUp from 'react-countup';

const stats = [
  { head:"LAC", label: "children and their families are impacted every year", value: 20 },
  { head:"VILLAGES",label: "Pand slums are reached out to across the country", value: 2000 },
  { head:"PROJECTS",label: "focused on education, healthcare, and women empowerment", value: 400 },
  { head:"STATES",label: "are reached including the remotest areasStates Covered", value: 27 },
];

const OurImpact = () => {

  
  return (
    <div className="impact-section">
      <h2 className="impact-title">OUR IMPACT</h2>
      <div className="impact-grid">
        {stats.map((stat, i) => (
          <div key={i} className="impact-card">
            <h1 className="impact-number">
              <CountUp end={stat.value} duration={3}  />
              +
            </h1>
            <h2 className="impact-head">
                {stat.head}
            </h2>
            <p className="impact-label">{stat.label}</p>
            
          </div>
        ))}
      </div>
    </div>
  );
};

export default OurImpact;
