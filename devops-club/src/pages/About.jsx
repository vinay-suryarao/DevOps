import React, { useState, useRef, useEffect } from 'react';
import { Binoculars, Rocket, HeartHandshake, ChevronLeft, ChevronRight } from 'lucide-react';
import PresidentShreyash from '../assets/president_shreyash.png';
import TechnicalVinay from '../assets/Technical_Vinay.png';
import DesignAkshata from '../assets/Design_Akshata.png';
import DesignIshita from '../assets/Design_Ishita.png';
import LiteratureAnubhav from '../assets/Literature_Anubhav.png';
import LiteratureVarunkumar from '../assets/Literature_Varunkumar.png';
import PublicityHarsh from '../assets/Publicity_Harsh.png';
import PublicityRehan from '../assets/Publicity_Rehan.jpeg';
import PhotographyShivam from '../assets/Photography_Shivam.png';
import EventManagementRumiza from '../assets/Photography_Rumiza.png';
import CinematographyShubham from '../assets/Cinematography_Shubham.png';
import Deep from '../assets/Deep.png';
import TanviPawar from '../assets/Tanvi_Pawar.png';
import AnubhavSingh from '../assets/Anubhav_Singh.png';
import OmkarChadgaonkar from '../assets/Omkar_Chadgaonkar.png';
import AnjaliSingh from '../assets/Anjali_Singh.png';
import RutujaMore from '../assets/Rutuja_More.png';
import PrabhatMahadik from '../assets/Prabhat_Mahadik.png';
import BhaveshMarathe from '../assets/Bhavesh_Marathe.png';
import SanketKurle from '../assets/Sanket_Kurle.png';
import RutujaManore from '../assets/Rutuja_Manore.png';
import PrasadKotian from '../assets/Prasad_Kotian.png';
import PranavJadhav from '../assets/Pranav_Jadhav.png';
import KinjalParadkar from '../assets/Kinjal_Paradkar.png';
import AnanyaMishra from '../assets/Ananya_Mishra.png';
import AryanPardeshi from '../assets/Aryan_Pardeshi.png';
import RajMehta from '../assets/Raj_Mehta.png';
import Technicalcohead_Ismaeel from '../assets/Technicalcohead_Ismaeel.png';
import Technicalcohead_Chitresh from '../assets/Technicalcohead_Chitresh.png';
import Designcohead_Madhura from '../assets/Designcohead_Madhura.png';
import EventCohead_Aptab from '../assets/EventCohead_Aptab.jpeg';
import Literaturecohead_Kanksha from '../assets/Literaturecohead_Kanksha.png';
import Literaturecohead_Raj from '../assets/Literaturecohead_Raj.png';
import Cinematographycohead_Aarya from '../assets/Cinematographycohead_Aarya.png';
import Cinematographycohead_Parth from '../assets/Cinematographycohead_Parth.png';
import Publicitycohead_Tanushree from '../assets/Publicitycohead_Tanushree.png';
import Publicitycohead_Shivansh from '../assets/Publicitycohead_Shivansh.png';
import Intern1 from '../assets/reg1.jpg';
import Intern2 from '../assets/reg2.jpg';
import Intern3 from '../assets/reg3.jpg';
import Intern4 from '../assets/reg4.jpg';
import Intern5 from '../assets/reg5.jpg';
import Intern6 from '../assets/reg6.jpg';

// Heads
import Technical_Ayush from '../assets/apsit-26-27/Ayush_Pandav.jpg';
import Design_Maaz from '../assets/apsit-26-27/Maaz_Mukadam.png';
import Literature_Raj from '../assets/apsit-26-27/RAJ_PURANIK.jpg';
import Publicity_Tanushree from '../assets/apsit-26-27/Tanushree.jpeg';
import Event_Snehal from '../assets/apsit-26-27/Snehal_Jadhav.png';
import Photography_Sairaj from '../assets/apsit-26-27/Sairaj_Lad.png';

// Co-Heads
import TechnicalCoHead_Arju from '../assets/apsit-26-27/Arju_Pandey.png';
import EventCoHead_Piyush from '../assets/apsit-26-27/Piyush_Patil.jpeg';
import LiteratureCoHead_Raj from '../assets/apsit-26-27/RAJ_PURANIK.jpg';
import CinematographyCoHead_Om from '../assets/apsit-26-27/OmJadhav.png';
import PublicityCoHead_Nikhil from '../assets/apsit-26-27/Nikhil_Jain.png';
import LiteratureCoHead_Leher from '../assets/apsit-26-27/Laher_Boricha.jpg';

// Preserve unused imports referenced by historical member assets if needed
void PresidentShreyash;
void DesignAkshata;
void DesignIshita;
void LiteratureAnubhav;
void LiteratureVarunkumar;
void PublicityHarsh;
void PhotographyShivam;
void EventManagementRumiza;
void CinematographyShubham;
void Technicalcohead_Chitresh;
void Designcohead_Madhura;
void Literaturecohead_Kanksha;
void Literaturecohead_Raj;
void Cinematographycohead_Aarya;
void Publicitycohead_Tanushree;
void Publicitycohead_Shivansh;
void Literature_Raj;
void Photography_Sairaj;
void LiteratureCoHead_Raj;

import { Badge, Card, EditorialBackground, SectionHeader } from '../components/ui';

const InfoCard = ({ icon, title, description, index }) => (
  <Card
    variant="surface"
    number={index + 1}
    className="group p-8 sm:p-10 flex flex-col items-start text-left hover:bg-accent hover:text-on-accent"
  >
    <div className="mb-6 inline-flex h-14 w-14 items-center justify-center rounded-card bg-accent-soft text-accent group-hover:bg-on-accent/15 group-hover:text-on-accent transition-colors">
      {icon}
    </div>
    <h3 className="text-display text-2xl sm:text-3xl text-ink group-hover:text-on-accent mb-3 transition-colors">
      {title}
    </h3>
    <p className="text-ink-muted group-hover:text-on-accent/85 leading-relaxed transition-colors">
      {description}
    </p>
  </Card>
);

const ImageSlider = () => {
  const [current, setCurrent] = useState(0);
  const sliderImages = [Intern1, Intern2, Intern3, Intern4, Intern5, Intern6];

  const nextSlide = () => setCurrent((prev) => (prev === sliderImages.length - 1 ? 0 : prev + 1));
  const prevSlide = () => setCurrent((prev) => (prev === 0 ? sliderImages.length - 1 : prev - 1));

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev === sliderImages.length - 1 ? 0 : prev + 1));
    }, 5000);
    return () => clearInterval(timer);
  }, [sliderImages.length]);

  return (
    <div className="relative group w-full max-w-md aspect-[4/3] md:aspect-video overflow-hidden rounded-card-lg border border-line bg-surface shadow-navy-md flex items-center justify-center">
      {sliderImages.map((img, index) => (
        <div
          key={index}
          className={`absolute inset-0 flex items-center justify-center p-2 transition-all duration-700 ease-in-out ${
            index === current ? 'opacity-100 scale-100' : 'opacity-0 scale-95 pointer-events-none'
          }`}
        >
          <img
            src={img}
            alt={`Internship Certificate ${index + 1}`}
            className="max-w-full max-h-full object-contain rounded-control border border-line"
          />
        </div>
      ))}
      <button
        type="button"
        onClick={prevSlide}
        aria-label="Previous internship certificate"
        className="absolute left-2.5 top-1/2 -translate-y-1/2 z-20 inline-flex h-9 w-9 items-center justify-center rounded-full bg-bg/90 border border-line text-ink hover:bg-accent hover:text-on-accent shadow-navy-sm opacity-0 group-hover:opacity-100 focus-visible:opacity-100 transition-all"
      >
        <ChevronLeft size={18} />
      </button>
      <button
        type="button"
        onClick={nextSlide}
        aria-label="Next internship certificate"
        className="absolute right-2.5 top-1/2 -translate-y-1/2 z-20 inline-flex h-9 w-9 items-center justify-center rounded-full bg-bg/90 border border-line text-ink hover:bg-accent hover:text-on-accent shadow-navy-sm opacity-0 group-hover:opacity-100 focus-visible:opacity-100 transition-all"
      >
        <ChevronRight size={18} />
      </button>
      <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex space-x-2 z-20 bg-bg/90 border border-line px-3 py-1.5 rounded-full backdrop-blur-sm">
        {sliderImages.map((_, i) => (
          <button
            key={i}
            type="button"
            aria-label={`View certificate ${i + 1}`}
            onClick={() => setCurrent(i)}
            className={`w-2 h-2 rounded-full transition-all ${
              i === current ? 'bg-accent scale-125' : 'bg-ink/25 hover:bg-ink/50'
            }`}
          />
        ))}
      </div>
    </div>
  );
};

const ToolsSlider = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const timeoutRef = useRef(null);
  const devopsTools = [
    { name: 'Linux', logoUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/linux/linux-original.svg', description: 'Linux is the backbone of modern DevOps, providing the stability and flexibility required to host cloud-native applications. Our club focuses on mastering the command line, shell scripting, and system administration, giving members the foundational skills to manage any server environment.' },
    { name: 'Git & GitHub', logoUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg', description: 'Version control is non-negotiable in software development. We dive deep into Git for tracking code changes and GitHub for hosting repositories and fostering teamwork. Members learn branching, pull requests, and resolving merge conflicts, ensuring they can contribute to any project with confidence.' },
    { name: 'Docker', logoUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg', description: "Docker revolutionized how we build and ship software by containerizing applications, ensuring consistency from a developer's laptop to production. We teach how to write Dockerfiles, manage images, and use Docker Compose for multi-container applications, a crucial skill for microservices." },
    { name: 'Kubernetes', logoUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/kubernetes/kubernetes-plain.svg', description: 'When containers run at scale, Kubernetes is the industry-standard for orchestration. It automates the deployment, scaling, and management of applications. Our workshops cover key concepts like Pods, Services, and Deployments, empowering members to manage complex, resilient systems with ease.' },
    { name: 'Jenkins', logoUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/jenkins/jenkins-original.svg', description: 'Automation is at the heart of DevOps, and Jenkins is a leading server for building CI/CD pipelines. We guide members through creating automated workflows that build, test, and deploy code. This hands-on experience reduces manual errors and accelerates the software delivery lifecycle.' },
    { name: 'Ansible', logoUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/ansible/ansible-original.svg', description: 'Configuration management ensures that infrastructure is consistent and reliable. Ansible is a powerful, agentless tool for automating this process using simple YAML syntax. We explore how to write playbooks to configure servers, deploy applications, and orchestrate complex IT tasks.' },
  ];

  useEffect(() => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    timeoutRef.current = setTimeout(
      () => setCurrentIndex((prev) => (prev === devopsTools.length - 1 ? 0 : prev + 1)),
      10000
    );
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, [currentIndex, devopsTools.length]);

  const getCardStyle = (index) => {
    const offset = index - currentIndex;
    const total = devopsTools.length;
    let adjustedOffset = offset;
    if (offset > total / 2) adjustedOffset = offset - total;
    else if (offset < -total / 2) adjustedOffset = offset + total;
    const scale = adjustedOffset === 0 ? 1 : 0.84;
    const opacity = adjustedOffset === 0 ? 1 : Math.abs(adjustedOffset) === 1 ? 0.55 : 0;
    const zIndex = total - Math.abs(adjustedOffset);
    const translateX = adjustedOffset * 58;
    const blur = Math.abs(adjustedOffset) > 0 ? 'blur(3px)' : 'blur(0px)';
    return {
      transform: `translateX(${translateX}%) scale(${scale})`,
      opacity,
      zIndex,
      filter: blur,
      transition: 'all 0.45s ease-out',
    };
  };

  const activeTool = devopsTools[currentIndex];

  return (
    <div className="w-full relative flex flex-col items-center justify-center py-4 sm:py-6">
      {/* Mobile Single Card View (prevents fixed-height clipping) */}
      <div className="w-full md:hidden">
        <Card variant="navy" number={currentIndex + 1} hoverable={false} className="p-6 shadow-navy-lg">
          <div className="flex items-center gap-4 mb-5">
            <div className="h-16 w-16 rounded-card bg-bg p-2.5 flex items-center justify-center border border-line shrink-0">
              <img src={activeTool.logoUrl} alt={`${activeTool.name} logo`} className="h-11 w-auto object-contain" />
            </div>
            <div>
              <p className="text-eyebrow text-[#7FA6FF] mb-1">TOOLING</p>
              <h4 className="text-display text-2xl text-on-accent">{activeTool.name}</h4>
            </div>
          </div>
          <p className="text-on-accent/90 text-sm leading-relaxed">{activeTool.description}</p>
        </Card>
      </div>

      {/* Desktop Coverflow View */}
      <div className="hidden md:flex relative w-full h-[27rem] items-center justify-center overflow-hidden">
        {devopsTools.map((tool, index) => {
          const isCurrent = index === currentIndex;
          return (
            <div
              key={tool.name}
              className="absolute w-full max-w-2xl px-2 cursor-pointer"
              style={getCardStyle(index)}
              onClick={() => setCurrentIndex(index)}
            >
              <Card
                variant={isCurrent ? 'navy' : 'surface'}
                number={index + 1}
                hoverable={false}
                className="p-8 sm:p-10 flex flex-col md:flex-row items-center gap-8 min-h-[21rem] shadow-navy-lg"
              >
                <div className="flex-shrink-0 flex flex-col items-center justify-center space-y-4 md:w-1/4">
                  <div className="h-24 w-24 rounded-card bg-bg p-3 flex items-center justify-center border border-line shadow-navy-sm">
                    <img src={tool.logoUrl} alt={`${tool.name} logo`} className="h-16 w-auto object-contain" />
                  </div>
                  <h4
                    className={`text-display text-xl text-center ${
                      isCurrent ? 'text-on-accent' : 'text-ink'
                    }`}
                  >
                    {tool.name}
                  </h4>
                </div>
                <div className="md:w-3/4">
                  <p
                    className={`text-sm sm:text-base leading-relaxed text-center md:text-left ${
                      isCurrent ? 'text-on-accent/90' : 'text-ink-muted'
                    }`}
                  >
                    {tool.description}
                  </p>
                </div>
              </Card>
            </div>
          );
        })}
      </div>

      {/* Tool Pills & Mobile Prev/Next Selector */}
      <div className="flex flex-col items-center gap-3 mt-4 w-full">
        <div className="flex md:hidden items-center justify-between w-full gap-3">
          <button
            type="button"
            onClick={() =>
              setCurrentIndex((prev) => (prev === 0 ? devopsTools.length - 1 : prev - 1))
            }
            aria-label="Previous tool"
            className="inline-flex h-10 px-4 items-center gap-1.5 rounded-full border border-line bg-bg text-xs font-semibold uppercase tracking-[0.12em] text-ink hover:bg-accent hover:text-on-accent transition-colors"
          >
            <ChevronLeft size={16} /> Prev
          </button>
          <span className="font-mono text-xs font-semibold text-ink-muted">
            {String(currentIndex + 1).padStart(2, '0')} / {String(devopsTools.length).padStart(2, '0')}
          </span>
          <button
            type="button"
            onClick={() =>
              setCurrentIndex((prev) => (prev === devopsTools.length - 1 ? 0 : prev + 1))
            }
            aria-label="Next tool"
            className="inline-flex h-10 px-4 items-center gap-1.5 rounded-full border border-line bg-bg text-xs font-semibold uppercase tracking-[0.12em] text-ink hover:bg-accent hover:text-on-accent transition-colors"
          >
            Next <ChevronRight size={16} />
          </button>
        </div>

        <div className="flex flex-wrap justify-center gap-2">
          {devopsTools.map((tool, index) => (
            <button
              key={tool.name}
              type="button"
              onClick={() => setCurrentIndex(index)}
              className={`rounded-full px-3.5 py-1.5 font-body font-semibold text-[11px] uppercase tracking-[0.14em] transition-colors ${
                index === currentIndex
                  ? 'bg-accent text-on-accent'
                  : 'bg-surface border border-line text-ink-muted hover:text-ink'
              }`}
            >
              {tool.name}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

const TeamCard = ({ name, designation, photoUrl, index }) => (
  <Card number={index + 1} className="group p-3.5 pt-7 sm:p-6 text-center flex flex-col items-center">
    <div className="w-16 h-16 sm:w-24 sm:h-24 rounded-full p-1 bg-accent-soft border border-accent/25 overflow-hidden mb-3 sm:mb-4">
      <img
        src={photoUrl}
        alt={name}
        className="w-full h-full rounded-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-300"
      />
    </div>
    <h4 className="text-display text-sm sm:text-lg text-ink leading-tight">{name}</h4>
    <p className="text-tagline text-[11px] sm:text-xs text-ink-muted mt-1.5 whitespace-pre-line">
      {designation}
    </p>
  </Card>
);

const InternCard = ({ name, photoUrl }) => (
  <Card className="group h-full w-full p-5 sm:p-6 text-center flex flex-col items-center">
    <div className="relative w-20 h-20 sm:w-24 sm:h-24 rounded-full p-1 bg-accent-soft border border-accent/25 overflow-hidden mb-3 sm:mb-4">
      <img
        src={photoUrl}
        alt={name}
        className="w-full h-full rounded-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-300"
      />
    </div>
    <h4 className="text-display text-base sm:text-lg text-ink mb-3">{name}</h4>
    <div className="mt-auto border-t border-line pt-3 w-full">
      <Badge variant="soft">RigelX Infotech Private Limited</Badge>
    </div>
  </Card>
);

const InternsMarquee = () => {
  const studentData = [
    { name: 'Tanvi Pawar', photoUrl: TanviPawar }, { name: 'Anubhav Singh', photoUrl: AnubhavSingh },
    { name: 'Omkar Chadgaonkar', photoUrl: OmkarChadgaonkar }, { name: 'Anjali Singh', photoUrl: AnjaliSingh },
    { name: 'Rutuja More', photoUrl: RutujaMore }, { name: 'Prabhat Mahadik', photoUrl: PrabhatMahadik },
    { name: 'Bhavesh Marathe', photoUrl: BhaveshMarathe }, { name: 'Sanket Kurle', photoUrl: SanketKurle },
    { name: 'Rutuja Manore', photoUrl: RutujaManore }, { name: 'Prasad Kotian', photoUrl: PrasadKotian },
    { name: 'Pranav Jadhav', photoUrl: PranavJadhav }, { name: 'Kinjal Paradkar', photoUrl: KinjalParadkar },
    { name: 'Ananya Mishra', photoUrl: AnanyaMishra }, { name: 'Aryan Pardeshi', photoUrl: AryanPardeshi },
    { name: 'Raj Mehta', photoUrl: RajMehta },
  ];
  const extendedStudentData = [...studentData, ...studentData];

  return (
    <div className="w-full overflow-hidden relative py-4">
      <div className="flex w-max animate-marquee hover:pause-animation gap-4 sm:gap-6">
        {extendedStudentData.map((student, index) => (
          <div key={`${student.name}-${index}`} className="flex-shrink-0 w-56 sm:w-64">
            <InternCard name={student.name} photoUrl={student.photoUrl} />
          </div>
        ))}
      </div>
    </div>
  );
};

const About = () => {
  const mentorsData = [
    { name: 'Vinay Suryarao', designation: 'President', photoUrl: TechnicalVinay },
    { name: 'Ismaeel Shaikh', designation: 'Vice President', photoUrl: Technicalcohead_Ismaeel },
    { name: 'Aptab Shaikh', designation: 'Event Mentor', photoUrl: EventCohead_Aptab },
    { name: 'Rehan Shaikh', designation: 'Publicity Mentor', photoUrl: PublicityRehan },
    { name: 'Deep Varkute', designation: 'Design / Media Mentor', photoUrl: Deep },
  ];
  const headsData = [
    { name: 'Ayush Pandav', designation: 'Technical Team', photoUrl: Technical_Ayush },
    { name: 'Maaz Mukadam', designation: 'Design Team', photoUrl: Design_Maaz },
    { name: 'Raj Puranik', designation: 'Literature Team', photoUrl: Literature_Raj },
    { name: 'Tanushree Gabhane', designation: 'Publicity Team', photoUrl: Publicity_Tanushree },
    { name: 'Snehal Jadhav', designation: 'Event Management Team', photoUrl: Event_Snehal },
    { name: 'Parth Joshi', designation: 'Media Team', photoUrl: Cinematographycohead_Parth },
  ];
  const coHeadsData = [
    { name: 'Arju Pandey', designation: 'Technical Co-Head', photoUrl: TechnicalCoHead_Arju },
    { name: 'Piyush Patil', designation: 'Design Co-Head', photoUrl: EventCoHead_Piyush },
    { name: 'Om Jadhav', designation: 'Cinematography Co-Head', photoUrl: CinematographyCoHead_Om },
    { name: 'Nikhil Jain', designation: 'Publicity Co-Head', photoUrl: PublicityCoHead_Nikhil },
    { name: 'Leher Boricha', designation: 'Literature Co-Head', photoUrl: LiteratureCoHead_Leher },
  ];

  return (
    <div className="relative bg-bg text-ink overflow-x-hidden">
      {/* 1. GUIDING PRINCIPLES */}
      <section className="relative section-pad border-b border-line overflow-hidden">
        <EditorialBackground glyph="{ }" secondaryGlyph="01/" />
        <div className="container-shell relative z-content">
          <SectionHeader
            eyebrow="PRINCIPLES · 01"
            title={
              <>
                Our Guiding <em className="text-emphasis">Principles</em>
              </>
            }
            align="center"
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <InfoCard
              index={0}
              icon={<Binoculars size={28} strokeWidth={1.75} />}
              title="Vision"
              description="Achieve a world where executives embrace business relationship management as an essential business capability."
            />
            <InfoCard
              index={1}
              icon={<Rocket size={28} strokeWidth={1.75} />}
              title="Mission"
              description="Provide thought leadership for executives through real-world experience in ourselves achieving excellence through BRM."
            />
            <InfoCard
              index={2}
              icon={<HeartHandshake size={28} strokeWidth={1.75} />}
              title="Values"
              description="Foster collaboration, innovation, and integrity to drive meaningful and lasting business relationships."
            />
          </div>
        </div>
      </section>

      {/* 2. OUR TEAM */}
      <section className="relative bg-surface section-pad border-b border-line">
        <div className="container-shell relative z-content">
          <SectionHeader
            eyebrow="THE CREW · 02"
            title={
              <>
                Our <em className="text-emphasis">Team</em>
              </>
            }
            align="center"
          />

          {/* Tier 01: Student Mentors */}
          <div className="mb-16">
            <div className="text-center max-w-2xl mx-auto mb-10">
              <p className="text-eyebrow text-accent mb-2">TIER · 01</p>
              <h3 className="text-display text-3xl text-ink mb-3">Student Mentors</h3>
              <p className="text-tagline text-sm sm:text-base text-ink-muted">
                The pillars of our leadership, the Student Mentors provide strategic direction and guide the club&apos;s overall vision and activities.
              </p>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3.5 sm:gap-6">
              {mentorsData.map((member, index) => (
                <TeamCard key={member.name} index={index} {...member} />
              ))}
            </div>
          </div>

          {/* Tier 02: Heads */}
          <div className="mb-14 sm:mb-16 pt-10 sm:pt-12 border-t border-line">
            <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-10">
              <p className="text-eyebrow text-accent mb-2">TIER · 02</p>
              <h3 className="text-display text-2xl sm:text-3xl text-ink mb-3">Heads</h3>
              <p className="text-tagline text-sm sm:text-base text-ink-muted">
                Our Department Heads are the experts at the helm, managing their teams and ensuring the successful execution of all club initiatives within their domain.
              </p>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3.5 sm:gap-6">
              {headsData.map((member, index) => (
                <TeamCard key={member.name} index={index} {...member} />
              ))}
            </div>
          </div>

          {/* Tier 03: Co-heads */}
          <div className="pt-10 sm:pt-12 border-t border-line">
            <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-10">
              <p className="text-eyebrow text-accent mb-2">TIER · 03</p>
              <h3 className="text-display text-2xl sm:text-3xl text-ink mb-3">Co-heads</h3>
              <p className="text-tagline text-sm sm:text-base text-ink-muted">
                The dynamic force supporting our leaders, the Co-heads are instrumental in day-to-day management, fostering teamwork, and driving departmental projects forward.
              </p>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3.5 sm:gap-6">
              {coHeadsData.map((member, index) => (
                <TeamCard key={member.name} index={index} {...member} />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3. MEET OUR INTERNS */}
      <section className="relative bg-bg section-pad border-b border-line">
        <div className="container-shell relative z-content">
          <SectionHeader
            eyebrow="MILESTONES · 03"
            title={
              <>
                Meet Our <em className="text-emphasis">Interns</em>
              </>
            }
            align="center"
          />

          <Card hoverable={false} variant="surface" className="p-6 sm:p-10 mb-10">
            <div className="flex flex-col md:flex-row items-center gap-10">
              <div className="md:w-3/5 space-y-4">
                <Badge variant="soft">15 INTERNS · RIGELX INFOTECH</Badge>
                <p className="text-ink-muted text-base sm:text-lg leading-relaxed">
                  The <b>DevOps Club</b> of A. P. Shah Institute of Technology is thrilled to celebrate a significant milestone. We extend our heartiest congratulations to our 15 dedicated students who have successfully completed an impactful <b>internship at RigelX Infotech Private Limited.</b> This collaboration provided an unparalleled opportunity for our members to gain critical hands-on industry experience and apply their skills to solve real-world challenges. We are immensely proud of their hard work, dedication, and professional growth throughout this journey.
                </p>
              </div>
              <div className="md:w-2/5 w-full flex justify-center">
                <ImageSlider />
              </div>
            </div>
          </Card>

          <InternsMarquee />
        </div>
      </section>

      {/* 4. OUR CLUB EXPERTISE */}
      <section className="relative bg-surface section-pad">
        <div className="container-shell relative z-content">
          <SectionHeader
            eyebrow="TOOLING · 04"
            title={
              <>
                Our Club <em className="text-emphasis">Expertise</em>
              </>
            }
            tagline="We focus on hands-on learning with the industry's most essential DevOps tools, preparing our members for real-world challenges."
            align="center"
          />
          <ToolsSlider />
        </div>
      </section>
    </div>
  );
};

export default About;
