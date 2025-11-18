import React, { useEffect, useLayoutEffect, useState, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import wondrlabLogo from "../../../assets/images/Wondrlab.png";
import maskSvg from "../../../assets/images/w_mask_3.svg";
import introImage from "../../../assets/images/Intro animation.svg";

import "./introLoader.css";

gsap.registerPlugin(ScrollTrigger);

const IntroLoader = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);
  const [loadingDone, setLoadingDone] = useState(false);

  const maskRef = useRef(null);
  const introRef = useRef(null);

  /* ----------------------------------------------------
      Disable scroll during loader
  ----------------------------------------------------- */
  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "auto";
    };
  }, []);

  /* ----------------------------------------------------
      Fake Loading Progress
  ----------------------------------------------------- */
  useEffect(() => {
    let interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);

          setTimeout(() => {
            setLoadingDone(true);
            onComplete && onComplete();  // remove loader from DOM
          }, 400);

          return 100;
        }
        return prev + 2;
      });
    }, 60);

    return () => clearInterval(interval);
  }, []);

  /* ----------------------------------------------------
      Mask expansion on scroll
  ----------------------------------------------------- */
  useLayoutEffect(() => {
    if (!loadingDone) return;

    const maskScale =
      window.innerWidth < 600 ? 55 :
      window.innerWidth < 1024 ? 45 : 35;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        maskRef.current,
        { scale: 1, opacity: 1 },
        {
          scale: maskScale,
          opacity: 0,
          ease: "power2.out",
          scrollTrigger: {
            trigger: introRef.current,
            start: "top top",
            end: "bottom top",
            scrub: 1.2,
          },
        }
      );
    });

    return () => ctx.revert();
  }, [loadingDone]);

  /* ----------------------------------------------------
      Logo fades during scroll
  ----------------------------------------------------- */
  useLayoutEffect(() => {
    if (!loadingDone) return;

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: introRef.current,
        start: "top top+=10",
        onEnter: () => {
          document.querySelector(".introWrapper").classList.add("scrolled");
        },
        onLeaveBack: () => {
          document.querySelector(".introWrapper").classList.remove("scrolled");
        },
      });
    });

    return () => ctx.revert();
  }, [loadingDone]);

  /* ----------------------------------------------------
      Parallax Background scroll
  ----------------------------------------------------- */
  useLayoutEffect(() => {
    if (!loadingDone) return;

    const ctx = gsap.context(() => {
      gsap.to(".introBg", {
        y: 0,
        ease: "none",
        scrollTrigger: {
          trigger: ".introWrapper",
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
    });

    return () => ctx.revert();
  }, [loadingDone]);

  /* ----------------------------------------------------
      JSX Markup
  ----------------------------------------------------- */
  return (
    <div className="introWrapper">
      {/* Logo */}
      <div className="wondrlab-logo">
        <img src={wondrlabLogo} alt="Wondrlab Logo" />
      </div>

      {/* Background */}
      <img ref={introRef} src={introImage} className="introBg" alt="intro" />

      {/* Mask */}
      <img ref={maskRef} src={maskSvg} className="maskSvg" alt="mask" />

      {/* Loading Text */}
      {!loadingDone && (
        <div className="loadingText">{progress}%</div>
      )}

      {/* Scroll Indicator */}
      {loadingDone && (
        <div className="scrollIndicator">
          <div className="mouseIcon"></div>
          <p>Scroll to continue</p>
        </div>
      )}
    </div>
  );
};

export default IntroLoader;
