import { Link } from "react-router-dom";
import {
  LuArrowRight,
  LuBadgeCheck,
  LuFileText,
  LuHeadphones,
  LuLockKeyhole,
  LuRefreshCw,
  LuShieldCheck,
} from "react-icons/lu";
import { FaApple, FaGooglePlay } from "react-icons/fa6";
import neff from "../assets/images/NEFF.svg";
import nibss from "../assets/images/NIBSS.svg";

const steps = [
  {
    icon: LuFileText,
    title: "Provide incident details",
    text: "Tell us about the transaction you want to report.",
  },
  {
    icon: LuRefreshCw,
    title: "Track and follow up",
    text: "Return to your report to view available updates.",
  },
  {
    icon: LuShieldCheck,
    title: "Recover your funds",
    text: "Keep relevant transaction details and evidence together.",
  },
];

const securityFeatures = [
  {
    title: "Safe And Secure",
    text: "This application is safe and secure. We protect your privacy and data.",
  },
  {
    title: "Account Safeguards",
    text: "Multi-factor authentication to prevent unauthorised access to your account.",
  },
  {
    title: "Verify Your Account",
    text: "Verify your email address, phone number and NIN to help secure your account.",
  },
];

const supportFeatures = [
  {
    icon: LuHeadphones,
    title: "24/7 Support",
    text: "Our support and engineering team are ever on standby to provide the necessary support you need.",
  },
  {
    icon: LuShieldCheck,
    title: "Account Safeguards",
    text: "Multi-factor authentication to prevent unauthorised access to your account.",
  },
  {
    icon: LuBadgeCheck,
    title: "Verify Your Account",
    text: "You will need to verify your email address, phone number and BVN to ensure your account security.",
  },
];

export function HomePage() {
  return (
    <>
      <section className="home-hero">
        <div className="section-shell">
          <div className="home-hero-copy">
            <h1>
              Report, Track, and Recover unauthorized transactions on your bank
              account
            </h1>
            <p>
              The NPFVigilant app is a digital solution created by the Nigeria
              Police ICT Department, which is committed to delivering top-notch
              digital security services to the global market.
            </p>
            <Link to="/quick-report" className="button button-primary">
              Report an Incident
            </Link>
          </div>
          <div
            className="home-hero-art media-slot"
            role="img"
            aria-label="Home page product imagery not supplied"
          />
        </div>
      </section>

      <section
        className="home-steps section-shell"
        aria-label="How NPFVigilant helps"
      >
        {steps.map(({ icon: Icon, title, text }) => (
          <article className="home-step" key={title}>
            <span className="round-icon">
              <Icon aria-hidden="true" />
            </span>
            <h2>{title}</h2>
            <p>{text}</p>
          </article>
        ))}
      </section>

      <section className="home-about section-shell" id="about">
        <div className="home-about-copy">
          <h2>About Us</h2>
          <p>
            At Vigilant Technology Ltd, we are dedicated to building innovative
            and reliable software solutions that empower businesses to thrive in
            the digital era. With expertise in custom software development,
            fintech solutions, and enterprise applications, we combine
            cutting-edge technology with deep industry knowledge to deliver
            products that are secure, scalable, and user-friendly.
          </p>
          <p>
            Our mission is simple: to help organizations transform their ideas
            into impactful digital experiences while maintaining the highest
            standards of quality and trust.
          </p>
        </div>
        <div
          className="home-about-art media-slot"
          role="img"
          aria-label="About Us image collage not supplied"
        />
      </section>

      <section className="partner-logos section-shell" aria-label="Partners">
        {[neff, nibss, neff, nibss].map((logo, index) => (
          <img
            key={`${logo}-${index}`}
            src={logo}
            alt={index % 2 === 0 ? "Nigeria Electronic Fraud Forum" : "NIBSS"}
          />
        ))}
      </section>

      <section className="home-security">
        <div className="section-shell">
          <div className="section-heading">
            <h2>
              Security to protect your bank accounts from unauthorized
              transactions
            </h2>
            <p>
              Advanced tools to help you report and track online fraud incidents
            </p>
          </div>
          <div className="security-feature-grid">
            {securityFeatures.map(({ title, text }) => (
              <article className="security-feature" key={title}>
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="home-support section-shell">
        <article className="app-download-card">
          <h2>
            Security to protect your bank accounts from unauthorized
            transactions
          </h2>
          <div className="store-badges" aria-label="App downloads">
            <span
              className=" transition-all duration-300 ease-in-out 
               hover:bg-indigo-600 hover:-translate-y-1 hover:scale-105 hover:shadow-lg cursor-pointer"
            >
              <FaApple aria-hidden="true" /> Download on the App Store
            </span>
            <span
              className=" transition-all duration-300 ease-in-out 
               hover:bg-indigo-600 hover:-translate-y-1 hover:scale-105 hover:shadow-lg cursor-pointer"
            >
              <FaGooglePlay aria-hidden="true" /> GET IT ON Google Play
            </span>
          </div>
        </article>
        <article className="support-feature support-feature-highlight">
          <LuLockKeyhole aria-hidden="true" />
          <h3>Safe And Secure</h3>
          <p>
            This application is safe and secure. We protect your privacy and
            data.
          </p>
        </article>
        {supportFeatures.map(({ icon: Icon, title, text }) => (
          <article className="support-feature" key={title}>
            <Icon aria-hidden="true" />
            <h3>{title}</h3>
            <p>{text}</p>
          </article>
        ))}
      </section>

      <section className="home-cta">
        <div className="section-shell">
          <h2>Ready To Get Started?</h2>
          <p>
            Create an account to start tracking and reporting fraud incidents
            with our secure platform.
          </p>
          <Link to="/quick-report" className="button button-primary">
            Report an Incident <LuArrowRight aria-hidden="true" />
          </Link>
        </div>
      </section>
    </>
  );
}
