import React from "react";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-top">
        <a href="#" className="back-to-top" onClick={() => window.scrollTo(0, 0)}>
          Back to top
        </a>
      </div>
      <div className="footer-links">
        <div className="footer-col">
          <h3>Get to Know Us</h3>
          <a href="#">About Amazon</a>
          <a href="#">Careers</a>
          <a href="#">Press Releases</a>
          <a href="#">Amazon Science</a>
        </div>
        <div className="footer-col">
          <h3>Connect with Us</h3>
          <a href="#">Facebook</a>
          <a href="#">Twitter</a>
          <a href="#">Instagram</a>
        </div>
        <div className="footer-col">
          <h3>Make Money with Us</h3>
          <a href="#">Sell on Amazon</a>
          <a href="#">Sell under Amazon Accelerator</a>
          <a href="#">Amazon Associates</a>
          <a href="#">Fulfilment by Amazon</a>
        </div>
        <div className="footer-col">
          <h3>Let Us Help You</h3>
          <a href="#">COVID-19 and Amazon</a>
          <a href="#">Your Account</a>
          <a href="#">Returns Centre</a>
          <a href="#">100% Purchase Protection</a>
          <a href="#">Help</a>
        </div>
      </div>
      <div className="footer-bottom">
        <div className="footer-logo">
          <span className="logo-text">amazon</span>
          <span className="logo-dot">.in</span>
        </div>
        <p className="footer-copy">
          © 1996-2024, Amazon.com, Inc. or its affiliates — Clone made for
          learning purposes
        </p>
      </div>
    </footer>
  );
}

export default Footer;