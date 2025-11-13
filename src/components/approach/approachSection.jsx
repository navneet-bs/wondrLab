import React, { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./approachSection.css";
// 
import cloud1 from "../../../assets/images/parallax-cloud.svg";
import cloud2 from "../../../assets/images/parallax-cloud-2.svg";
import cloud3 from "../../../assets/images/parallax-cloud-3.svg";

gsap.registerPlugin(ScrollTrigger);

const StickyParallax = () => {
  useEffect(() => {
    const container = document.querySelector(".panel-container");
    const panels = gsap.utils.toArray(".panel");

    // total scroll distance = height of container (so all end together)
    const containerHeight = container.scrollHeight;

    // First panel — sticks at 20%
    ScrollTrigger.create({
      trigger: panels[0],
      start: "top 30%",
      endTrigger: container,      // all use the same end reference
      end: "bottom bottom",       // they end when the container ends
      pin: true,
      pinSpacing: false,
      scrub: true,
    });

    // Second panel — sticks at 40%
    ScrollTrigger.create({
      trigger: panels[1],
      start: "top 31%",
      endTrigger: container,
      end: "bottom bottom",
      pin: true,
      pinSpacing: false,
      scrub: true,
    });

    // Third panel — sticks at 60%
    ScrollTrigger.create({
      trigger: panels[2],
      start: "top 35%",
      endTrigger: panels[2],
      end: "bottom bottom",
      pin: true,
      pinSpacing: false,
      scrub: true,
    });

    // ✅ Cleanup on unmount
    return () => {
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, []);

  return (
    <div className="panel-container">
      <section className="panel panel-1">
        <img src={cloud1} alt="Cloud 1" />
         <div className="panel-content">
          <div className="tag">Our Approach</div>
          <h2>Awareness that sparks curiosity</h2>
          <p>
            Through immersive storytelling, precision media, and intelligent targeting, 
            brands begin to glow in the minds of audiences. The first spark is carefully lit, 
            drawing people in with a sense of wonder and possibility.
          </p>
        </div>
      </section>

      <section className="panel panel-2">
        <img src={cloud2} alt="Cloud 2" />
        <div className="panel-content">
          <div className="tag">Our Approach</div>
          <h2>Awareness that sparks curiosity</h2>
          <p>
            Through immersive storytelling, precision media, and intelligent targeting, 
            brands begin to glow in the minds of audiences. The first spark is carefully lit, 
            drawing people in with a sense of wonder and possibility.
          </p>
        </div>
      </section>

      <section className="panel panel-3">
        <img src={cloud3} alt="Cloud 3" />
        <div className="panel-content">
          <div className="tag">Our Approach</div>
          <h2>Awareness that sparks curiosity</h2>
          <p>
            Through immersive storytelling, precision media, and intelligent targeting, 
            brands begin to glow in the minds of audiences. The first spark is carefully lit, 
            drawing people in with a sense of wonder and possibility.
          </p>
        </div>
      </section>
    </div>
  );
};

export default StickyParallax;
