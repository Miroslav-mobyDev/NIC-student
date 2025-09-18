import React from "react";


const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer__container">
        
        <div className="footer__top">
          
          <div className="footer__brand">
            <img src="./Logo1.png" alt="DiveSea Logo" className="footer__logo" />
            
          </div>

          
          <nav className="footer__nav">
            <a href="#" className="footer__link">Privacy Policy</a>
            <a href="#" className="footer__link">Terms & Conditions</a>
            <a href="#" className="footer__link">About Us</a>
            <a href="#" className="footer__link">Contact</a>
          </nav>
        </div>

        
        <div className="footer__bottom">
          
          <p className="footer__copy">© 2023 EATLY. All Rights Reserved.</p>

          
          <div className="footer__social">
            <img src="footer1.svg" alt="instagram" />
            <img src="footer2.svg" alt="linkedin" />
            <img src="footer3.svg" alt="facebook" />
            <img src="footer4.svg" alt="twitter" />
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
