import React, { useState } from "react";
import "./Hero.css";
import illustration from "../../assets/Illustration.svg";

const Hero = () => {
   const [activeDot, setActiveDot] = useState(0);
  return (
    <div className="hero-banner">
      <div className="contents">
        <div className="left-frame">
          <div className="text">
            <h1>
              Lessons and insights
              <br />
              <span>from 8 years</span>
            </h1>
            <p>
              Where to grow your business as a photographer: site or social
              media?
            </p>
          </div>
          <button>Register</button>
        </div>
        <img src={illustration} alt="illustration" />
      </div>
      <div className="nav-dots">
        {[0, 1, 2].map((index) => (
          <button
            key={index}
            className={`dot ${activeDot === index ? "active" : ""}`}
            onClick={() => setActiveDot(index)}
          />
        ))}
      </div>
    </div>
  );
};

export default Hero;
