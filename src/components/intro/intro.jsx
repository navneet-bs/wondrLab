import React, { useEffect } from 'react';
import wMask from "../../../assets/images/w_mask.svg";
import bgImage from "../../../assets/images/bg.svg";
import './intro.css';

const IntroLoader = () => {

  return (
    <div className="intro-container">
      <div className="intro-section">
        <img src={bgImage} alt="Background" className="intro-bg" />
        <img src={wMask} alt="Mask" className="intro-mask" />
      </div>
    </div>
  );
};

export default IntroLoader;
