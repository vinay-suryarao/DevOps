import React, { useState } from "react";
import {
  FaShieldAlt,
  FaUniversity,
  FaBullhorn,
  FaGavel,
  FaGraduationCap,
  FaHome,
  FaPaintRoller,
  FaChartLine,
  FaLinkedin,
  FaDocker,
  FaLinux,
  FaGitAlt,
} from "react-icons/fa";
import { SiKubernetes } from "react-icons/si";
import { Typewriter } from "react-simple-typewriter";
import { motion, useReducedMotion } from "framer-motion";

const MotionDiv = motion.div;
import sonalImg from "../assets/sonal.png";
import vishalImg from "../assets/vishal.png";
import sujataImg from "../assets/sujata.jpg";
import redHatLogoHat from "../assets/redhat.png";
import premiumpartner from "../assets/premium-partner.jpg";
import { Badge, Button, Card, SectionHeader, EditorialBackground } from "../components/ui";

// Local video paths served from public/videos/
const localVideos = {
  hero: "/videos/hero-bg.mp4",
  sonal: "/videos/sonal.mp4",
  sujata: "/videos/sujata.mp4",
  vishal: "/videos/vishal.mp4",
};

const services = [
  { title: "PLAN", icon: <FaShieldAlt /> },
  { title: "CODE", icon: <FaUniversity /> },
  { title: "BUILD", icon: <FaBullhorn /> },
  { title: "TEST", icon: <FaGavel /> },
  { title: "RELEASE", icon: <FaGraduationCap /> },
  { title: "DEPLOY", icon: <FaHome /> },
  { title: "OPERATE", icon: <FaPaintRoller /> },
  { title: "MONITOR", icon: <FaChartLine /> },
];

const coordinators = [
  {
    name: "Prof. Sonal Jain",
    role: "Assistant Professor at APSIT",
    image: sonalImg,
    skills: [
      "RHCSA",
      "Google Certified Educator",
      "Certified Instructor @ Red Hat Academy",
    ],
    linkedinUrl: "https://www.linkedin.com/in/sonal-jain-65235927a/",
  },
  {
    name: "Prof. Vishal Badgujar",
    role: "Assistant Professor at APSIT",
    image: vishalImg,
    skills: ["RHCSA", "AI-900", "OCI Architect Associate", "IBM", "AZ-900"],
    linkedinUrl: "https://www.linkedin.com/in/vishalbadgujar/",
  },
  {
    name: "Prof. Sujata Oak",
    role: "Assistant Professor at APSIT",
    image: sujataImg,
    skills: [
      "Git & GitHub",
      "Software Engineering",
      "Software Development",
      "CI/CD",
      "Kubernetes",
    ],
    linkedinUrl: "https://www.linkedin.com/in/sujata-oak-a887601a9/",
  },
];

const events = [
  {
    videoSrc: localVideos.sonal,
    title: "What is DevOps ?",
    description:
      "DevOps is a combination of development and operations practices that aims to shorten the software development lifecycle and deliver high-quality software faster. It emphasizes automation, collaboration, and continuous integration and delivery (CI/CD) to ensure efficient, reliable, and scalable software deployment.",
    position: "left",
  },
  {
    videoSrc: localVideos.sujata,
    title: "Basics of DevOps",
    description:
      "At its core, DevOps represents a modern approach to software delivery that integrates people, processes, and tools. It focuses on continuous improvement, automation of repetitive tasks, and bridging the gap between development and operations teams to enhance productivity and efficiency.",
    position: "right",
  },
  {
    videoSrc: localVideos.vishal,
    title: "Why to choose DevOps ?",
    description:
      "Adopting DevOps empowers organizations to accelerate software delivery, improve collaboration, and achieve higher reliability. It ensures faster releases, reduced errors, and greater customer satisfaction by automating processes and promoting a culture of shared responsibility.",
    position: "left",
  },
];

const fadeInUp = {
  hidden: { y: 20, opacity: 0 },
  show: { y: 0, opacity: 1, transition: { duration: 0.5, ease: "easeOut" } },
};

const CoordinatorCard = ({ coordinator, index }) => {
  const [flipped, setFlipped] = useState(false);

  return (
    <div
      className="group w-full max-w-[340px] sm:max-w-[320px] h-[340px] sm:h-[400px] [perspective:1000px]"
      onMouseLeave={() => setFlipped(false)}
    >
      <div
        onClick={() => setFlipped((prev) => !prev)}
        className={`flip-card-inner relative w-full h-full transition-transform duration-700 [transform-style:preserve-3d] cursor-pointer ${
          flipped ? "[transform:rotateY(180deg)]" : ""
        }`}
      >
        {/* Front Face */}
        <div className="absolute inset-0 [backface-visibility:hidden]">
          <Card
            number={index + 1}
            hoverable={false}
            className="w-full h-full p-5 sm:p-6 flex flex-col items-center justify-center text-center shadow-navy-md"
          >
            <div className="w-24 h-24 sm:w-36 sm:h-36 rounded-full p-1 bg-accent-soft border-2 border-accent/25 mb-3.5 sm:mb-5 overflow-hidden">
              <img
                src={coordinator.image}
                alt={coordinator.name}
                className="w-full h-full rounded-full object-cover transition-transform duration-300 group-hover:scale-105"
              />
            </div>
            <h3 className="text-display text-xl sm:text-2xl text-ink">
              {coordinator.name}
            </h3>
            <p className="text-tagline text-xs sm:text-sm text-ink-muted mt-1.5 sm:mt-2">
              {coordinator.role}
            </p>
            <span className="mt-4 sm:mt-5 font-body text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.14em] text-accent">
              <span className="sm:hidden">Tap for Credentials →</span>
              <span className="hidden sm:inline">Hover or Tap for Credentials →</span>
            </span>
          </Card>
        </div>

        {/* Back Face */}
        <div className="absolute inset-0 [backface-visibility:hidden] [transform:rotateY(180deg)]">
          <Card
            variant="navy"
            number={index + 1}
            hoverable={false}
            className="w-full h-full p-5 sm:p-6 flex flex-col items-center justify-center text-center shadow-navy-lg"
          >
            <p className="text-eyebrow text-[#7FA6FF] mb-1">CREDENTIALS</p>
            <h4 className="text-display text-xl sm:text-2xl text-on-accent mb-4 sm:mb-5">
              Certified
            </h4>
            <ul className="flex flex-wrap justify-center gap-1.5 sm:gap-2 mb-5 sm:mb-6">
              {coordinator.skills.map((skill, idx) => (
                <li key={idx}>
                  <Badge variant="on-navy">{skill}</Badge>
                </li>
              ))}
            </ul>
            <a
              target="_blank"
              rel="noopener noreferrer"
              href={coordinator.linkedinUrl}
              onClick={(e) => e.stopPropagation()}
              aria-label={`${coordinator.name}'s LinkedIn Profile`}
              className="inline-flex items-center gap-2 rounded-full bg-on-accent text-accent px-5 py-2 font-body font-semibold text-xs uppercase tracking-[0.12em] hover:bg-accent-soft transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7FA6FF]"
            >
              <FaLinkedin size={16} aria-hidden="true" />
              <span>LinkedIn</span>
            </a>
            <span className="mt-3 sm:hidden font-body text-[10px] uppercase tracking-[0.14em] text-on-accent/70">
              Tap to flip back
            </span>
          </Card>
        </div>
      </div>
    </div>
  );
};

const VideoCard = ({ videoSrc }) => (
  <div className="rounded-card-lg overflow-hidden border border-line bg-surface shadow-navy-md aspect-video">
    <video
      src={videoSrc}
      className="w-full h-full object-cover"
      loop
      playsInline
      controls
      preload="metadata"
    />
  </div>
);

const EventRow = ({ videoSrc, title, description, videoPosition, index, reducedMotion }) => {
  const videoElement = (
    <div className="w-full md:w-1/2">
      <VideoCard videoSrc={videoSrc} />
    </div>
  );

  const textElement = (
    <div className="w-full md:w-1/2">
      <Card number={index + 1} className="p-5 sm:p-8 lg:p-10 shadow-navy-sm">
        <p className="text-eyebrow text-accent mb-2">
          CONCEPT · {String(index + 1).padStart(2, "0")}
        </p>
        <h3 className="text-display text-xl sm:text-3xl text-ink mb-3 sm:mb-4">
          {title}
        </h3>
        <p className="text-ink-muted text-sm sm:text-lg leading-relaxed">
          {description}
        </p>
      </Card>
    </div>
  );

  return (
    <MotionDiv
      variants={fadeInUp}
      initial={reducedMotion ? false : "hidden"}
      whileInView="show"
      viewport={{ once: true, amount: 0.25 }}
      className={`flex flex-col md:flex-row items-center gap-5 sm:gap-8 lg:gap-12 w-full ${
        videoPosition === "right" ? "md:flex-row-reverse" : ""
      }`}
    >
      {videoElement}
      {textElement}
    </MotionDiv>
  );
};

const Home = () => {
  const reducedMotion = useReducedMotion();

  return (
    <div className="relative font-body w-full overflow-x-hidden bg-bg text-ink">
      {/* 1. HERO SECTION */}
      <section className="relative min-h-[calc(100dvh-64px)] sm:min-h-[calc(100dvh-80px)] flex flex-col justify-between overflow-hidden border-b border-line">
        <div className="relative flex-1 flex items-center py-8 sm:py-16 lg:py-24">
          <EditorialBackground glyph="</>" secondaryGlyph="01/" />
          <div className="container-shell relative z-content w-full">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center w-full">
            {/* Left Copy Column */}
            <MotionDiv
              initial={reducedMotion ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: "easeOut" }}
              className="lg:col-span-7 space-y-5 sm:space-y-6"
            >
              <div className="inline-flex max-w-full items-center gap-2 rounded-full border border-line bg-surface px-3 sm:px-4 py-1.5">
                <span className="h-2 w-2 rounded-full bg-accent-bright shrink-0" aria-hidden="true" />
                <span className="font-body font-semibold uppercase text-accent text-[9.5px] sm:text-xs tracking-[0.07em] sm:tracking-[0.18em] leading-tight">
                  A. P. SHAH INSTITUTE OF TECHNOLOGY · DEPT. OF IT
                </span>
              </div>

              <h1 className="text-display text-[clamp(2.5rem,8.5vw,6.75rem)] text-ink">
                WELCOME TO <em className="text-emphasis">DEVOPS</em> CLUB
              </h1>

              <div className="space-y-1 max-w-2xl">
                <p className="text-tagline text-base sm:text-xl text-ink-muted">
                  Orchestrating digital transformation through{" "}
                  <span className="block sm:inline font-display font-extrabold not-italic uppercase text-accent tracking-tight min-h-[1.75rem]">
                    <Typewriter
                      words={services.map((s) => s.title)}
                      loop={0}
                      cursor
                      cursorStyle="|"
                      typeSpeed={150}
                      deleteSpeed={120}
                      delaySpeed={2350}
                    />
                  </span>
                </p>
              </div>

              <div className="grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-3 sm:gap-4 pt-1 sm:pt-2">
                <Button to="/events" variant="primary" size="lg" showArrow>
                  Events
                </Button>
                <Button to="/connect" variant="outline" size="lg" showArrow>
                  Connect
                </Button>
              </div>
            </MotionDiv>

            {/* Right Framed Media & Floating Tech Glyphs */}
            <MotionDiv
              initial={reducedMotion ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.1, ease: "easeOut" }}
              className="lg:col-span-5 relative"
            >
              {/* Floating decorative DevOps tech chips */}
              <div
                aria-hidden="true"
                className="hidden sm:flex items-center gap-2 absolute -top-5 -left-4 z-20 rounded-full border border-line bg-bg px-3.5 py-2 shadow-navy-md animate-float text-accent"
              >
                <FaDocker size={18} />
                <span className="font-mono text-[11px] font-semibold uppercase tracking-wider">
                  Docker
                </span>
              </div>
              <div
                aria-hidden="true"
                className="hidden sm:flex items-center gap-2 absolute -bottom-5 -right-3 z-20 rounded-full border border-line bg-bg px-3.5 py-2 shadow-navy-md animate-float text-accent"
                style={{ animationDelay: "1.5s" }}
              >
                <SiKubernetes size={18} />
                <span className="font-mono text-[11px] font-semibold uppercase tracking-wider">
                  Kubernetes
                </span>
              </div>
              <div
                aria-hidden="true"
                className="hidden sm:flex items-center gap-2 absolute top-6 -right-4 z-20 rounded-full border border-line bg-surface px-3 py-1.5 shadow-navy-sm text-ink"
              >
                <FaLinux size={15} />
                <FaGitAlt size={15} />
              </div>

              <Card hoverable={false} className="p-2 sm:p-2.5 shadow-navy-lg bg-surface">
                <div className="rounded-control overflow-hidden aspect-video bg-surface-2">
                  <video
                    autoPlay={!reducedMotion}
                    loop
                    muted
                    playsInline
                    className="w-full h-full object-cover"
                    src={localVideos.hero}
                  />
                </div>
              </Card>

              {/* Mobile Tech Badges */}
              <div
                aria-hidden="true"
                className="flex sm:hidden flex-wrap items-center justify-center gap-2 mt-3"
              >
                <span className="inline-flex items-center gap-1.5 rounded-full border border-line bg-bg px-3 py-1.5 text-[11px] font-mono font-semibold uppercase tracking-wider text-accent shadow-navy-sm">
                  <FaDocker size={14} /> Docker
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-line bg-bg px-3 py-1.5 text-[11px] font-mono font-semibold uppercase tracking-wider text-accent shadow-navy-sm">
                  <SiKubernetes size={14} /> Kubernetes
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-line bg-surface px-3 py-1.5 text-[11px] font-mono font-semibold uppercase tracking-wider text-ink">
                  <FaLinux size={14} /> <FaGitAlt size={14} />
                </span>
              </div>
            </MotionDiv>
          </div>
          </div>
        </div>

        {/* Lifecycle Ticker Strip */}
        <div className="relative z-content border-t border-line bg-surface py-3.5 overflow-hidden">
          <div className="flex whitespace-nowrap animate-marquee-slow hover:pause-animation">
            {[...services, ...services, ...services].map((s, idx) => (
              <span
                key={idx}
                className="inline-flex items-center gap-4 mx-6 font-body font-semibold text-xs uppercase tracking-[0.2em] text-ink-muted"
              >
                <span className="text-accent">{s.icon}</span>
                <span>{s.title}</span>
                <span className="text-accent/40" aria-hidden="true">
                  /
                </span>
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* 2. APSIT RED HAT ACADEMY SECTION (Full Navy Band) */}
      <section className="relative bg-accent text-on-accent section-pad overflow-hidden">
        <EditorialBackground theme="navy" glyph="RHEL" secondaryGlyph="" />

        <div className="container-shell relative z-content">
          <SectionHeader
            eyebrow="PARTNERSHIP · 01"
            title={
              <>
                APSIT <em className="text-emphasis-on-navy">Red Hat</em> Academy
              </>
            }
            tagline="Connecting industry and academia in Linux, cloud, containers, and automation."
            theme="navy"
            align="center"
          />

          <div className="rounded-card-lg border border-on-accent/15 bg-on-accent/5 p-5 sm:p-10 lg:p-12 shadow-navy-lg">
            <div className="flex items-center justify-between flex-wrap gap-4 pb-5 sm:pb-6 mb-6 sm:mb-8 border-b border-on-accent/15">
              <Badge variant="on-navy">PREMIUM ACADEMIC PARTNER</Badge>
              <img
                src={redHatLogoHat}
                alt="Red Hat Logo"
                className="h-9 sm:h-10 w-auto bg-on-accent rounded-control px-3 py-1.5 object-contain"
              />
            </div>

            <div className="flex flex-col lg:flex-row items-center gap-8 lg:gap-10">
              <div className="w-full lg:w-1/2 flex justify-center">
                <div className="rounded-card-lg bg-bg p-2.5 sm:p-3 shadow-navy-lg overflow-hidden w-full">
                  <img
                    src={premiumpartner}
                    alt="APSIT Red Hat Academy Certificate"
                    className="rounded-control object-contain max-h-[260px] sm:max-h-[400px] w-full"
                  />
                </div>
              </div>

              <div className="w-full lg:w-1/2 space-y-4">
                <p className="text-on-accent/90 text-sm sm:text-lg leading-relaxed">
                  <b>Red Hat Academy</b> is a global program that connects
                  industry and academia, helping students build skills in Linux,
                  cloud, containers, and automation with real-world, hands-on
                  learning.
                </p>
                <p className="text-on-accent/90 text-sm sm:text-lg leading-relaxed">
                  In collaboration with the <b>APSIT DevOps Club</b>, this
                  premium partnership offers workshops, certifications, and
                  mentorship from Red Hat certified professionals, ensuring
                  students gain both knowledge and practical expertise.
                </p>
                <p className="text-on-accent/90 text-sm sm:text-lg leading-relaxed">
                  Together, <b>Red Hat Academy</b> and{" "}
                  <b>APSIT DevOps Club</b> prepare students to be future-ready
                  IT professionals, combining academic excellence with
                  industry-relevant DevOps and cloud skills.
                </p>
                <p className="text-tagline text-sm sm:text-base text-on-accent/80 pt-1">
                  Click the button to know more.
                </p>
                <div className="pt-2">
                  <Button to="/redhat" variant="on-navy" size="lg" className="w-full sm:w-auto" showArrow>
                    APSIT RHA
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. FACULTY COORDINATORS SECTION */}
      <section className="relative bg-bg section-pad overflow-hidden border-b border-line">
        <EditorialBackground glyph="{ }" secondaryGlyph="MENTOR" />

        <div className="container-shell relative z-content">
          <SectionHeader
            eyebrow="FACULTY · 02"
            title={
              <>
                Faculty <em className="text-emphasis">Coordinators</em>
              </>
            }
            tagline="Department mentors empowering student-led automation and open-source excellence."
            align="center"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 justify-items-center">
            {coordinators.map((coord, index) => (
              <CoordinatorCard key={coord.name} coordinator={coord} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* 4. DISCOVER DEVOPS SECTION */}
      <section className="relative bg-surface section-pad">
        <div className="container-shell relative z-content">
          <SectionHeader
            eyebrow="DISCOVER · 03"
            title={
              <>
                Discover <em className="text-emphasis">DevOps</em>
              </>
            }
            tagline="Foundational briefings from our faculty on culture, CI/CD, and engineering mindset."
            align="center"
          />

          <div className="flex flex-col items-center gap-8 lg:gap-16">
            {events.map((event, index) => (
              <EventRow
                key={event.title}
                videoSrc={event.videoSrc}
                title={event.title}
                description={event.description}
                videoPosition={event.position}
                index={index}
                reducedMotion={reducedMotion}
              />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
