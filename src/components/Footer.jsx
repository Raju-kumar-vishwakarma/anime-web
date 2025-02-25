import React from "react";
import { Link } from "react-router-dom";
import "./Footer.css"; // Ensure this file exists

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-content">
        <h2>Raju-Anime</h2>
        <p>Watch Latest Anime in Hindi Sub/Subtitles - HindiSubAnime</p>
      </div>
      
      <div className="footer-nav">
        {["#", "A", "B", "C", "D", "E", "F", "G", "H", "I", "J", "K", "L", "M", "N", "O", "P", "Q", "R", "S", "T", "U", "V", "W", "X", "Y", "Z"].map((letter) => (
          <Link key={letter} to={`/browse/${letter}`} className="footer-link">{letter}</Link>
        ))}
      </div>
      
      <div className="footer-links">
        <Link to="/android-app">Android APP APK</Link>
        <Link to="/credits">Credits</Link>
        <Link to="/privacy-policy">Privacy Policy</Link>
        <Link to="/contact">Contact Us</Link>
        <Link to="/dmca">DMCA</Link>
      </div>
      
      <div className="footer-disclaimer">
        <p>Raju-Anime does not store any files on its own server. We only index links from third-party services.</p>
      </div>

      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} Raju-Anime. All Rights Reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
