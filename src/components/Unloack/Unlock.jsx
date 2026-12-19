import React from "react";
import "./Unlock.css";
import image from "./img.svg";

const Unlock = () => {
  return (
    <div className="unlock">
      <img src={image} alt="Unlock" />
      <div className="right-content">
        <div className="texts">
          <h2>
            The unseen of spending three <br />
            years at Pixelgrade
          </h2>
          <p>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed sit
            amet justo ipsum. Sed accumsan quam vitae est varius fringilla.
            Pellentesque placerat vestibulum lorem sed porta. Nullam mattis
            tristique iaculis. Nullam pulvinar sit amet risus pretium auctor.
            Etiam quis massa pulvinar, aliquam quam vitae, tempus sem. Donec
            elementum pulvinar odio.
          </p>
        </div>
        <button>Learn More</button>
      </div>
    </div>
  );
};

export default Unlock;
