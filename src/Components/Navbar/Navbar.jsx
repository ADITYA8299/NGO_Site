import React, { useState } from "react";
import logo2 from "../../assets/logo-2-1.png";
import logo1 from "../../assets/smile_logo.png";
import search from "../../assets/search_icon.webp";
import "./Navbar.css";

const navGroups = [
  {
    title: "ABOUT US",
    items: [
      { label: "About Us", to: "/aboutus" },
      { label: "Leadership", to: "/leadership" },
      { label: "Reach & Presence", to: "/reach" },
      { label: "Good Governance", to: "/governance" },
    ],
  },
  {
    title: "OUR WORK",
    items: [
      { label: "Education", to: "/programs/education" },
      { label: "Health", to: "/programs/health" },
      { label: "Livelihood", to: "/programs/livelihood" },
      { label: "Women Empowerment", to: "/programs/women" },
    ],
  },
  {
    title: "CAMPAIGNS",
    items: [
      { label: "Shiksha Na Ruke", to: "/campaigns/shiksha-na-ruke" },
      { label: "Health Cannot Wait", to: "/campaigns/health-cannot-wait" },
      { label: "She Can Fly", to: "/campaigns/she-can-fly" },
    ],
  },
  {
    title: "GET INVOLVED",
    items: [
      { label: "Individual Support", to: "/get-involved/individual" },
      { label: "Corporate Partnerships", to: "/get-involved/corporate" },
      { label: "Volunteers & Internships", to: "/get-involved/volunteer" },
    ],
  },
  {
    title: "MEDIA CENTRE",
    items: [
      { label: "Press Releases", to: "/media/press" },
      { label: "Workshops & Events", to: "/media/events" },
      { label: "Print / Online Media", to: "/media/print-online" },
    ],
  },
  {
    title: "RESOURCE CENTER",
    items: [
      { label: "The Smile Blog", to: "/resources/blog" },
      { label: "Annual Report", to: "/resources/annual-report" },
      { label: "Stories Of Change", to: "/resources/stories" },
    ],
  },
  {
    title: "CONTACT US",
    items: [
      { label: "Get in Touch", to: "/contact" },
      { label: "FAQs", to: "/faqs" },
    ],
  },
];

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="navbar">
      <div className="Upper-part">
        <div className="Upper-logo">
          <div className="support-btn">Support A Cause</div>
          <img src={logo2} alt="logo-2" />
        </div>
      </div>

      <div className="lower-part">
        <div className="lower-content">
          <img src={logo1} alt="logo" className="main-logo" />

          <div
            className={`menu-icon ${menuOpen ? "active" : ""}`}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <div></div>
            <div></div>
            <div></div>
          </div>

          <ul className={`nav-links ${menuOpen ? "active" : ""}`}>
            {navGroups.map((group, index) => (
              <li key={index} className="nav-item">
                <a href="#">{group.title} ▼</a>
                <ul className="dropdown">
                  {group.items.map((item, idx) => (
                    <li key={idx}>
                      <a href={item.to}>{item.label}</a>
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>

          <img src={search} alt="search" className="search" />
        </div>
      </div>
    </div>
  );
};

export default Navbar;
