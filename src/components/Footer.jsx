import { FaInstagram, FaFacebook, FaEnvelope, FaTwitter, FaLinkedin } from "react-icons/fa";
import { IoCall } from "react-icons/io5";
import "./Footer.css";
import { Link } from "react-router-dom";

const socialLinks = [
  {
    name: "Instagram",
    link: "#",
    icon: <FaInstagram />,
  },
  {
    name: "Facebook",
    link: "#",
    icon: <FaFacebook />,
  },
  {
    name: "Twitter",
    link: "#",
    icon: <FaTwitter />,
  },
  {
    name: "LinkedIn",
    link: "#",
    icon: <FaLinkedin />,
  },
];

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          {/* Brand Section */}
          <div className="footer-brand">
            <div className="brand-logo">
              <span className="brand-name">Electro<span>Mart</span></span>
            </div>
            <p>Your ultimate destination for premium electronics and smart home solutions. Experience the future of technology today.</p>
            <div className="social-icons">
              {socialLinks.map(({ name, icon }) => (
                <a key={name} href="#" target="_blank" rel="noreferrer">
                  {icon}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div className="footer-links">
            <h4>Quick Links</h4>
            <Link to="/">Home</Link>
            <Link to="/products">Shop</Link>
            <Link to="/about">About Us</Link>
            <Link to="/contact">Contact</Link>
          </div>

          {/* Policies Section */}
          <div className="footer-policies">
            <h4>Policies</h4>
            <Link to="/privacy-policy">Privacy Policy</Link>
            <Link to="/terms-and-conditions">Terms & Conditions</Link>
            <Link to="/shipping-policy">Shipping Policy</Link>
            <Link to="/cancellation-refunds">Cancellation & Refunds</Link>
          </div>

          {/* Contact Section */}
          <div className="footer-contact" >
            <h4>Contact Us</h4>
            <div className="contact-info">
              <span><FaEnvelope /> support@electromart.com</span>
              <span><IoCall /> +91 1234567890</span>
            </div>
            <div className="mt-4">
              <img
                src="https://aaradesigner.com/storage/2024/07/payments.png"
                alt="Payments"
                className="payment-img"
                style={{ filter: 'grayscale(1) brightness(2)' }}
              />
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="copyright">
          <p>© {currentYear} <strong>ElectroMart</strong>. All Rights Reserved. Powered by <strong><Link to="https://flaremindstech.com/" target="_blank" style={{ textDecoration: 'none', color: 'var(--accent)' }}>FlareMinds</Link></strong></p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;