import React from "react";
import "./Footer.css";
import wondrLabLogo from "../../../assets/images/Wondrlab.png";
import facebookIcon from "../../../assets/icons/Facebook.png"
import XIcon from "../../../assets/icons/X.png"
import LinkedinIcon from "../../../assets/icons/LinkedIn.png"
import InstagramIcon from "../../../assets/icons/Instagram.png"
import YoutubeIcon from "../../../assets/icons/YouTube.png"

import mountainImage from "../../../assets/images/mountain.png";



const Footer = () => {
  return (
    <footer className="footer">

       <div className="mountain-img">
        <img src={mountainImage} alt="" />
       </div>
       <div className="footer-wrapper">
      <div className="footer-container">
        {/* Left Section */}
        <div className="footer-left-part">
        <div className="footer-left">
          <img src={wondrLabLogo} alt="Logo" className="footer-logo" />
          <p className="tagline">Platform-First Global<br />Digital Network.</p>
        </div>

        {/* Navigation */}
        <div className="footer-nav">
          <h4>Wondrlab</h4>
          <ul className="footer-nav-list">
            <li>Our Platforms</li>
            <li>Our Companies</li>
            <li>Work</li>
            <li>Team</li>
            <li>Insights</li>
            <li>Careers</li>
            <li>Contact</li>
          </ul>
        </div>
        </div>

        <div className="headquater-info">        {/* Mumbai HQ */}
        <div className="footer-block">
          <h4>Mumbai HQ</h4>
          <p>Pinnacle Corporate Park, A-601, 6th Floor,<br />
            BKC CST Link Road, Kolivery Village, MMRDA Area,<br />
            Bandra Kurla Complex, Bandra East, Mumbai,<br />
            Maharashtra 400051, India
          </p>
        </div>

        {/* United States HQ */}
        <div className="footer-block">
          <h4>United States HQ</h4>
          <p>Navigant Cymetrix Corporation<br />
            2875 Michelle Drive, Suite 250<br />
            Irvine, CA 92606, USA
          </p>
        </div>

        {/* Dubai HQ */}
        <div className="footer-block">
          <h4>Dubai HQ</h4>
          <p>Spacetime, Desein House,<br />
            2nd Floor, Savitri Cinema Complex,<br />
            Greater Kailash 2, New Delhi 110048
          </p>
        </div>

        {/* Poland HQ */}
        <div className="footer-block">
          <h4>Poland HQ</h4>
          <p>WebTalk sp. z o.o.<br />
            Avenue Prymasa Tysiaclecia 48A<br />
            01-242 Warsaw, Poland
          </p>
        </div>
      </div>

</div>


      {/* Bottom Row */}
      <div className="footer-bottom">
        <a className="privacy">Privacy Policy</a>
        <p className="copyright">© 2025 Wondrlab Private Limited • All Rights Reserved</p>
        <div className="footer-icons">
          <img src={YoutubeIcon} alt="icon" />
          <img src={LinkedinIcon} alt="icon" />
          <img src={InstagramIcon} alt="icon" />
          <img src={facebookIcon} alt="icon" />
          <img src={XIcon} alt="icon" />
         
        </div>
      </div>
      </div>
    </footer>
  );
};

export default Footer;
