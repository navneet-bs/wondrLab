import React, { useEffect, useRef } from "react";
import "./tunnelSection.css";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import backShadow from "../../../assets/images/back_shadow.svg";
import playButton from "../../../assets/images/play_button.svg";



gsap.registerPlugin(ScrollTrigger);

const TunnelSection = () => {
  const glowRef = useRef(null);
  const blobRef = useRef(null);

  const data=[
        {
          "image": "../../../assets/images/pic.svg",
          "style": "../../../assets/images/2dots.svg",
          "company_logo": "../../../assets/images/opa_loho.png",
          "description": "A clean and minimal design showcasing the company's modern aesthetic."
        },
        {
          "image": "../../../assets/images/pic.svg",
          "style": "../../../assets/images/birds.svg",
          "company_logo": "../../../assets/images/opa_loho.png",
          "description": "A clean and minimal design showcasing the company's modern aesthetic."
        },
        {
          "image": "../../../assets/images/pic.svg",
          "style": "../../../assets/images/2dots.svg",
          "company_logo": "../../../assets/images/opa_loho.png",
          "description": "A clean and minimal design showcasing the company's modern aesthetic."
        },
        {
          "image": "../../../assets/images/pic.svg",
          "style": "../../../assets/images/birds.svg",
          "company_logo": "../../../assets/images/opa_loho.png",
          "description": "A clean and minimal design showcasing the company's modern aesthetic."
        }
      ]


  useEffect(() => {
    // ---- 1️⃣ Handle glow + blob reveal ----



    const handleGlow = () => {
      const tl = gsap.timeline();

        tl.to(glowRef.current, {
          opacity: 1,
          scale: 1.2,
          duration: 0.5,
          ease: "power2.out",
        })
          .to(glowRef.current, {
            scale: 1.35,
            boxShadow: "0 0 160px 80px rgba(0, 170, 255, 0.8)",
            duration: 0.4,
            ease: "power1.inOut",
            // repeat: 4,
            yoyo: true,
          })
          .to(glowRef.current, {
            opacity: 0,
            scale: 0.4,
            duration: 1,
            ease: "power3.out",
          })
          // Reveal blob inside jar
          .to(
            blobRef.current,
            {
              opacity: 1,
              scale: 1.1,
              duration: 1.5,
              ease: "elastic.out(1, 0.5)",
            },
            "-=0.6"
          )
          // ✅ Trigger scroll animation setup after blob appears
          .add(() => initScrollFall());
      };

      // ---- 2️⃣ Scroll-triggered fall ----
      const initScrollFall = () => {
        gsap.to(blobRef.current, {
          y: 500, // distance to fall
          ease: "none",
          scrollTrigger: {
            trigger: blobRef.current,
            start: "top top",   // when blob top hits viewport top
            end: "+=400",       // distance of scroll for motion
            scrub: 2,        // ties movement to scroll
            markers: true,     // set to true for debugging
          },
        });
      };

      window.addEventListener("jarGlowStart", handleGlow);
      return () => window.removeEventListener("jarGlowStart", handleGlow);
    }
    , []);

    useEffect(() => {
    gsap.utils.toArray(".showcase-card").forEach((card) => {
      const glow = card.querySelector(".showcase-info");

      // Animate pseudo-like glow using box-shadow or a CSS variable
      gsap.fromTo(
        glow,
        { "--glow-opacity": 0 },
        {
          "--glow-opacity": 1,
          duration: 0.5,
          ease: "power2.out",
          markers: true,
          scrollTrigger: {
            trigger: card,
            start: "bottom 90%",
            end: "bottom 10%",
            toggleActions: "play reverse play reverse",
          },
        }
      );
    });
  }, []);

  return (
    <div className="tunnel-section">
      <img
        className="tunnel-image"
        src="../../../assets/images/tunnel.svg"
        alt="Tunnel"
      />

      <div className="jar-image">
        <img src="../../../assets/images/jar.svg" alt="Jar" className="jar" />
        <div className="jar-glow" ref={glowRef}></div>

        {/* ✨ Blob inside jar */}
        <div ref={blobRef} className="glow-blob"></div>
      </div>

      <div className="cloud-images">
        <img src="../../../assets/images/back-cloud.svg" alt="" className="back-cloud" />
        <img src="../../../assets/images/front-cloud.svg" alt="" className="front-cloud" />

        <div className="showcase-container">
          {data.map((item, index) => (
            <div className="showcase-card" key={index}>
              <div className="showcase-image-wrapper">
                <img src={item.image} alt="Company" className="showcase-image" />
                <img src={playButton} alt="Play" className="play-button" />
                 <img src={backShadow} alt="Shadow" className="back-shadow" />
                 <img src={item.style} alt="Decoration" className="decor-style" />
              </div>

              <div className="showcase-info">
                <div className="shadow-wrapper">
                 
                  <img
                    src={item.company_logo}
                    alt="Logo"
                    className="company-logo"
                  />
                </div>
                <p className="description">{item.description}</p>
                <button className="discover-btn">Discover</button>
              </div>

              
            </div>
          ))}
    </div>
  </div>


    
</div>
  );
};

export default TunnelSection;
