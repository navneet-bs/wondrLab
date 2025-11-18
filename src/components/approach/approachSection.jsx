import React, { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./approachSection.css";
// 
import cloud1 from "../../../assets/images/parallax-cloud.svg";
import cloud2 from "../../../assets/images/parallax-cloud-2.svg";
import cloud3 from "../../../assets/images/parallax-cloud-3.svg";
import mountainCrack from "../../../assets/images/mountain-crack.svg"



gsap.registerPlugin(ScrollTrigger);

const StickyParallax = () => {
  useEffect(() => {
    const container = document.querySelector(".panel-container");
    const panels = gsap.utils.toArray(".panel");
    const mountain = document.querySelector(".mountain-crack");

    if (!container || !panels.length || !mountain) return;

    // Set initial states - panels start behind landscape
    gsap.set(panels[0], { 
      opacity: 1,
      scale: 1,
      zIndex: 1 // L1 in back
    });
    
    gsap.set(panels[1], { 
      opacity: 0,
      scale: 0.98,
      zIndex: 2 // L2
    });
    
    gsap.set(panels[2], { 
      opacity: 0,
      scale: 0.98,
      zIndex: 3 // L3
    });

    // Landscape layer stays in front
    gsap.set(mountain, { zIndex: 10 });

    // L1 (Panel 1) - Sticks at top 30%, visible from start
    const l1Trigger = ScrollTrigger.create({
      trigger: panels[0],
      start: "top 30%",
      endTrigger: container,
      end: "bottom bottom",
      pin: true,
      pinSpacing: false,
      scrub: 1,
    });

    // L2 (Panel 2) - Appears when scrolling, overlaps L1
    // Trigger when L2's top reaches 30% (same as L1's sticky point)
    const l2Trigger = ScrollTrigger.create({
      trigger: panels[1],
      start: "top 30%",
      endTrigger: container,
      end: "bottom bottom",
      pin: true,
      pinSpacing: false,
      scrub: 1,
      onEnter: () => {
        // L2 appears from behind landscape, overlaps L1
        gsap.to(panels[1], {
          opacity: 1,
          scale: 1,
          duration: 0.8,
          ease: "power2.out"
        });
      },
      onLeaveBack: () => {
        gsap.to(panels[1], {
          opacity: 0,
          scale: 0.98,
          duration: 0.5,
          ease: "power2.in"
        });
      }
    });

    // L3 (Panel 3) - Appears when L2 is pinned, overlaps L2
    const l3Trigger = ScrollTrigger.create({
      trigger: panels[2],
      start: "top 30%",
      endTrigger: container,
      end: "bottom bottom",
      pin: true,
      pinSpacing: false,
      scrub: 1,
      onEnter: () => {
        // L3 appears from behind landscape, overlaps L2
        gsap.to(panels[2], {
          opacity: 1,
          scale: 1,
          duration: 0.8,
          ease: "power2.out"
        });
      },
      onLeaveBack: () => {
        gsap.to(panels[2], {
          opacity: 0,
          scale: 0.98,
          duration: 0.5,
          ease: "power2.in"
        });
      }
    });

    // Smooth parallax effect for images during scroll
    panels.forEach((panel, index) => {
      const img = panel.querySelector("img");
      if (img) {
        // Different parallax speeds for depth effect
        const parallaxSpeed = (index + 1) * 80;
        gsap.to(img, {
          y: -parallaxSpeed,
          ease: "none",
          scrollTrigger: {
            trigger: panel,
            start: "top 30%",
            endTrigger: container,
            end: "bottom bottom",
            scrub: 1.2,
          },
        });
      }
    });

    // ✅ Cleanup on unmount
    return () => {
      ScrollTrigger.getAll().forEach((trigger) => {
        if (trigger.vars?.trigger === container || 
            panels.includes(trigger.vars?.trigger)) {
          trigger.kill();
        }
      });
    };
  }, []);

  return (
    <div className="panel-container">
      <section className="panel panel-1">
        <img src={cloud1} alt="Cloud 1" />
        <div className="panel-content">
        <div className="label-pill">Our Approach</div>
        <h2>Conversion that completes the spell</h2>
        <p>
          At the moment of decision, every element aligns. Seamless interactions,
          guided paths, and data-powered precision lead audiences from inspiration
          to action, turning meaningful engagement into measurable impact.
        </p>
      </div>

      </section>

      <section className="panel panel-2">
        <img src={cloud2} alt="Cloud 2" />
        <div className="panel-content">
        <div className="label-pill">Our Approach</div>
        <h2>Conversion that completes the spell</h2>
        <p>
          At the moment of decision, every element aligns. Seamless interactions,
          guided paths, and data-powered precision lead audiences from inspiration
          to action, turning meaningful engagement into measurable impact.
        </p>
      </div>

      </section>

      <section className="panel panel-3">
        <img src={cloud3} alt="Cloud 3" />
       <div className="panel-content">
        <div className="label-pill">Our Approach</div>
        <h2>Conversion that completes the spell</h2>
        <p>
          At the moment of decision, every element aligns. Seamless interactions,
          guided paths, and data-powered precision lead audiences from inspiration
          to action, turning meaningful engagement into measurable impact.
        </p>
      </div>

      </section>


      <div className="mountain-crack">

      <img src={mountainCrack} alt="" />

      </div>
  
    </div>
  );
};

export default StickyParallax;


