import React from "react";
import image1 from "./assets/image1.svg";
import image2 from "./assets/image2.svg";
import image3 from "./assets/image3.svg";
import UpdateCard from "./UpdateCard";
import "./Updates.css";

const Updates = () => {
  const cards = [
    {
      id: 1,
      image: image1,
      description: "Creating Streamlined Safeguarding Processes with OneRen",
    },
    {
      id: 2,
      image: image2,
      description:
        "What are your safeguarding responsibilities and how can you manage them?",
    },
    {
      id: 3,
      image: image3,
      description: "Revamping the Membership Model with Triathlon Australia",
    },
  ];
  return (
    <div className="updates">
      <div className="update-head">
        <h2>Caring is the new marketing</h2>
        <p>
          The Nextcent blog is the best place to read about the latest
          membership insights, trends and more. See who's joining the community,
          read about how our community are increasing their membership income
          and lot's more.​
        </p>
      </div>
      <div className="cards">
        {cards.map((card) => (
          <UpdateCard key={card.id} content={card} />
        ))}
      </div>
    </div>
  );
};

export default Updates;
