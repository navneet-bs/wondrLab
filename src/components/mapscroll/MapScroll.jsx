import React, { useEffect, useRef } from "react";
import "./MapScroll.css";

import mapImage from "../../../assets/images/mapImage.svg";
import rightFootPrint from "../../../assets/images/Footprint Right.png";
import leftFootPrint from "../../../assets/images/Footprint Left.png";

const MapScroll = () => {
  const pathRef = useRef(null);
  const stepsContainerRef = useRef(null);
  const svgRef = useRef(null);
  const listenersRef = useRef([]);

  useEffect(() => {
    const path = pathRef.current;
    const container = stepsContainerRef.current;
    const svg = svgRef.current;

    if (!path || !container || !svg) return;

    const pathLength = path.getTotalLength();
    const numberOfSteps = 40;

    // Get SVG dimensions and viewBox
    const svgRect = svg.getBoundingClientRect();
    const viewBox = svg.viewBox.baseVal;
    
    // Calculate scale from viewBox to actual rendered size
    const scaleX = svgRect.width / viewBox.width;
    const scaleY = svgRect.height / viewBox.height;

    container.innerHTML = "";
    listenersRef.current = [];

    for (let i = 0; i <= numberOfSteps; i++) {
      const pct = (i / numberOfSteps) * 0.9;
      const safePct = Math.min(pct, 1);
      const point = path.getPointAtLength(pathLength * safePct);

      const step = document.createElement("img");
      step.src = i % 2 === 0 ? leftFootPrint : rightFootPrint;
      step.className = "footstep";

      // Convert SVG coordinates to screen coordinates
      step.style.left = point.x * scaleX + "px";
      step.style.top = point.y * scaleY + "px";

      // Calculate rotation angle
      const nextPoint = path.getPointAtLength(
        pathLength * Math.min(safePct + 1 / numberOfSteps, 1)
      );
      const dx = nextPoint.x - point.x;
      const dy = nextPoint.y - point.y;
      const angle = Math.atan2(dy, dx) * (180 / Math.PI);

      step.style.transform = `translate(-50%, -50%) rotate(${angle}deg)`;
      step.style.opacity = 0;

      container.appendChild(step);

      // Scroll Animation
      const startScroll = i * 60;
      const handleScroll = () => {
        const scrollPos = window.scrollY;
        const scrollArea = document.querySelector(".scroll-area");
        const top = scrollArea.offsetTop;

        const relativeScroll = scrollPos - top;

        if (relativeScroll >= startScroll && relativeScroll <= startScroll + 200) {
          step.style.opacity = (relativeScroll - startScroll) / 200;
        } else if (relativeScroll > startScroll + 200) {
          step.style.opacity = 1;
        } else {
          step.style.opacity = 0;
        }
      };

      listenersRef.current.push(handleScroll);
      window.addEventListener("scroll", handleScroll);
    }

    // Handle window resize to recalculate positions
    const handleResize = () => {
      const svgRect = svg.getBoundingClientRect();
      const scaleX = svgRect.width / viewBox.width;
      const scaleY = svgRect.height / viewBox.height;

      const steps = container.querySelectorAll(".footstep");
      steps.forEach((step, i) => {
        const pct = (i / numberOfSteps) * 0.9;
        const safePct = Math.min(pct, 1);
        const point = path.getPointAtLength(pathLength * safePct);

        step.style.left = point.x * scaleX + "px";
        step.style.top = point.y * scaleY + "px";
      });
    };

    window.addEventListener("resize", handleResize);

    return () => {
      listenersRef.current.forEach((fn) => {
        window.removeEventListener("scroll", fn);
      });
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return (
    <div className="map-section">
      {/* FIXED MAP */}
      <div className="map-image">
        <img src={mapImage} alt="map" />
      </div>

      {/* SCROLL AREA FOR ANIMATION */}
      <div className="scroll-area">
      
        <div className="footsteps-container" ref={stepsContainerRef}></div>

        <svg
        ref={svgRef}
        className="path-svg"
        width="100%"
        height="100%"
        viewBox="0 0 1126 717"
      >

          <path
            ref={pathRef}
            d="M0 0.5H11.5L29 4.5L40.5 6L55 9.5L67.5 13L77 17L87.5 20.5L99.5 24L109 28C109.667 27.6667 112.3 27.8 117.5 31C122.7 34.2 128 37.3333 130 38.5L140 43L147 46.5L156.5 52L163.5 56.5L170 61L175.5 64.5L181 69L186.5 73.5L191.5 78L203.5 89L208.5 94L214 100L237 125L245 132.5L248.5 136.5L253 141.5L259 147.5L265 153.5L273 160L283.5 169L293.5 176.5L301.5 181C301.833 180.833 303.7 181.5 308.5 185.5C313.3 189.5 319.167 193.5 321.5 195L329 199L339.5 206.5L350 212L360.5 218L379.5 226.5L391 232L406 237L415.5 239.5L425.5 242L446 248.5L462 253.5L483 258.5L510.5 263.5L529 270L545.5 274.5L561.5 277L577 281L609.5 292L626.5 302C624.833 301.833 624.8 303.2 638 310C651.2 316.8 664.167 324.167 669 327L688 338.5L704 351.5L720.5 365L734 377L743.5 384L755 398.5L763.5 410L776 420L789 433.5L807 449.5L825.5 460L848 473L870.5 483L894.5 492.5L914.5 497.5L938 508L954.5 516C953.833 515.167 956.2 515.4 971 523C985.8 530.6 1003.83 540.167 1011 544C1011.17 543 1015.8 544.3 1033 557.5C1050.2 570.7 1067.83 586.667 1074.5 593L1090.5 613.5L1101 632L1113.5 652L1118.5 672.5L1125 693.5V708.5V717"
            stroke="transparent"
            fill="none"
          />
        </svg>

      </div>
    </div>
  );
};

export default MapScroll;