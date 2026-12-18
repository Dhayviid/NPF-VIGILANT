import { Link } from "react-router-dom";
import {
  FaFacebookF,
  FaInstagram,
  FaXTwitter,
  FaYoutube,
} from "react-icons/fa6";
import logo from "../../assets/images/v-logo.svg";

const socialIcons = [
  { label: "Facebook", Icon: FaFacebookF },
  { label: "Instagram", Icon: FaInstagram },
  { label: "X", Icon: FaXTwitter },
  { label: "YouTube", Icon: FaYoutube },
];

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="section-shell footer-main">
        <Link to="/" className="footer-brand" aria-label="NPFVigilant home">
          <img src={logo} alt="Npf vigilant logo" />
        </Link>
        <div className="footer-column">
          <h2>Platform</h2>
          <Link to="/quick-report">Report</Link>
          <Link to="/how-it-works">How it works</Link>
          <Link to="/faq">FAQs</Link>
          <Link to="/contact">Support</Link>
        </div>
        <div className="footer-column">
          <h2>Company</h2>
          <Link to="/about">About</Link>
          <Link to="/#about">Mission</Link>
          <Link to="/about">Team</Link>
          <Link to="/contact">Contact</Link>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="section-shell footer-bottom-inner">
          <span>
            &copy; {new Date().getFullYear()} NPF-Vigilant. All rights reserved.
          </span>
          <div className="footer-legal" aria-label="Legal information">
            <span>Privacy policy</span>
            <span>Terms of service</span>
            <span>Cookies</span>
          </div>
          <div className="footer-socials" aria-label="Social media">
            {socialIcons.map(({ label, Icon }) => (
              <span key={label} role="img" aria-label={label}>
                <Icon aria-hidden="true" />
              </span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
