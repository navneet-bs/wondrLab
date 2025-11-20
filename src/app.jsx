

import React, { useEffect, useState } from 'react';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';
import { ScrollSmoother } from 'gsap/ScrollSmoother';
import introLoader from './animations/introLoader.jsx';
import AboutSection from './components/about/aboutSection.jsx';
import TunnelSection from './components/tunnel/tunnelSection.jsx';
import ApproachSection from './components/approach/approachSection.jsx';
import CollectiveSection from './components/collective/collectiveSection.jsx';
import RevealSection from './components/reveal/revealSection.jsx';

import Footer from './components/footer/Footer.jsx';
import IntroLoader from './components/introLoader/introLoader.jsx';
import MapScroll from './components/mapscroll/MapScroll.jsx';
// import './app.css';

gsap.registerPlugin(ScrollTrigger, ScrollSmoother);

const App = () => {
  const [aboutVisible, setAboutVisible] = useState(true);


  return (
    
    <div className="smooth-wrapper">
      <div className="smooth-content">
      <IntroLoader/>
        {aboutVisible && <AboutSection visible={aboutVisible} />}
        
      {/* {aboutVisible? <TunnelSection/>: null}
      {aboutVisible? <ApproachSection/>: null} */}

      <TunnelSection />
      <ApproachSection/>  
      <CollectiveSection />
      <RevealSection />
      <Footer/>
       {/* <TunnelSection /> */}
      {/* <ApproachSection/> */}
      {/* <IntroLoader/> */}

      </div>
    </div>
    // <>
    
    //   <MapScroll/>
    // </>
  );
};

export default App;




