import React from 'react';
import certificateImg from '../assets/vishalsir_redhatcertificate.jpeg';
import certificateImg1 from '../assets/sonalmam_redhatcertificate.png';
import shreyashCertificate from '../assets/shreyash_redhatcertificate.jpeg';
import redhatamb1 from '../assets/redhatamb1.jpeg';
import redhatamb2 from '../assets/redhatamb2.jpeg';
import redhatamb3 from '../assets/redhatamb3.jpeg';
import redhatamb4 from '../assets/redhatamb4.jpeg';
import redhatamb5 from '../assets/redhatamb5.jpeg';
import redhatamb6 from '../assets/redhatamb6.jpg';
import redhatamb7 from '../assets/redhatamb7.jpg';
import redhatamb8 from '../assets/redhatamb8.jpg';
import redhatamb9 from '../assets/redhatamb9.jpeg';
import redhatamb10 from '../assets/redhatamb10.jpeg';
import redhatamb11 from '../assets/redhatamb11.jpeg';
import redhatamb12 from '../assets/redhatamb12.jpeg';

import {
  FaCertificate,
  FaUserGraduate,
  FaTrophy,
  FaAward,
  FaUsers,
  FaArrowLeft,
} from 'react-icons/fa';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination, Navigation, Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';
import { Badge, Button, Card, EditorialBackground, SectionHeader } from '../components/ui';

const educators = [
  {
    name: 'Prof. Vishal Badgujar',
    description:
      'Certified as a RED HAT CERTIFIED SYSTEM ADMINISTRATOR (RHCSA) for Red Hat Enterprise Linux 8. Prof. Badgujar brings expertise in system administration, command-line proficiency, and core system services.',
    certificate: certificateImg,
  },
  {
    name: 'Prof. Sonal Jain',
    description:
      'Certified as a RED HAT CERTIFIED SYSTEM ADMINISTRATOR (RHCSA) for Red Hat Enterprise Linux 8. Prof. Jain excels in managing and troubleshooting Linux systems, ensuring robust and efficient operations.',
    certificate: certificateImg1,
  },
];

const Redhat = () => {
  const successStories = [
    {
      type: 'image',
      icon: <FaUserGraduate />,
      title: 'RHA Challenge India Winner',
      name: 'Shreyash Prashant Narvekar',
      description:
        'We are thrilled to announce that Shreyash Prashant Narvekar, a TE IT student, has secured the 2nd rank across all Red Hat Academy students in Maharashtra. His remarkable performance among 69 RHA colleges at the Red Hat Academy India Challenge 2024 also earned A.P. Shah Institute of Technology a prestigious Silver Medal.',
      content: shreyashCertificate,
      alt: "Shreyash Narvekar's Achievement Certificate",
    },
    {
      type: 'slider',
      icon: <FaUsers />,
      title: 'Handover Highlights (2025-2026)',
      name: 'New Ambassador Appointment',
      description:
        'In a significant transition for the APSIT Red Hat Academy, Vinay Narendra Suryarao has been appointed as the Student Ambassador for the 2025-2026 term. This handover recognizes his technical expertise and leadership potential, empowering him to drive open-source innovation and community engagement within the institute.',
      content: [redhatamb9, redhatamb10, redhatamb11, redhatamb12],
      alt: '2025-2026 Ceremony Image',
    },
    {
      type: 'slider',
      icon: <FaUsers />,
      title: 'Handover Highlights (2024-2025)',
      name: 'Ambassador Ceremony',
      description:
        'In a proud moment for APSIT, Shreyash Narvekar was appointed as the Red Hat Academy Student Ambassador for 2024-2025. The official handover ceremony was graced by the Principal, Vice Principal, and department heads, marking a significant step for our open-source initiatives.',
      content: [redhatamb1, redhatamb2, redhatamb3, redhatamb4, redhatamb5],
      alt: '2024-2025 Ceremony Image',
    },
    {
      type: 'slider',
      icon: <FaTrophy />,
      title: 'RHLC Mastery Series Winner',
      name: 'Prof. Vishal Badgujar',
      description:
        'Prof. Vishal Badgujar was honored as a winner in the Red Hat Learning Community (RHLC) Mastery Series contest. This prestigious recognition celebrates his significant contributions and active engagement within the open-source community.',
      content: [redhatamb6, redhatamb7],
      alt: 'Red Hat Learning Community Mastery Series Achievement',
    },
    {
      type: 'image',
      icon: <FaAward />,
      title: 'Recognized Program Educator 2025',
      name: 'Prof. Vishal Badgujar',
      description:
        "In recognition of his unwavering commitment to professional excellence, Prof. Vishal Badgujar earned the '2025 Red Hat Academy - Program Educator' distinction. This honor acknowledges his dedication to fostering an enriching open-source environment.",
      content: redhatamb8,
      alt: '2025 Red Hat Academy Program Educator Badge',
    },
  ];

  return (
    <div className="relative min-h-screen bg-bg text-ink overflow-hidden font-body">
      <EditorialBackground glyph="RHEL" secondaryGlyph="RHCSA" />

      <div className="container-shell relative z-content section-pad">
        <div className="mb-10">
          <Button to="/" variant="outline" size="sm">
            <span className="inline-flex items-center gap-2">
              <FaArrowLeft aria-hidden="true" />
              Back to Home
            </span>
          </Button>
        </div>

        <SectionHeader
          eyebrow="RED HAT ACADEMY · 01"
          title={
            <>
              APSIT <em className="text-emphasis">Red Hat</em> Academy
            </>
          }
          tagline="Explore how our partnership with Red Hat provides students with cutting-edge skills in open-source technologies, straight from the industry leader."
          align="center"
        />

        {/* Certified Instructors */}
        <section className="mb-20">
          <div className="text-center mb-10">
            <p className="text-eyebrow text-accent mb-2">INSTRUCTORS · 02</p>
            <h2 className="text-display text-3xl sm:text-4xl text-ink">
              Red Hat Certified Instructors
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {educators.map((educator, index) => (
              <Card
                key={educator.name}
                variant="navy"
                number={index + 1}
                className="flex flex-col justify-between p-5 sm:p-8"
              >
                <div className="space-y-4 mb-6">
                  <Badge variant="on-navy">
                    <FaCertificate aria-hidden="true" />
                    <span>Red Hat Certification</span>
                  </Badge>
                  <h3 className="text-display text-2xl sm:text-3xl text-on-accent">
                    {educator.name}
                  </h3>
                  <p className="text-on-accent/85 text-sm sm:text-base leading-relaxed">
                    {educator.description}
                  </p>
                </div>
                <div className="rounded-control bg-bg p-2 border border-on-accent/20 overflow-hidden">
                  <img
                    src={educator.certificate}
                    alt={`${educator.name}'s Certificate`}
                    className="w-full h-auto rounded-sm object-contain"
                  />
                </div>
              </Card>
            ))}
          </div>
        </section>

        {/* Success Stories */}
        <section className="pt-14 border-t border-line">
          <div className="text-center mb-10">
            <p className="text-eyebrow text-accent mb-2">ACHIEVEMENTS · 03</p>
            <h2 className="text-display text-3xl sm:text-4xl text-ink">
              Success Stories
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {successStories.map((story, index) => (
              <Card
                key={story.title}
                variant="surface"
                number={index + 1}
                className="flex flex-col p-5 sm:p-8"
              >
                <div className="flex-grow space-y-3 mb-5 sm:mb-6">
                  <Badge variant="soft">
                    {story.icon}
                    <span>{story.title}</span>
                  </Badge>
                  <h3 className="text-display text-xl sm:text-3xl text-ink">
                    {story.name}
                  </h3>
                  <p className="text-ink-muted text-sm sm:text-base leading-relaxed">
                    {story.description}
                  </p>
                </div>

                <div className="mt-auto h-[230px] sm:h-[300px] rounded-card bg-bg border border-line p-2 overflow-hidden">
                  {story.type === 'slider' ? (
                    <Swiper
                      modules={[Navigation, Pagination, Autoplay]}
                      loop
                      autoplay={{ delay: 3500, disableOnInteraction: false }}
                      pagination={{ clickable: true }}
                      navigation
                      className="mySwiper w-full h-full"
                    >
                      {story.content.map((image, i) => (
                        <SwiperSlide key={i}>
                          <img
                            src={image}
                            alt={`${story.alt} ${i + 1}`}
                            className="rounded-control w-full h-full object-contain"
                          />
                        </SwiperSlide>
                      ))}
                    </Swiper>
                  ) : (
                    <img
                      src={story.content}
                      alt={story.alt}
                      className="w-full h-full rounded-control object-contain"
                    />
                  )}
                </div>
              </Card>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};

export default Redhat;
