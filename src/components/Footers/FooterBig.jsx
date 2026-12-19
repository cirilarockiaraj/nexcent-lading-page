import React from "react";
import logo from "../../assets/Logo-light.svg";
import './Footer.css'

const FooterBig = () => {
  const icons = [
    "fa-brands fa-instagram",
    "fa-solid fa-basketball",
    "fa-brands fa-twitter",
    "fa-brands fa-youtube",
  ];
  const data = {
    Company: ["About Us", "Blog", "Contact Us", "Pricing", "Testimonials"],
    Support: [
      "Help center",
      "Terms of service",
      "Legal",
      "Privacy policy",
      "Status",
    ],
  };
  return (
    <div className="footer-big">
      <div className="footer-left">
        <img src={logo} alt="Footer Logo" />
        <p>Copyright © 2020 Landify UI Kit. <br/>All rights reserved</p>
        <div className="footer-icons">
          {icons.map((icon, index) => (
            <i className={icon} key={index}></i>
          ))}
        </div>
      </div>
      <div className="footer-right">
        {Object.keys(data).map((key, ind) => (
          <div className="footer-card" key={ind}>
            <h3>{key}</h3>
            <ul>
              {data[key].map((list, index) => (
                <li key={index}>{list}</li>
              ))}
            </ul>
          </div>
        ))}
        <div className="footer-card">
            <h3>Stay up to date</h3>
            <div className="input">
                <input type="email" name="email" placeholder="Your email address" />
                <i className="fa-regular fa-paper-plane"></i>
            </div>
        </div>
      </div>
    </div>
  );
};

export default FooterBig;
