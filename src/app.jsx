

import React, { useEffect, useState } from 'react';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';
import { ScrollSmoother } from 'gsap/ScrollSmoother';
import introLoader from './animations/introLoader.jsx';
import AboutSection from './components/about/aboutSection.jsx';
import TunnelSection from './components/tunnel/tunnelSection.jsx';
import ApproachSection from './components/approach/approachSection.jsx';
import IntroLoader from './components/intro/intro.jsx';
import Footer from './components/footer/Footer.jsx';
// import './app.css';

gsap.registerPlugin(ScrollTrigger, ScrollSmoother);

const App = () => {
  const [aboutVisible, setAboutVisible] = useState(true);

  useEffect(() => {
    const wrapper = document.querySelector('.smooth-wrapper');
    const content = document.querySelector('.smooth-content');
    if (!wrapper || !content) return;

    // 🌀 Locomotive-feel scroll
    ScrollSmoother.create({
      wrapper,
      content,
      smooth: 2,          // base speed; 1.5–2 is close to locomotive default
      smoothTouch: 0.1,   // small smoothing on touch devices
      normalizeScroll: true,
      // ignoreMobileResize: true,
      effects: false,
      // optional inertia tuning:
      onUpdate: self => {
        document.body.style.setProperty('--scroll', self.scrollTop);
      }
    });

    const maskAnim = new introLoader({
      canvas: document.getElementById('mask-canvas'),
      bgPath: '../assets/images/bg.svg',
      maskPath: '../assets/images/w_mask.svg',
      onComplete: () => setAboutVisible(true),
    });

    window.addEventListener('load', () => maskAnim.play());

    return () => ScrollTrigger.getAll().forEach(t => t.kill());
  }, []);

  useEffect(() => {
    if (!aboutVisible) return;

    gsap.to('#mask-canvas', {
      yPercent: 100, // subtle parallax
      ease: 'none',
      scrollTrigger: {
        trigger: '.about-section',
        start: 'top bottom',
        end: 'bottom top',
        scrub: true,
      },
    });

    gsap.to('.about-section', {
      yPercent: -50,
      ease: 'none',
      scrollTrigger: {
        trigger: '.about-section',
        start: 'top bottom',
        end: 'bottom top',
        scrub: true,
      },
    });
  }, [aboutVisible]);

  return (
    
    <div className="smooth-wrapper">
      <div className="smooth-content">
        <div className="intro">
          <canvas id="mask-canvas"></canvas>
        </div>

        {aboutVisible && <AboutSection visible={aboutVisible} />}
        
      {/* {aboutVisible? <TunnelSection/>: null}
      {aboutVisible? <ApproachSection/>: null} */}

      <TunnelSection />
      <ApproachSection/>
      <Footer/>
       {/* <TunnelSection /> */}
      {/* <ApproachSection/> */}
      {/* <IntroLoader/> */}

      </div>
    </div>
  );
};

export default App;




