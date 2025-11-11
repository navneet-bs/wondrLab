import React, { useEffect } from "react";
import "./aboutSection.css";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const AboutSection = ({ visible }) => {
  useEffect(() => {
    const fallTimeline = gsap.timeline({
      scrollTrigger: {
        trigger: ".spell-section",
        start: "top 20%",
        end: "top 10%",
        markers: true,
        scrub: 3,
      },
      onComplete: () => {
        window.dispatchEvent(new Event("jarGlowStart"));
      },
    });

    const fallConfig = (x) => ({
      x,
      y: 1800,
      scale: 0.05,
      opacity: 0.2,
      rotation: gsap.utils.random(540, 720),
      transformOrigin: "50% 50%",
      ease: "power4.inOut",
    });

    fallTimeline
      .fromTo(".w", { y: 1, x: 18, scale: 1, opacity: 1 }, fallConfig(350), "0.04")
      .fromTo(".o", { y: 0, x: 0, scale: 1, opacity: 1 }, fallConfig(330), "0.04")
      .fromTo(".n", { y: 20, x: 0, scale: 1, opacity: 1 }, fallConfig(50), 0)
      .fromTo(".d", { y: 0, x: 0, scale: 1, opacity: 1 }, fallConfig(-150), 0)
      .fromTo(".r", { y: 0, x: 0, scale: 1, opacity: 1 }, fallConfig(-220), "0.04")
      .fromTo(".l", { y: 0, x: 0, scale: 1, opacity: 1 }, fallConfig(-220), 0)
      .fromTo(".a", { y: 10, x: -10, scale: 1, opacity: 1 }, fallConfig(-300), "0.04")
      .fromTo(".b", { y: 10, x: 0, scale: 1, opacity: 1 }, fallConfig(-300), "0.04")
      .fromTo(".r_", { y: -40, x: 0, scale: 1, opacity: 1 }, fallConfig(-400), "0.04");
  }, []);

  return (
    <section className={`about-section ${visible ? "visible" : ""}`}>
      <div className="about-images">
        <img
          className="base-image"
          src="../assets/images/aboutPanel.svg"
          alt="About Base"
        />
        <img
          className="overlay-image"
          src="../assets/images/hero.svg"
          alt="About Overlay"
        />
        <img
          className="decorative-image"
          src="../assets/images/lower_bg.svg"
          alt="Decorative"
        />
        <img
          className="star-image"
          src="../assets/images/star_overlay.svg"
          alt="star-layer"
        />

        <div className="butterfly butterfly-1">
          <img src="../assets/images/red_fly.svg" alt="Butterfly" />
        </div>
        <div className="butterfly butterfly-2">
          <img src="../assets/images/blue_fly.svg" alt="Butterfly" />
        </div>
      </div>

      <div className="hero-content">
        {/* <br /><br /> */}
        <h1 className="title">Welcome in magical Wondrlab</h1>
        <h3 className="subtitle">Platform-First Global Digital Network.</h3>
        <p className="description">
          Step into a realm where the ordinary dissolves. WONDRLAB orchestrates
          a symphony of content, creativity, community, data, media, and
          technology - a globally connected ecosystem that redefines what's
          possible.
        </p>
      </div>

      {/* ✨ Letter section */}
      <div className="spell-section">
        <div className="first-col">
          <img src="../assets/images/o.svg" alt="o" className="letter o" />
          <img src="../assets/images/w.svg" alt="w" className="letter w" />
        </div>
        <div className="second-col">
          <img src="../assets/images/n.svg" alt="n" className="letter1 n" />
        </div>
        <div className="third-col">
          <img src="../assets/images/d.svg" alt="d" className="letter1 d" />
        </div>
        <div className="fourth-col">
          <img src="../assets/images/r.svg" alt="r" className="letter2 r" />
          <img src="../assets/images/l.svg" alt="l" className="letter2 l" />
        </div>
        <div className="fifth-col">
          <img src="../assets/images/a.svg" alt="a" className="letter2 a" />
          <img src="../assets/images/b.svg" alt="b" className="letter2 b" />
        </div>
        <div className="sixth-col">
          <img src="../assets/images/r_.svg" className="letter2 r_" alt="r_" />
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
