import React, { useEffect, useRef } from 'react';
import Sphere from '../components/Sphere';
import '../styles/Home.css';

const Home = () => {
  return (
    <div className="home-container">
      <div className="content-wrapper">
        <div className="text-section">
          <p className="main-text">
            <span className="brand-name">OpenPurpose®</span> is a private club for the world's top
            designers. Founders join <span className="brand-abbr">OP®</span> to collaborate with them
            on their next brand, website or product. The process is
            simple. Rates are standardized. The results are
            consistent. Take a look yourself. Click below.
          </p>
        </div>

        <div className="sphere-section">
          <Sphere />
        </div>

        <div className="footer-nav">
          <a href="#join" className="nav-link">JOIN</a>
          <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="nav-link">IG</a>
          <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="nav-link">X</a>
          <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" className="nav-link">YT</a>
          <a href="#login" className="nav-link">LOGIN</a>
        </div>
      </div>
    </div>
  );
};

export default Home;
