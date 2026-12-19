import React from "react";
import "./OurClient.css";
const clientLogos = Object.values(
  import.meta.glob("../../assets/client-logos/*.svg", {
    eager: true,
    import: "default",
    query: "?url",
  })
);

const OurClients = () => {
  const logos = [...clientLogos, clientLogos[2]]
  return (
    <div className="our-clients">
      <h2>Our Clients</h2>
      <p>We have been working with some Fortune 500+ clients</p>
      <div className="client-logos">
        {logos.map((logo, index) => (
          <img key={index} src={logo} alt={`Client ${index + 1}`} />
        ))}
      </div>
    </div>
  );
};

export default OurClients;
