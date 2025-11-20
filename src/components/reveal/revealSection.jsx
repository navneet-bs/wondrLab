import React, { useEffect, useRef } from "react";
import "./revealSection.css";
import backgroundLayer from "../../../assets/images/Layer 9.svg";
import crystalBall from "../../../assets/images/Group 15.svg";
import playButton from "../../../assets/images/play_button.svg";
import buttonIcon from "../../../assets/images/Icon.svg";
import starOverlay from "../../../assets/images/star magic.svg";

const RevealSection = () => {
  const sectionRef = useRef(null);
  const backgroundRef = useRef(null);
  const starOverlayRef = useRef(null);
  const crystalBallRef = useRef(null);

  const handlePlayClick = () => {
    // Navigate to Works page - update this route as needed
    window.location.href = "/works";
  };

  const handleDiscoverClick = () => {
    // Navigate to Works page - update this route as needed
    window.location.href = "/works";
  };

  useEffect(() => {
    let rafId = null;

    const updateParallax = () => {
      if (!sectionRef.current) return;

      const rect = sectionRef.current.getBoundingClientRect();
      const windowHeight = window.innerHeight || 1;
      const midpoint = rect.top + rect.height / 2 - windowHeight / 2;
      const normalized = midpoint / windowHeight;

      const backgroundOffset = normalized * -30; // slower movement
      const starOffset = normalized * -45; // slightly faster
      const ballOffset = normalized * 60; // moves opposite direction

      if (backgroundRef.current) {
        backgroundRef.current.style.setProperty(
          "--parallax-offset",
          `${backgroundOffset}px`
        );
      }

      if (starOverlayRef.current) {
        starOverlayRef.current.style.setProperty(
          "--parallax-offset",
          `${starOffset}px`
        );
      }

      if (crystalBallRef.current) {
        crystalBallRef.current.style.setProperty(
          "--parallax-ball-offset",
          `${ballOffset}px`
        );
      }
    };

    const onScroll = () => {
      if (rafId !== null) return;
      rafId = window.requestAnimationFrame(() => {
        updateParallax();
        rafId = null;
      });
    };

    updateParallax();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", updateParallax);

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", updateParallax);
      if (rafId) {
        window.cancelAnimationFrame(rafId);
      }
    };
  }, []);

  return (
    <section
      className="reveal-section"
      ref={sectionRef}
    >
      {/* Background Layer */}
      <div className="reveal-background" ref={backgroundRef}>
        <img src={backgroundLayer} alt="Cosmic Background" className="background-image" />
        <img
          src={starOverlay}
          alt="Star overlay"
          className="star-overlay"
          ref={starOverlayRef}
        />
      </div>

      {/* Content Container */}
      <div className="reveal-content">
        {/* Text Content */}
        <div className="reveal-text">
          <h1 className="reveal-title">Reveal the Magic</h1>
          <h2 className="reveal-subtitle">Step into the stories we've brought to life</h2>
          
          {/* Discover Button */}
          <button className="discover-button" onClick={handleDiscoverClick}>
            <img src={buttonIcon} alt="Discover" className="discover-icon" />
            <span>Click to discover</span>
          </button>
        </div>
      </div>

      {/* Crystal Ball Container */}
      <div className="crystal-ball-container" ref={crystalBallRef}>
        <img src={crystalBall} alt="Crystal Ball" className="crystal-ball" />
        
        {/* Play Button Overlay */}
        <button className="play-button-overlay" onClick={handlePlayClick}>
          <img src={playButton} alt="Play" className="play-icon" />
        </button>
      </div>
    </section>
  );
};

export default RevealSection;

