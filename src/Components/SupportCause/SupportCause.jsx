import React from "react";
import "./SupportCause.css";
import img1 from "../../assets/Tayyari-Kal-Ki-1-e1662546538529.png";
import img2 from "../../assets/Health-Cannot-Wait-2-e1662546609209-1.png";
import img3 from "../../assets/Shiksha-na-ruke-1-e1662546701472-1.png";
import img4 from "../../assets/sHE-cAN-fLY-1.jpg";

const causes = [
  {
    title: "TAYYARI\nKAL KI",
    img: img1,
    desc:
      "Our campaign ‘Tayyari Kal Ki’ aims at Training & Up Skilling the youth between the age of 18–32 years for employment and empowering them with a secure livelihood.",
  },
  {
    title: "HEALTH\nCANNOT WAIT",
    img: img2,
    desc:
      "Realising the need for accessible and quality healthcare for all, our campaign ‘Health Cannot Wait’ aims at providing people from the under-privileged sections.",
  },
  {
    title: "SHIKSHA\nNA RUKE",
    img: img3,
    desc:
      "Smile Foundation, through its ‘Shiksha Na Ruke’ initiative, has been helping children from difficult circumstances get back to school and restart their lives.",
  },
  {
    title: "SHE CAN\nFLY",
    img: img4,
    desc:
      "Smile Foundation’s initiative ‘She Can Fly’ is an effort to enable, equip and empower girl children with quality education, proper nutrition, good health.",
  },
];

const SupportCause = () => {
  return (
    <div className="support-section">
      <h2 className="support-title">SUPPORT A CAUSE</h2>

      <div className="support-grid">
        {causes.map((cause, i) => (
          <div key={i} className="support-card">
            <div className="support-img" style={{ backgroundImage: `url(${cause.img})` }}>
              <div className="support-overlay">
                <h3 className="support-card-title">{cause.title}</h3>
              </div>
            </div>

            <p className="support-desc">{cause.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SupportCause;
