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

  const data = [
    {
      image: "../../../assets/images/pic.svg",
      style: "../../../assets/images/2dots.svg",
      company_logo: "../../../assets/images/opa_loho.png",
      description: "A clean and minimal design showcasing the company's modern aesthetic.",
    },
    {
      image: "../../../assets/images/pic.svg",
      style: "../../../assets/images/birds.svg",
      company_logo: "../../../assets/images/opa_loho.png",
      description: "A clean and minimal design showcasing the company's modern aesthetic.",
    },
    {
      image: "../../../assets/images/pic.svg",
      style: "../../../assets/images/2dots.svg",
      company_logo: "../../../assets/images/opa_loho.png",
      description: "A clean and minimal design showcasing the company's modern aesthetic.",
    },
    {
      image: "../../../assets/images/pic.svg",
      style: "../../../assets/images/birds.svg",
      company_logo: "../../../assets/images/opa_loho.png",
      description: "A clean and minimal design showcasing the company's modern aesthetic.",
    },
  ];

  useEffect(() => {
    const handleGlow = () => {
      const tl = gsap.timeline();

      tl.to(glowRef.current, {
        opacity: 1,
        scale: 0.6,
        duration: 0.5,
        ease: "power2.out",
      })
        .to(glowRef.current, {
          scale: 0.8,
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
        .to(
          blobRef.current,
          {
            opacity: 1,
            scale: 0.8,
            // duration: 1.5,
            ease: "elastic.out(1, 0.5)",
          },
          "-=0.6"
        )
        .add(() => initScrollFall());
    };

    const initScrollFall = () => {
      // Calculate responsive fall distance based on viewport
      const getFallDistance = () => {
        const vw = window.innerWidth;
        if (vw <= 480) return 300;
        if (vw <= 768) return 400;
        if (vw <= 1024) return 950;
        return 1500;
      };

      gsap.to(blobRef.current, {
        y: getFallDistance(),
        ease: "none",
        scrollTrigger: {
          trigger: blobRef.current,
          start: "top top",
          end: () => `+=${window.innerHeight * 0.4}`,
          scrub: 1,
          markers: false,
          invalidateOnRefresh: true,
        },
      });
    };

    window.addEventListener("jarGlowStart", handleGlow);
    
    // Handle window resize
    const handleResize = () => {
      ScrollTrigger.refresh();
    };
    
    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("jarGlowStart", handleGlow);
      window.removeEventListener("resize", handleResize);
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    };
  }, []);

  useEffect(() => {
    gsap.utils.toArray(".showcase-card").forEach((card) => {
      const glow = card.querySelector(".showcase-info");

      gsap.fromTo(
        glow,
        { "--glow-opacity": 0 },
        {
          "--glow-opacity": 1.4,
          duration: 0.5,
          ease: "power2.out",
          scrollTrigger: {
            trigger: card,
            start: "top 80%",
            end: "bottom 20%",
            toggleActions: "play reverse play reverse",
            markers: false,
            invalidateOnRefresh: true,
          },
        }
      );
    });

    return () => {
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    };
  }, []);

  return (
    <div className="tunnel-section">
      <img
        className="tunnel-image"
        src="../../../assets/images/tunnel.svg"
        alt="Tunnel"
      />

      <div className="jar-image">
        <div className="jar">
          <img src="../../../assets/images/jar.svg" alt="Jar" style={{ width: '100%', display: 'block' }} />
          <div className="jar-glow" ref={glowRef}></div>
          <div ref={blobRef} className="glow-blob"></div>
        </div>
      </div>

      <div className="cloud-images">
        <img
          src="../../../assets/images/back-cloud.svg"
          alt=""
          className="back-cloud"
        />
        <img
          src="../../../assets/images/front-cloud.svg"
          alt=""
          className="front-cloud"
        />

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