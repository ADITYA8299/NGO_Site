import React from "react";
import "./Footer.css";
import { FaFacebookF, FaTwitter, FaYoutube, FaInstagram, FaLinkedinIn } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="footer">

      <div className="footer-top">
        <div className="footer-col">
          <h3>ABOUT US</h3>
          <a href="#">About Smile</a>
          <a href="#">Impact</a>
          <a href="#">Reach & Presence</a>
          <a href="#">Smilestones</a>
          <a href="#">Privacy Policy</a>
        </div>

        <div className="footer-col">
          <h3>OUR WORK</h3>
          <a href="#">Education</a>
          <a href="#">Health</a>
          <a href="#">Livelihood</a>
          <a href="#">Women Empowerment</a>
          <a href="#">Disaster Response</a>
        </div>

        <div className="footer-col">
          <h3>CAMPAIGNS</h3>
          <a href="#">Shiksha Na Ruke</a>
          <a href="#">Health Cannot Wait</a>
          <a href="#">She Can Fly</a>
          <a href="#">Swabhiman</a>
          <a href="#">Tayyari Kal Ki</a>
        </div>

        <div className="footer-col">
          <h3>GET INVOLVED</h3>
          <a href="#">Individual Support</a>
          <a href="#">Corporate Partnerships</a>
          <a href="#">Volunteer</a>
          <a href="#">School Partnerships</a>
          <a href="#">Careers</a>
        </div>

        <div className="footer-col">
          <h3>RESOURCE CENTRE</h3>
          <a href="#">Annual Report</a>
          <a href="#">Newsletter</a>
          <a href="#">Stories of Change</a>
          <a href="#">The Smile Blog</a>
          <a href="#">Films</a>
        </div>
      </div>

      <hr className="footer-line" />

      <div className="footer-contact">
        <p className="footer-name">Smile Foundation</p>
        <p>
          161 B/4, 3rd Floor, Gulmohar House, Yusuf Sarai Community Centre  
          New Delhi - 110049 Delhi, India
        </p>
        <p>
          Contact Us: Tel: +91-11-43123700 |  
          E-mail: info@smilefoundationindia.org
        </p>

        <div className="footer-socials">
          <FaFacebookF />
          <FaTwitter />
          <FaYoutube />
          <FaInstagram />
          <FaLinkedinIn />
        </div>
      </div>

      <div className="footer-newsletter">
        <h3>Subscribe to Our Newsletter</h3>

        <div className="footer-inputs">
          <input type="text" placeholder="Name" />
          <input type="email" placeholder="Enter Your Email" />
        </div>

        <button className="subscribe-btn">SUBSCRIBE</button>
      </div>

    </footer>
  );
};

export default Footer;
