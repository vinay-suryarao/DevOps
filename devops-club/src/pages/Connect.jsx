import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import {
  Mail,
  Instagram,
  Send,
  Loader,
  CheckCircle,
  AlertTriangle,
  Linkedin,
  ArrowUpRight,
} from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa';
import { Badge, Button, Card, EditorialBackground, SectionHeader } from '../components/ui';

const MotionDiv = motion.div;
const MotionA = motion.a;
const MotionP = motion.p;

const useInView = (options) => {
  const ref = useRef(null);
  const [isInView, setIsInView] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      setIsInView(entry.isIntersecting);
    }, options);

    const currentRef = ref.current;
    if (currentRef) {
      observer.observe(currentRef);
    }

    return () => {
      if (currentRef) {
        observer.unobserve(currentRef);
      }
    };
  }, [ref, options]);

  return [ref, isInView];
};

const AnimatedSection = ({ children, delay = 0 }) => {
  const [ref, isInView] = useInView({ threshold: 0.1 });
  const reducedMotion = useReducedMotion();

  return (
    <MotionDiv
      ref={ref}
      initial={reducedMotion ? false : { opacity: 0, y: 28 }}
      animate={reducedMotion || isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 28 }}
      transition={{ duration: 0.5, delay }}
    >
      {children}
    </MotionDiv>
  );
};

const ContactCard = ({ icon, title, text, href, isExternal = false, delay = 0, index }) => {
  const [ref, isInView] = useInView({ threshold: 0.35 });
  const reducedMotion = useReducedMotion();

  return (
    <MotionA
      ref={ref}
      href={href}
      target={isExternal ? '_blank' : '_self'}
      rel={isExternal ? 'noopener noreferrer' : undefined}
      initial={reducedMotion ? false : { opacity: 0, y: 20 }}
      animate={reducedMotion || isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
      transition={{ duration: 0.4, delay }}
      className="group relative rounded-card-lg border border-line bg-bg p-4 sm:p-6 flex flex-row sm:flex-col items-center sm:items-start gap-3.5 sm:gap-0 text-left transition-all duration-200 hover:-translate-y-1 hover:shadow-navy-lg hover:border-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
    >
      <span
        aria-hidden="true"
        className="hidden sm:block absolute top-4 right-5 font-display font-extrabold text-sm text-accent/35"
      >
        {String(index + 1).padStart(2, '0')}
      </span>
      <div className="sm:mb-4 inline-flex h-11 w-11 sm:h-12 sm:w-12 shrink-0 items-center justify-center rounded-full bg-accent-soft text-accent group-hover:bg-accent group-hover:text-on-accent transition-colors duration-200">
        {icon}
      </div>
      <div className="min-w-0 flex-1 w-full">
        <div className="flex items-center justify-between w-full gap-2">
          <h3 className="text-display text-lg sm:text-xl text-ink">{title}</h3>
          <ArrowUpRight
            size={16}
            className="text-ink-muted group-hover:text-accent group-hover:translate-x-0.5 transition-all shrink-0"
            aria-hidden="true"
          />
        </div>
        <p className="text-xs sm:text-sm text-ink-muted mt-0.5 sm:mt-1 break-words">{text}</p>
      </div>
    </MotionA>
  );
};

const FloatingLabelInput = ({ id, name, type = 'text', label, value, onChange, required, error }) => {
  const [isFocused, setIsFocused] = useState(false);
  const hasValue = value.length > 0;

  return (
    <div className="relative">
      <input
        id={id}
        name={name}
        type={type}
        value={value}
        onChange={onChange}
        onFocus={() => setIsFocused(true)}
        onBlur={() => setIsFocused(false)}
        required={required}
        className={`w-full px-4 pt-6 pb-2.5 text-ink bg-bg rounded-control border transition-colors duration-200 font-body text-sm sm:text-base ${
          error
            ? 'border-[var(--status-error-ink)]'
            : 'border-line focus:border-accent'
        } focus:outline-none focus:ring-2 ${
          error ? 'focus:ring-[var(--status-error-ink)]/20' : 'focus:ring-accent/20'
        }`}
        placeholder=" "
      />
      <label
        htmlFor={id}
        className={`absolute left-4 transition-all duration-200 pointer-events-none font-body ${
          isFocused || hasValue
            ? 'top-2 text-[10px] font-semibold uppercase tracking-[0.14em] text-accent'
            : 'top-4 text-sm text-ink-muted'
        }`}
      >
        {label}
      </label>
      <AnimatePresence>
        {error && (
          <MotionP
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            className="text-tagline text-xs text-[var(--status-error-ink)] mt-1.5"
          >
            {error}
          </MotionP>
        )}
      </AnimatePresence>
    </div>
  );
};

const Connect = () => {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    message: '',
  });
  const [errors, setErrors] = useState({});
  const [submissionStatus, setSubmissionStatus] = useState(null);

  const SCRIPT_URL = import.meta.env.VITE_CONNECT_FORM_SCRIPT_URL;

  const contactDetails = {
    email: 'devopsclub@apsit.edu.in',
    whatsapp: 'https://chat.whatsapp.com/KuhAdgzCJn9EOxNmuBofne?mode=r_t',
    instagram: 'devopsclub_apsit',
    linkedinHandle: 'devopsclub-apsit',
    linkedinUrl: 'https://www.linkedin.com/in/devopsclub-apsit',
  };

  const validate = () => {
    const tempErrors = {};
    if (!formData.firstName) tempErrors.firstName = 'First name is required.';
    if (!formData.lastName) tempErrors.lastName = 'Last name is required.';
    if (!formData.email) {
      tempErrors.email = 'Email is required.';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      tempErrors.email = 'Email is not valid.';
    }
    if (!formData.message) tempErrors.message = 'Message is required.';
    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    setSubmissionStatus('submitting');
    const data = new FormData();
    Object.keys(formData).forEach((key) => data.append(key, formData[key]));

    fetch(SCRIPT_URL, {
      method: 'POST',
      body: data,
    })
      .then((res) => {
        if (res.ok || res.type === 'opaque') {
          return { result: 'success' };
        }
        throw new Error('Network response was not ok.');
      })
      .then(() => {
        setSubmissionStatus('success');
        setFormData({ firstName: '', lastName: '', email: '', message: '' });
        setTimeout(() => setSubmissionStatus(null), 5000);
      })
      .catch(() => {
        setSubmissionStatus('error');
        setTimeout(() => setSubmissionStatus(null), 5000);
      });
  };

  return (
    <div className="relative font-body min-h-screen bg-bg text-ink section-pad overflow-hidden">
      <EditorialBackground glyph="PING" secondaryGlyph="04/" />

      <div className="container-shell relative z-content">
        <SectionHeader
          eyebrow="CONNECT · 01"
          title={
            <>
              Connect <em className="text-emphasis">With Us</em>
            </>
          }
          tagline="We're building the future of tech, together. Join the conversation."
          align="center"
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10 items-stretch">
          {/* Left Panel: Contact Channels */}
          <AnimatedSection>
            <Card variant="surface" hoverable={false} className="p-6 sm:p-10 h-full">
              <div className="mb-8">
                <Badge variant="soft" className="mb-3">
                  CHANNELS · 01
                </Badge>
                <h2 className="text-display text-3xl text-ink">Get In Touch</h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-5">
                <ContactCard
                  index={0}
                  icon={<Mail className="w-6 h-6" />}
                  title="Email Us"
                  text={contactDetails.email}
                  href={`mailto:${contactDetails.email}`}
                  delay={0.05}
                />
                <ContactCard
                  index={1}
                  icon={<FaWhatsapp className="w-6 h-6" />}
                  title="WhatsApp"
                  text="Join our group"
                  href={contactDetails.whatsapp}
                  isExternal
                  delay={0.1}
                />
                <ContactCard
                  index={2}
                  icon={<Instagram className="w-6 h-6" />}
                  title="Instagram"
                  text={`@${contactDetails.instagram}`}
                  href={`https://instagram.com/${contactDetails.instagram}`}
                  isExternal
                  delay={0.15}
                />
                <ContactCard
                  index={3}
                  icon={<Linkedin className="w-6 h-6" />}
                  title="LinkedIn"
                  text={`@${contactDetails.linkedinHandle}`}
                  href={contactDetails.linkedinUrl}
                  isExternal
                  delay={0.2}
                />
              </div>
            </Card>
          </AnimatedSection>

          {/* Right Panel: Interactive Form */}
          <AnimatedSection delay={0.1}>
            <Card hoverable={false} className="p-6 sm:p-10 h-full shadow-navy-md">
              <div className="mb-8">
                <Badge variant="soft" className="mb-3">
                  INQUIRY · 02
                </Badge>
                <h2 className="text-display text-3xl text-ink mb-2">Send a Message</h2>
                <p className="text-tagline text-ink-muted">
                  Have a specific question? Fill out the form below.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-5">
                  <FloatingLabelInput
                    id="firstName"
                    name="firstName"
                    label="First Name"
                    value={formData.firstName}
                    onChange={handleInputChange}
                    required
                    error={errors.firstName}
                  />
                  <FloatingLabelInput
                    id="lastName"
                    name="lastName"
                    label="Last Name"
                    value={formData.lastName}
                    onChange={handleInputChange}
                    required
                    error={errors.lastName}
                  />
                </div>

                <FloatingLabelInput
                  id="email"
                  name="email"
                  type="email"
                  label="Email Address"
                  value={formData.email}
                  onChange={handleInputChange}
                  required
                  error={errors.email}
                />

                <div className="relative">
                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    value={formData.message}
                    onChange={handleInputChange}
                    required
                    className={`w-full px-4 pt-6 pb-2.5 text-ink bg-bg rounded-control border transition-colors duration-200 resize-none font-body text-sm sm:text-base ${
                      errors.message
                        ? 'border-[var(--status-error-ink)]'
                        : 'border-line focus:border-accent'
                    } focus:outline-none focus:ring-2 ${
                      errors.message ? 'focus:ring-[var(--status-error-ink)]/20' : 'focus:ring-accent/20'
                    }`}
                    placeholder=" "
                  />
                  <label
                    htmlFor="message"
                    className={`absolute left-4 transition-all duration-200 pointer-events-none font-body ${
                      formData.message.length > 0
                        ? 'top-2 text-[10px] font-semibold uppercase tracking-[0.14em] text-accent'
                        : 'top-4 text-sm text-ink-muted'
                    }`}
                  >
                    Your Message
                  </label>
                  {errors.message && (
                    <p className="text-tagline text-xs text-[var(--status-error-ink)] mt-1.5">
                      {errors.message}
                    </p>
                  )}
                </div>

                <Button
                  type="submit"
                  disabled={submissionStatus === 'submitting'}
                  size="lg"
                  className="w-full"
                  showArrow={submissionStatus !== 'submitting'}
                >
                  <span className="inline-flex items-center gap-2.5">
                    {submissionStatus === 'submitting' ? (
                      <Loader className="animate-spin w-4 h-4" aria-hidden="true" />
                    ) : (
                      <Send className="w-4 h-4" aria-hidden="true" />
                    )}
                    <span>{submissionStatus === 'submitting' ? 'Sending...' : 'Send Message'}</span>
                  </span>
                </Button>

                <AnimatePresence>
                  {submissionStatus === 'success' && (
                    <MotionDiv
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      className="flex items-center gap-3 text-[var(--status-success-ink)] bg-[var(--status-success-bg)] border border-[var(--status-success-line)] p-4 rounded-control"
                    >
                      <CheckCircle className="w-5 h-5 shrink-0" aria-hidden="true" />
                      <span className="font-medium text-sm">
                        Message sent! We&apos;ll be in touch soon.
                      </span>
                    </MotionDiv>
                  )}
                  {submissionStatus === 'error' && (
                    <MotionDiv
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      className="flex items-center gap-3 text-[var(--status-error-ink)] bg-[var(--status-error-bg)] border border-[var(--status-error-line)] p-4 rounded-control"
                    >
                      <AlertTriangle className="w-5 h-5 shrink-0" aria-hidden="true" />
                      <span className="font-medium text-sm">
                        Something went wrong. Please try again.
                      </span>
                    </MotionDiv>
                  )}
                </AnimatePresence>
              </form>
            </Card>
          </AnimatedSection>
        </div>
      </div>
    </div>
  );
};

export default Connect;
