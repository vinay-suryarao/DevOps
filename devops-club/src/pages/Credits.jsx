import React from 'react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';

import mentorImg from '../assets/vishal.png';
import vinayImg from '../assets/Technical_Vinay.png';
import deepImg from '../assets/Deep.png';
import rumizaImg from '../assets/Rumiza.png';
import Technicalcohead_Ismaeel from '../assets/Technicalcohead_Ismaeel.png';
import { Badge, Card, EditorialBackground, SectionHeader } from '../components/ui';

const ProfileCard = ({ name, role, imageUrl, githubUrl, linkedinUrl, index, isMentor = false }) => (
  <Card className="group flex flex-col">
    <div className="h-16 sm:h-24 bg-accent bg-editorial-grid-navy relative">
      {isMentor ? (
        <div className="absolute top-3 left-4">
          <Badge variant="on-navy">MENTOR</Badge>
        </div>
      ) : (
        <span
          aria-hidden="true"
          className="absolute top-3 right-4 font-display font-extrabold text-xs sm:text-sm text-on-accent/55"
        >
          {String(index + 1).padStart(2, '0')}
        </span>
      )}
    </div>

    <div className="-mt-10 sm:-mt-14 mx-auto w-20 h-20 sm:w-28 sm:h-28 rounded-full p-1 bg-bg border-2 border-accent/30 shadow-navy-md overflow-hidden relative z-10">
      <img
        src={imageUrl}
        alt={`Profile of ${name}`}
        className="w-full h-full rounded-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-300"
      />
    </div>

    <div className="pt-3 sm:pt-4 pb-5 sm:pb-6 px-3.5 sm:px-5 text-center flex flex-col flex-1">
      <h3 className="text-display text-base sm:text-2xl text-ink">{name}</h3>
      <p className="text-tagline text-xs sm:text-sm text-ink-muted mt-1">{role}</p>

      <div className="mt-5 pt-4 border-t border-line flex justify-center gap-3">
        <a
          href={githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${name}'s Github Profile`}
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-line bg-surface text-ink hover:bg-accent hover:text-on-accent hover:border-accent transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
        >
          <FaGithub size={18} />
        </a>
        <a
          href={linkedinUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${name}'s LinkedIn Profile`}
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-line bg-surface text-ink hover:bg-accent hover:text-on-accent hover:border-accent transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
        >
          <FaLinkedin size={18} />
        </a>
      </div>
    </div>
  </Card>
);

export default function Credits() {
  const team = [
    {
      name: 'Mr. Vishal Badgujar',
      role: 'Mentor',
      imageUrl: mentorImg,
      githubUrl: 'https://github.com/vishal003',
      linkedinUrl: 'https://www.linkedin.com/in/vishalbadgujar/',
    },
    {
      name: 'Vinay Suryarao',
      role: 'Team Lead',
      imageUrl: vinayImg,
      githubUrl: 'https://github.com/vinay-suryarao',
      linkedinUrl: 'https://www.linkedin.com/in/vinay-suryarao/',
    },
    {
      name: 'Sayyeda Rumiza',
      role: 'Core Member',
      imageUrl: rumizaImg,
      githubUrl: 'https://github.com/RumizaSayyeda',
      linkedinUrl: 'https://www.linkedin.com/in/sayyeda-rumiza-0b08b727a/',
    },
    {
      name: 'Deep Varkute',
      role: 'Core Member',
      imageUrl: deepImg,
      githubUrl: 'https://github.com/Deep-0491',
      linkedinUrl: 'https://www.linkedin.com/in/deep-varkute-b59a49374/',
    },
    {
      name: 'Isameel Shaikh',
      role: 'Core Member',
      imageUrl: Technicalcohead_Ismaeel,
      githubUrl: 'https://github.com/ismaeeeelshaikh',
      linkedinUrl: 'http://www.linkedin.com/in/ismaeel-shaikh-04a141286',
    },
  ];

  const mentor = team[0];
  const members = team.slice(1);

  return (
    <div className="relative bg-bg text-ink section-pad overflow-hidden">
      <EditorialBackground glyph="</>" secondaryGlyph="CREDITS" />

      <div className="container-shell relative z-content">
        <SectionHeader
          eyebrow="CREDITS · 01"
          title={
            <>
              Meet The <em className="text-emphasis">Team</em>
            </>
          }
          tagline="The brilliant minds behind the APSIT DevOps Club website."
          align="center"
        />

        <div className="mb-16">
          <div className="text-center mb-10">
            <p className="text-eyebrow text-accent mb-2">BUILDERS · 01</p>
            <h2 className="text-display text-3xl text-ink">Core Team</h2>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-8">
            {members.map((member, idx) => (
              <ProfileCard key={member.name} index={idx} {...member} />
            ))}
          </div>
        </div>

        <div className="pt-12 border-t border-line">
          <div className="text-center mb-10">
            <p className="text-eyebrow text-accent mb-2">GUIDANCE · 02</p>
            <h2 className="text-display text-3xl text-ink">Our Mentor</h2>
          </div>
          <div className="flex justify-center">
            <div className="w-full max-w-sm">
              <ProfileCard index={0} isMentor {...mentor} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
