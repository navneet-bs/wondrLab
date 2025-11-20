import React from "react";
import "./collectiveSection.css";
import backgroundImage from "../../../assets/images/Rectangle 2.svg";

const CollectiveSection = () => {
  return (
    <section className="collective-section">
      {/* Background Layer */}
      <div className="collective-background">
        <img src={backgroundImage} alt="Collective Background" className="background-image" />
      </div>

      {/* Content Container */}
      <div className="collective-content">
        {/* Add your content here */}
      </div>
    </section>
  );
};

export default CollectiveSection;

