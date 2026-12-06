import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { FaGithub, FaLinkedin, FaMapMarkerAlt, FaEnvelope, FaPhoneAlt } from "react-icons/fa";
import { ChevronUp, ArrowUpRight } from "lucide-react";
import logo from "../assets/logo.png";
import FooterWordmark from "./FooterWordmark";

export default function Footer() {
  const [localTime, setLocalTime] = useState("");

  useEffect(() => {
    const updateClock = () => {
      const now = new Date();
      setLocalTime(
        now.toLocaleTimeString("en-IN", {
          timeZone: "Asia/Kolkata",
          hour12: false,
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
        })
      );
    };
    updateClock();
    const timer = setInterval(updateClock, 1000);
    return () => clearInterval(timer);
  }, []);

  const handleBackToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const quickLinks = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Events", path: "/events" },
    { name: "Connect", path: "/connect" },
    { name: "Bulletins", path: "/newsletters" },
    { name: "Hackathons", path: "/hackathons" },
  ];

  return (
    <footer className="relative bg-accent text-on-accent pt-12 sm:pt-16 pb-6 sm:pb-8 border-t border-on-accent/15 bg-editorial-grid-navy overflow-hidden">
      <div className="container-shell relative z-content">
        {/* Top 4-Column Directory */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-10 pb-10 sm:pb-12 border-b border-on-accent/15">
          {/* Column 1: Brand + Mission + Credit */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <img
                src={logo}
                alt="DevOps Logo"
                className="h-14 w-auto bg-on-accent/95 rounded-control p-1.5"
              />
              <div>
                <h2 className="font-display font-extrabold text-xl uppercase tracking-tight text-on-accent">
                  APSIT DevOps Club
                </h2>
                <p className="font-body text-[10px] font-semibold uppercase tracking-[0.18em] text-on-accent/70 mt-1">
                  A. P. Shah Institute of Technology
                </p>
              </div>
            </div>
            <p className="text-tagline text-sm text-on-accent/80 leading-relaxed">
              Where innovation meets automation. Join the DevOps Club — code,
              deploy, and succeed together!
            </p>
            <p className="font-body text-xs text-on-accent/65 uppercase tracking-[0.12em]">
              Department of Information Technology
            </p>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h3 className="text-eyebrow text-on-accent/70 mb-4 sm:mb-5">Quick Links</h3>
            <ul className="grid grid-cols-2 sm:grid-cols-1 gap-2.5 sm:gap-3 font-body text-sm">
              {quickLinks.map((item) => (
                <li key={item.path}>
                  <Link
                    to={item.path}
                    className="group inline-flex items-center gap-2 text-on-accent/85 hover:text-on-accent transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7FA6FF] rounded-sm"
                  >
                    <span className="font-semibold uppercase tracking-[0.12em] text-xs">
                      {item.name}
                    </span>
                    <ArrowUpRight
                      size={14}
                      className="opacity-60 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all"
                      aria-hidden="true"
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Contact Info */}
          <div>
            <h3 className="text-eyebrow text-on-accent/70 mb-5">Contact Us</h3>
            <ul className="space-y-4 font-body text-sm text-on-accent/85">
              <li className="flex items-start gap-3">
                <FaMapMarkerAlt className="text-[#7FA6FF] mt-1 shrink-0" aria-hidden="true" />
                <span>APSIT Campus, Kasarvadavali, Thane, Maharashtra</span>
              </li>
              <li className="flex items-center gap-3">
                <FaEnvelope className="text-[#7FA6FF] shrink-0" aria-hidden="true" />
                <a
                  href="mailto:devopsclub@apsit.edu.in"
                  className="hover:text-on-accent underline decoration-on-accent/30 underline-offset-4 transition-colors break-all"
                >
                  devopsclub@apsit.edu.in
                </a>
              </li>
              <li className="flex items-center gap-3">
                <FaPhoneAlt className="text-[#7FA6FF] shrink-0" aria-hidden="true" />
                <a
                  href="tel:+917972867869"
                  className="hover:text-on-accent transition-colors"
                >
                  +91 7972867869
                </a>
              </li>
            </ul>
          </div>

          {/* Column 4: Network / Socials */}
          <div>
            <h3 className="text-eyebrow text-on-accent/70 mb-4 sm:mb-5">Network</h3>
            <div className="grid grid-cols-1 gap-3">
              <a
                href="https://github.com/orgs/Devops-Club-APSIT"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between rounded-control border border-on-accent/20 bg-on-accent/5 px-4 py-3 text-on-accent hover:bg-on-accent hover:text-accent transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7FA6FF]"
              >
                <span className="inline-flex items-center gap-3 font-body font-semibold text-xs uppercase tracking-[0.12em]">
                  <FaGithub size={18} aria-hidden="true" />
                  GitHub Org
                </span>
                <ArrowUpRight
                  size={15}
                  className="transition-transform group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </a>
              <a
                href="https://www.linkedin.com/in/devopsclub-apsit-3aa23528a/"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between rounded-control border border-on-accent/20 bg-on-accent/5 px-4 py-3 text-on-accent hover:bg-on-accent hover:text-accent transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7FA6FF]"
              >
                <span className="inline-flex items-center gap-3 font-body font-semibold text-xs uppercase tracking-[0.12em]">
                  <FaLinkedin size={18} aria-hidden="true" />
                  LinkedIn
                </span>
                <ArrowUpRight
                  size={15}
                  className="transition-transform group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </a>
            </div>
          </div>
        </div>

        {/* Giant Outlined Wordmark */}
        <div className="py-6 border-b border-on-accent/15">
          <FooterWordmark theme="navy" />
        </div>

        {/* Single-Line Bottom Bar */}
        <div className="pt-5 sm:pt-6 flex flex-col lg:flex-row items-center justify-between gap-3.5 sm:gap-4 font-body font-semibold text-[10px] sm:text-[11px] uppercase tracking-[0.12em] sm:tracking-[0.14em] text-on-accent/75 text-center">
          <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-3">
            <img
              src={logo}
              alt=""
              aria-hidden="true"
              className="h-5 w-auto rounded bg-on-accent/90 p-0.5 shrink-0"
            />
            <span>
              © {new Date().getFullYear()} APSIT DEVOPS CLUB. ALL RIGHTS RESERVED.
            </span>
          </div>

          <button
            type="button"
            onClick={handleBackToTop}
            className="inline-flex items-center gap-1.5 text-on-accent/80 hover:text-on-accent transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7FA6FF] rounded-sm px-2 py-1 shrink-0"
          >
            <ChevronUp size={14} aria-hidden="true" />
            <span>Back to Top</span>
          </button>

          <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2">
            <Link
              to="/credits"
              className="hover:text-on-accent transition-colors whitespace-nowrap"
            >
              Website Credits
            </Link>
            <span className="font-mono text-on-accent/70 whitespace-nowrap" aria-live="polite">
              {localTime ? `IND — ${localTime}` : "IND — --:--:--"}
            </span>
            <span className="inline-flex items-center gap-2 whitespace-nowrap">
              <span
                className="h-2 w-2 rounded-full bg-[#7FA6FF]"
                aria-hidden="true"
              />
              <span>Made in India</span>
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
