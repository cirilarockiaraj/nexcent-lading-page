import React from "react";
import "./Customers.css";
import testla from "./testla.svg";
import { Link } from "react-router-dom";
const clientLogos = Object.values(
  import.meta.glob("../../assets/client-logos/*.svg", {
    eager: true,
    import: "default",
    query: "?url",
  })
);

const Customers = () => {
  const logos = [...clientLogos]
  return (
    <div className="customers">
      <img src={testla} alt="Customers" />
      <div className="customer-right">
        <p>
          Maecenas dignissim justo eget nulla rutrum molestie. Maecenas lobortis
          sem dui, vel rutrum risus tincidunt ullamcorper. Proin eu enim metus.
          Vivamus sed libero ornare, tristique quam in, gravida enim. Nullam ut
          molestie arcu, at hendrerit elit. Morbi laoreet elit at ligula
          molestie, nec molestie mi blandit. Suspendisse cursus tellus sed augue
          ultrices, quis tristique nulla sodales. Suspendisse eget lorem eu
          turpis vestibulum pretium. Suspendisse potenti. Quisque malesuada enim
          sapien, vitae placerat ante feugiat eget. Quisque vulputate odio
          neque, eget efficitur libero condimentum id. Curabitur id nibh id sem
          dignissim finibus ac sit amet magna.
        </p>
        <div className="info">
            <h4>Tim Smith</h4>
            <p>British Dragon Boat Racing Association</p>
        </div>
        <div className="logos">
            {
              logos.map((logo, index) => (
                <img src={logo} alt={`Client Logo ${index+1}`} key={index} />
              ))
            }
            <Link to="/all-customers">Meet all customers <i class="fa-solid fa-arrow-right-long"></i></Link>
        </div>
      </div>
    </div>
  );
};

export default Customers;
