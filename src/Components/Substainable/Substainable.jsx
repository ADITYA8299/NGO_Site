import "./Substainable.css";
import economic_growth from "../../assets/economic-growth.png";
import gender_equality from "../../assets/gender-equality.png";
import good_health from "../../assets/good-health.png";
import patnership from "../../assets/partnership.png";
import reduced_copy from "../../assets/reduced-copy.png";
import quality_education from "../../assets/quality-education-copy.png";


const prog = [
  { img: good_health },
  { img: gender_equality },
  { img: quality_education },
  { img: economic_growth },
  { img: reduced_copy },
  { img: patnership }
];

const Substainable = () => {
  return (
    <div className="substain-section">
      <h2 className="substain-title">TOWARDS ACHIEVING</h2>
      <h2 className="substain-title2">SUSTAINABLE DEVELOPMENT GOALS</h2>

      <div className="substain-grid">
        {prog.map((item, i) => (
          <div key={i} className="substain-card">
            <img className="image" src={item.img} alt="" />
          </div>
        ))}
      </div>
    </div>
  );
};

export default Substainable;
