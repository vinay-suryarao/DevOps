import { useState, useRef, useEffect, useMemo, useCallback } from 'react';
import {
  getEventsListing,
  getEventById,
  registerForEvent,
  getCachedEventsListing,
  registerEventsUpdateCallback,
  unregisterEventsUpdateCallback,
} from '../db/neonService';
import {
  Calendar,
  Clock,
  MapPin,
  Globe,
  ArrowLeft,
  Download,
  Search,
  UserCheck,
  MessageSquare,
} from 'lucide-react';
import BrochuresSection from '../components/BrochureViewer';
import {
  Badge,
  Button,
  Card,
  EditorialBackground,
  Input,
  Modal,
  SectionHeader,
  Select,
  Skeleton,
  Textarea,
} from '../components/ui';

const departments = [
  'Select Your Department',
  'Information Technology',
  'Computer Engineering',
  'Data Science Engineering',
  'Mechanical Engineering',
  'Civil Engineering',
  'AI/ML Engineering',
];

const FilterControls = ({ tempFilters, onTempFilterChange, onApply, onFeedbackClick }) => {
  const handleSearchKeyDown = (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      onApply();
    }
  };

  return (
    <div className="w-full max-w-4xl mx-auto mb-14 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 sm:gap-4">
      <div className="relative flex-grow">
        <Search
          className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-ink-muted pointer-events-none"
          aria-hidden="true"
        />
        <input
          type="text"
          id="search"
          name="search"
          aria-label="Search for events"
          placeholder="Search for events and press Enter..."
          value={tempFilters.search}
          onChange={onTempFilterChange}
          onKeyDown={handleSearchKeyDown}
          className="w-full bg-bg border border-line rounded-full shadow-navy-sm pl-12 pr-5 py-3.5 text-sm sm:text-base text-ink placeholder:text-ink-muted/60 focus:outline-none focus:border-accent focus:ring-2 focus:ring-accent/20"
        />
      </div>

      <Button
        onClick={onFeedbackClick}
        variant="primary"
        size="lg"
        className="shrink-0"
        title="Give Feedback"
      >
        <span className="inline-flex items-center gap-2">
          <MessageSquare size={15} aria-hidden="true" />
          Feedback
        </span>
      </Button>
    </div>
  );
};

const CustomSelect = ({ id, options, value, onChange }) => {
  const [isOpen, setIsOpen] = useState(false);
  const selectRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (selectRef.current && !selectRef.current.contains(event.target)) setIsOpen(false);
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSelect = (optionValue) => {
    onChange(id, optionValue);
    setIsOpen(false);
  };

  return (
    <div className="relative" ref={selectRef}>
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="w-full px-4 py-3 text-left text-sm sm:text-base bg-bg border border-line rounded-control text-ink focus:border-accent focus:ring-2 focus:ring-accent/20 focus:outline-none transition-all duration-200 flex justify-between items-center"
      >
        <span className="truncate">{value}</span>
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={`text-ink-muted transition-transform duration-200 shrink-0 ${
            isOpen ? 'rotate-180' : ''
          }`}
        >
          <polyline points="6 9 12 15 18 9" />
        </svg>
      </button>
      {isOpen && (
        <ul className="absolute z-30 w-full mt-1 bg-bg border border-line rounded-control shadow-navy-lg max-h-60 overflow-auto">
          {options.map((option) => (
            <li
              key={option}
              onClick={() => handleSelect(option)}
              className="px-4 py-2.5 text-sm text-ink hover:bg-accent-soft hover:text-accent cursor-pointer transition-colors"
            >
              {option}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

// --- Feedback Modal ---
const FeedbackModal = ({ dynamicEvents, onClose }) => {
  const defaultEvent = dynamicEvents.length > 1 ? dynamicEvents[1] : 'Select Event';
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    moodleId: '',
    department: departments[0],
    event: defaultEvent,
    feedback: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [submissionStatus, setSubmissionStatus] = useState(null);
  const [statusMessage, setStatusMessage] = useState('');
  const [currentDate] = useState(
    new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })
  );

  const handleChange = (e) => {
    const { id, value } = e.target;
    setFormData((prev) => ({ ...prev, [id]: value }));
  };

  const handleSelectChange = (id, value) => {
    setFormData((prev) => ({ ...prev, [id]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (submitting) return;

    if (formData.event === 'Select Event' || !formData.event) {
      alert('Please select a specific event from the dropdown.');
      return;
    }
    if (formData.department === 'Select Your Department' || !formData.department) {
      alert('Please select your department.');
      return;
    }

    setSubmitting(true);
    setSubmissionStatus(null);
    setStatusMessage('');

    const GOOGLE_SCRIPT_URL = import.meta.env.VITE_EVENTS_FEEDBACK_SCRIPT_URL;

    if (!GOOGLE_SCRIPT_URL) {
      setSubmitting(false);
      setSubmissionStatus('error');
      setStatusMessage(
        'Feedback script URL is not configured. Please set VITE_EVENTS_FEEDBACK_SCRIPT_URL in .env.'
      );
      return;
    }

    const dataToSubmit = new FormData();
    dataToSubmit.append('Date', currentDate);
    dataToSubmit.append('Name', formData.name);
    dataToSubmit.append('Email', formData.email);
    dataToSubmit.append('MoodleID', formData.moodleId);
    dataToSubmit.append('Department', formData.department);
    dataToSubmit.append('Event', formData.event);
    dataToSubmit.append('Feedback', formData.feedback);

    try {
      const res = await fetch(GOOGLE_SCRIPT_URL, {
        method: 'POST',
        body: dataToSubmit,
      });

      if (!res.ok && res.status !== 0) {
        if (res.status === 401) {
          throw new Error(
            "HTTP 401: Google Apps Script requires 'Who has access: Anyone' in its deployment settings."
          );
        }
        throw new Error(`Server returned HTTP ${res.status}`);
      }

      const data = await res.json();
      if (data.result === 'success') {
        setSubmissionStatus('success');
        setStatusMessage('Thank you! Your feedback has been recorded.');
        setFormData({
          name: '',
          email: '',
          moodleId: '',
          department: departments[0],
          event: defaultEvent,
          feedback: '',
        });
        setTimeout(() => {
          onClose();
        }, 2000);
      } else {
        throw new Error(data.message || 'Unknown error returned by Apps Script.');
      }
    } catch (err) {
      console.error('Feedback Submission Error:', err);
      setSubmissionStatus('error');
      setStatusMessage(
        err.message?.includes('401')
          ? "Deployment authorization error: Google Apps Script must be deployed with 'Who has access: Anyone'."
          : err.message || 'Could not connect to Google Sheets. Please verify the Web App deployment.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Modal
      onClose={onClose}
      eyebrow="EVENT FEEDBACK"
      title="Share Your Feedback"
      maxWidth="max-w-2xl"
    >
      <form onSubmit={handleSubmit} className="space-y-5 text-left">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <Input
            type="text"
            id="name"
            label="Your Name"
            placeholder="Your Name"
            value={formData.name}
            onChange={handleChange}
            required
          />
          <Input
            type="email"
            id="email"
            label="Your Email"
            placeholder="Your Email"
            value={formData.email}
            onChange={handleChange}
            required
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <Input
            type="text"
            id="moodleId"
            label="Moodle ID"
            placeholder="Moodle ID"
            value={formData.moodleId}
            onChange={handleChange}
            required
          />
          <div>
            <span className="block font-body font-semibold text-[11px] uppercase tracking-[0.15em] text-ink mb-2">
              Department
            </span>
            <CustomSelect
              id="department"
              options={departments}
              value={formData.department}
              onChange={handleSelectChange}
            />
          </div>
        </div>

        <div>
          <span className="block font-body font-semibold text-[11px] uppercase tracking-[0.15em] text-ink mb-2">
            Select Event
          </span>
          <CustomSelect
            id="event"
            options={dynamicEvents}
            value={formData.event}
            onChange={handleSelectChange}
          />
        </div>

        <Textarea
          id="feedback"
          label="Detailed Feedback"
          placeholder="Share your detailed feedback..."
          value={formData.feedback}
          onChange={handleChange}
          required
          rows={5}
        />

        {submissionStatus === 'success' && (
          <div className="p-3.5 rounded-control border border-[var(--status-success-line)] bg-[var(--status-success-bg)] text-[var(--status-success-ink)] text-sm text-center font-medium">
            {statusMessage || 'Success! Thank you for your feedback.'}
          </div>
        )}
        {submissionStatus === 'error' && (
          <div className="p-3.5 rounded-control border border-[var(--status-error-line)] bg-[var(--status-error-bg)] text-[var(--status-error-ink)] text-sm text-center font-medium">
            {statusMessage || 'Error! Could not submit. Please check configuration.'}
          </div>
        )}

        <div className="text-center pt-2">
          <Button type="submit" disabled={submitting} size="lg" showArrow={!submitting}>
            {submitting ? 'Sending...' : 'Submit Feedback'}
          </Button>
        </div>
      </form>
    </Modal>
  );
};

// --- Registration Form with Neon DB & Google Sheets Dual-Save ---
const RegistrationForm = ({ event, onClose }) => {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [formData, setFormData] = useState({
    Event: event.name,
    FullName: '',
    Email: '',
    Phone: '',
    MoodleID: '',
    Semester: '',
    Branch: '',
    Division: '',
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrorMessage('');

    try {
      // 1. Save directly to Neon PostgreSQL Database
      await registerForEvent({
        eventId: event.id,
        eventName: event.name,
        fullName: formData.FullName,
        email: formData.Email,
        phone: formData.Phone,
        moodleId: formData.MoodleID,
        semester: formData.Semester,
        branch: formData.Branch,
        division: formData.Division,
      });

      // 2. Also send to Google Apps Script webhook
      const scriptURL = import.meta.env.VITE_EVENTS_REGISTRATION_SCRIPT_URL;
      if (scriptURL) {
        const params = new URLSearchParams();
        for (const key in formData) {
          params.append(key, formData[key]);
        }
        try {
          await fetch(scriptURL, {
            method: 'POST',
            mode: 'no-cors',
            headers: {
              'Content-Type': 'application/x-www-form-urlencoded',
            },
            body: params.toString(),
          });
        } catch (sheetErr) {
          console.warn('Google Sheets background sync notice:', sheetErr);
        }
      }

      setIsSubmitted(true);
    } catch (error) {
      console.error('Error submitting registration:', error);
      setErrorMessage(
        error.message || 'An error occurred during registration. Please try again.'
      );
      alert(`An error occurred during registration: ${error.message}`);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Modal onClose={onClose} eyebrow="EVENT REGISTRATION" title={event.name} maxWidth="max-w-lg">
      {isSubmitted ? (
        <div className="text-center py-4 space-y-4">
          <div className="w-16 h-16 bg-[var(--status-success-bg)] text-[var(--status-success-ink)] border border-[var(--status-success-line)] rounded-full flex items-center justify-center mx-auto text-2xl font-bold">
            ✓
          </div>
          <h3 className="text-display text-2xl text-ink">Registration Confirmed!</h3>
          <p className="text-ink-muted text-sm sm:text-base">
            Thank you for registering for{' '}
            <span className="font-semibold text-ink">{event.name}</span>.
          </p>
          <p className="text-tagline text-xs text-ink-muted">
            Your registration has been securely stored in the database.
          </p>
          <div className="pt-2">
            <Button onClick={onClose} variant="primary" size="md">
              Close
            </Button>
          </div>
        </div>
      ) : (
        <div className="text-left">
          <div className="p-3.5 bg-surface border border-line rounded-control mb-6">
            <p className="text-eyebrow text-ink-muted mb-1">You are registering for:</p>
            <p className="font-display font-bold text-lg uppercase text-accent">{event.name}</p>
          </div>

          {errorMessage && (
            <div className="p-3 bg-[var(--status-error-bg)] border border-[var(--status-error-line)] text-[var(--status-error-ink)] rounded-control mb-4 text-sm">
              {errorMessage}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <Input
              type="text"
              name="FullName"
              label="Full Name"
              value={formData.FullName}
              onChange={handleInputChange}
              required
            />
            <Input
              type="email"
              name="Email"
              label="Email Address"
              value={formData.Email}
              onChange={handleInputChange}
              required
            />
            <Input
              type="tel"
              name="Phone"
              label="Phone Number"
              value={formData.Phone}
              onChange={handleInputChange}
              required
              pattern="[0-9]{10}"
              helper="10-digit mobile number"
            />
            <Input
              type="text"
              name="MoodleID"
              label="Moodle ID"
              value={formData.MoodleID}
              onChange={handleInputChange}
              required
            />

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <Select
                name="Semester"
                label="Semester"
                value={formData.Semester}
                onChange={handleInputChange}
                required
              >
                <option value="">Select</option>
                {[...Array(8).keys()].map((i) => (
                  <option key={i + 1} value={i + 1}>
                    {i + 1}
                  </option>
                ))}
              </Select>

              <Select
                name="Branch"
                label="Branch"
                value={formData.Branch}
                onChange={handleInputChange}
                required
              >
                <option value="">Select</option>
                <option value="Computer">Computer</option>
                <option value="IT">IT</option>
                <option value="AIML">AIML</option>
                <option value="Data Science">Data Science</option>
                <option value="Mechanical">Mechanical</option>
                <option value="Civil">Civil</option>
              </Select>

              <Select
                name="Division"
                label="Division"
                value={formData.Division}
                onChange={handleInputChange}
                required
              >
                <option value="">Select</option>
                <option value="A">A</option>
                <option value="B">B</option>
                <option value="C">C</option>
              </Select>
            </div>

            <div className="text-right pt-4">
              <Button type="submit" disabled={isSubmitting} size="lg" showArrow={!isSubmitting}>
                {isSubmitting ? 'Submitting...' : 'Submit Registration'}
              </Button>
            </div>
          </form>
        </div>
      )}
    </Modal>
  );
};

// --- Event Cards ---
const EventCard = ({ event, onRegister, index }) => (
  <Card number={index + 1} numberOnImage className="group flex flex-col text-left">
    <div className="relative aspect-video w-full overflow-hidden bg-surface">
      <img
        src={event.posterUrl}
        alt={event.name}
        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
        loading="eager"
        decoding="async"
        onError={(e) => {
          e.target.src = 'https://placehold.co/600x400/0B2A6F/FFFFFF?text=Event';
        }}
      />
      <div className="absolute top-3 left-3">
        <Badge variant="navy">{event.mode || 'Offline'}</Badge>
      </div>
    </div>

    <div className="p-6 flex flex-col flex-grow">
      <h3 className="text-display text-xl sm:text-2xl text-ink mb-3">{event.name}</h3>
      <div className="border-t border-line pt-4 space-y-2 text-sm text-ink-muted">
        <p className="flex items-center gap-2">
          <Calendar className="w-4 h-4 text-accent shrink-0" aria-hidden="true" />
          <span>
            {new Date(event.date).toLocaleDateString('en-GB', {
              day: 'numeric',
              month: 'long',
              year: 'numeric',
            })}
          </span>
        </p>
        {event.time && (
          <p className="flex items-center gap-2">
            <Clock className="w-4 h-4 text-accent shrink-0" aria-hidden="true" />
            <span>{event.time}</span>
          </p>
        )}
        <p className="flex items-center gap-2">
          {event.mode === 'Offline' ? (
            <MapPin className="w-4 h-4 text-accent shrink-0" aria-hidden="true" />
          ) : (
            <Globe className="w-4 h-4 text-accent shrink-0" aria-hidden="true" />
          )}
          <span>{event.location}</span>
        </p>
      </div>

      <div className="mt-auto pt-6">
        <Button onClick={onRegister} variant="primary" className="w-full" showArrow>
          Register Now
        </Button>
      </div>
    </div>
  </Card>
);

const CompactPastEventCard = ({ event, onViewMore, onPrefetch, index }) => (
  <Card
    variant="surface"
    number={index + 1}
    numberOnImage
    onMouseEnter={() => onPrefetch && onPrefetch(event.id)}
    className="group flex flex-col text-left"
  >
    <div className="relative aspect-video w-full overflow-hidden bg-surface-2">
      <img
        src={event.cardImageUrl}
        alt={event.name}
        className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-300"
        loading="lazy"
        decoding="async"
        onError={(e) => {
          e.target.src = 'https://placehold.co/400x400/0B2A6F/FFFFFF?text=Past+Event';
        }}
      />
      <div className="absolute inset-0 flex items-center justify-center bg-ink/35 opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none">
        <span className="rounded-full bg-bg px-3.5 py-1.5 font-body font-semibold text-[11px] uppercase tracking-[0.14em] text-ink shadow-navy-sm">
          View Detail +
        </span>
      </div>
    </div>

    <div className="p-3.5 sm:p-5 flex flex-col flex-grow w-full">
      <h3 className="text-display text-sm sm:text-lg text-ink mb-1 sm:mb-1.5 truncate">{event.name}</h3>
      <p className="flex items-center gap-1.5 text-[11px] sm:text-xs text-ink-muted mb-3 sm:mb-4">
        <Calendar className="w-3.5 h-3.5 text-accent shrink-0" aria-hidden="true" />
        <span>
          {new Date(event.date).toLocaleDateString('en-GB', {
            day: 'numeric',
            month: 'short',
            year: 'numeric',
          })}
        </span>
      </p>
      <div className="mt-auto">
        <Button
          onClick={onViewMore}
          onMouseEnter={() => onPrefetch && onPrefetch(event.id)}
          variant="outline"
          size="sm"
          className="w-full"
          showArrow
        >
          View More
        </Button>
      </div>
    </div>
  </Card>
);

const PastEventDetail = ({ event, onBack, loadingGallery }) => {
  const heroSrc = event.posterUrl || event.cardImageUrl || '';
  return (
    <div className="relative z-content container-shell max-w-5xl animate-fade-in text-left">
      <div className="mb-8">
        <Button onClick={onBack} variant="outline" size="sm">
          <span className="inline-flex items-center gap-2">
            <ArrowLeft size={16} aria-hidden="true" />
            Back to All Events
          </span>
        </Button>
      </div>

      <Card hoverable={false} className="overflow-hidden shadow-navy-lg">
        {heroSrc ? (
          <img
            src={heroSrc}
            alt={event.name}
            className="w-full h-52 sm:h-64 md:h-96 object-cover border-b border-line"
            loading="eager"
            decoding="async"
            onError={(e) => {
              e.target.src = 'https://placehold.co/1200x800/0B2A6F/FFFFFF?text=Event+Poster';
            }}
          />
        ) : (
          <Skeleton className="w-full h-52 sm:h-64 md:h-96 rounded-none" />
        )}

        <div className="p-5 sm:p-10 md:p-12">
          <Badge variant="soft" className="mb-3">
            EVENT RECAP
          </Badge>
          <h2 className="text-display text-3xl sm:text-4xl text-ink mb-6">{event.name}</h2>

          <div className="flex flex-wrap gap-x-8 gap-y-3 mb-8 pb-6 border-b border-line text-sm text-ink-muted">
            <p className="flex items-center gap-2">
              <Calendar className="w-4 h-4 text-accent" aria-hidden="true" />
              <span>
                Held on{' '}
                {new Date(event.date).toLocaleDateString('en-GB', {
                  day: 'numeric',
                  month: 'long',
                  year: 'numeric',
                })}
              </span>
            </p>
            {event.time && (
              <p className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-accent" aria-hidden="true" />
                <span>Time: {event.time}</span>
              </p>
            )}
            {event.speaker && (
              <p className="flex items-center gap-2">
                <UserCheck className="w-4 h-4 text-accent" aria-hidden="true" />
                <span>
                  Speaker:{' '}
                  <span className="text-tagline text-ink font-medium ml-1">{event.speaker}</span>
                </span>
              </p>
            )}
          </div>

          <div className="mb-10">
            <h3 className="text-display text-2xl text-ink mb-3">Event Highlights</h3>
            <p className="text-ink-muted leading-relaxed whitespace-pre-wrap">{event.brief}</p>
          </div>

          {event.reportUrl && (
            <div className="mb-12">
              <Button href={event.reportUrl} target="_blank" rel="noopener noreferrer" size="lg">
                <span className="inline-flex items-center gap-2">
                  <Download size={18} aria-hidden="true" />
                  Download Event Report
                </span>
              </Button>
            </div>
          )}

          {loadingGallery ? (
            <div className="border-t border-line pt-10">
              <div className="flex items-center justify-center gap-3 mb-8">
                <div className="w-5 h-5 border-2 border-accent border-t-transparent rounded-full animate-spin" />
                <h3 className="text-display text-2xl text-ink">Loading Event Gallery...</h3>
              </div>
              <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-6">
                {[1, 2, 3].map((i) => (
                  <Skeleton key={i} className="w-full h-36 sm:h-56" />
                ))}
              </div>
            </div>
          ) : event.galleryImages && event.galleryImages.length > 0 ? (
            <div className="border-t border-line pt-10 animate-fade-in">
              <h3 className="text-display text-2xl sm:text-3xl text-center text-ink mb-8">
                Event Gallery
              </h3>
              <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-6">
                {event.galleryImages.map((imgSrc, index) => (
                  <div
                    key={index}
                    className="overflow-hidden rounded-card border border-line bg-surface shadow-navy-sm"
                  >
                    <img
                      src={imgSrc}
                      alt={`${event.name} gallery image ${index + 1}`}
                      className="w-full h-36 sm:h-56 object-cover hover:scale-105 transition-transform duration-300"
                      loading={index < 3 ? 'eager' : 'lazy'}
                      decoding="async"
                    />
                  </div>
                ))}
              </div>
            </div>
          ) : null}
        </div>
      </Card>
    </div>
  );
};

// --- Main View Component ---
const MainEventsView = ({
  upcomingEvents,
  pastEvents,
  onRegister,
  onViewMore,
  onPrefetch,
  totalEventsCount,
  filteredEventsCount,
}) => (
  <>
    {totalEventsCount > 0 && filteredEventsCount === 0 && (
      <Card hoverable={false} variant="surface" className="mb-12 max-w-2xl mx-auto p-5 text-center">
        <p className="font-semibold text-sm text-ink">
          No events match your current filters. Try adjusting your search.
        </p>
      </Card>
    )}

    <BrochuresSection />

    <section className="mb-20">
      <SectionHeader
        eyebrow="UPCOMING · 02"
        title={
          <>
            Upcoming Events &amp; <em className="text-emphasis">Workshops</em>
          </>
        }
        align="center"
      />
      {upcomingEvents.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {upcomingEvents.map((event, idx) => (
            <EventCard
              key={event.id}
              index={idx}
              event={event}
              onRegister={() => onRegister(event)}
            />
          ))}
        </div>
      ) : (
        <Card hoverable={false} variant="surface" className="p-10 text-center max-w-2xl mx-auto">
          <p className="text-tagline text-ink-muted">
            No upcoming events scheduled. Check back soon!
          </p>
        </Card>
      )}
    </section>

    <section>
      <SectionHeader
        eyebrow="ARCHIVE · 03"
        title={
          <>
            Past Events <em className="text-emphasis">Gallery</em>
          </>
        }
        align="center"
      />
      {pastEvents.length > 0 ? (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-6">
          {pastEvents.map((event, idx) => (
            <CompactPastEventCard
              key={event.id}
              index={idx}
              event={event}
              onViewMore={() => onViewMore(event)}
              onPrefetch={onPrefetch}
            />
          ))}
        </div>
      ) : (
        <Card hoverable={false} variant="surface" className="p-10 text-center max-w-2xl mx-auto">
          <p className="text-tagline text-ink-muted">No past events to display.</p>
        </Card>
      )}
    </section>
  </>
);

const EventsSkeletonView = () => (
  <div className="relative z-content container-shell">
    <div className="w-full max-w-4xl mx-auto mb-12 sm:mb-14 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 sm:gap-4">
      <Skeleton className="h-[50px] sm:h-[52px] rounded-full flex-grow" />
      <Skeleton className="h-[46px] sm:h-[52px] w-full sm:w-36 rounded-full" />
    </div>

    <SectionHeader eyebrow="UPCOMING · 02" title="Upcoming Events & Workshops" align="center" />
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
      {[1, 2, 3].map((i) => (
        <Card key={i} hoverable={false} className="overflow-hidden">
          <Skeleton className="w-full aspect-video rounded-none" />
          <div className="p-6 space-y-4">
            <Skeleton className="h-7 w-3/4" />
            <Skeleton className="h-4 w-1/2" />
            <Skeleton className="h-11 w-full rounded-full mt-4" />
          </div>
        </Card>
      ))}
    </div>

    <SectionHeader eyebrow="ARCHIVE · 03" title="Past Events Gallery" align="center" />
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-6">
      {[1, 2, 3, 4].map((i) => (
        <Card key={i} hoverable={false} variant="surface" className="overflow-hidden">
          <Skeleton className="w-full aspect-video rounded-none" />
          <div className="p-3.5 sm:p-5 space-y-2.5 sm:space-y-3">
            <Skeleton className="h-4 sm:h-5 w-4/5" />
            <Skeleton className="h-3.5 sm:h-4 w-1/2" />
            <Skeleton className="h-8 sm:h-9 w-full rounded-full mt-2" />
          </div>
        </Card>
      ))}
    </div>
  </div>
);

export default function Events() {
  const cachedOnMount = getCachedEventsListing();
  const hasCache = cachedOnMount && cachedOnMount.length > 0;
  const [allEvents, setAllEvents] = useState(hasCache ? cachedOnMount : []);
  const [loading, setLoading] = useState(!hasCache);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [viewingPastEvent, setViewingPastEvent] = useState(null);
  const [isFeedbackFormOpen, setIsFeedbackFormOpen] = useState(false);

  const eventCache = useRef({});
  const [loadingGallery, setLoadingGallery] = useState(false);

  const initialFilters = { search: '' };
  const [activeFilters, setActiveFilters] = useState(initialFilters);
  const [tempFilters, setTempFilters] = useState(initialFilters);

  const prefetchEvent = useCallback(async (id) => {
    if (!id || eventCache.current[id]) return eventCache.current[id];
    try {
      const fullEvent = await getEventById(id);
      if (fullEvent) {
        eventCache.current[id] = fullEvent;
      }
      return fullEvent;
    } catch (e) {
      console.warn('Prefetch failed for event', id, e);
      return null;
    }
  }, []);

  useEffect(() => {
    let isMounted = true;
    const fetchEvents = async () => {
      const cached = getCachedEventsListing();
      if (!cached || cached.length === 0) {
        setLoading(true);
      }
      try {
        const eventsData = await getEventsListing();
        if (isMounted) {
          setAllEvents(eventsData);
          setLoading(false);
        }

        const past = eventsData.filter((e) => e.type === 'past');
        if (past.length > 0) {
          setTimeout(() => {
            past.forEach((p) => prefetchEvent(p.id));
          }, 200);
        }
      } catch (error) {
        console.error('Error fetching events: ', error);
        if (isMounted) setLoading(false);
      }
    };
    fetchEvents();

    const handleFreshData = (freshEvents) => {
      if (!isMounted) return;
      setAllEvents(freshEvents);
      setLoading(false);
      eventCache.current = {};
      if (viewingPastEvent?.id) {
        const matching = freshEvents.find((e) => e.id === viewingPastEvent.id);
        if (matching) {
          getEventById(viewingPastEvent.id, true)
            .then((fullUpdated) => {
              if (isMounted && fullUpdated) {
                setViewingPastEvent(fullUpdated);
              }
            })
            .catch(() => {});
        }
      }
    };
    registerEventsUpdateCallback(handleFreshData);

    return () => {
      isMounted = false;
      unregisterEventsUpdateCallback(handleFreshData);
    };
  }, [prefetchEvent, viewingPastEvent?.id]);

  useEffect(() => {
    if (viewingPastEvent) {
      window.scrollTo(0, 0);
    }
  }, [viewingPastEvent]);

  const filteredEvents = useMemo(() => {
    return allEvents.filter((event) => {
      return event.name.toLowerCase().includes(activeFilters.search.toLowerCase());
    });
  }, [allEvents, activeFilters]);

  const handleTempFilterChange = (e) => {
    const { name, value } = e.target;
    setTempFilters((prev) => ({ ...prev, [name]: value }));
  };

  const handleApplyFilters = () => {
    setActiveFilters(tempFilters);
  };

  const handleRegisterClick = (event) => {
    setSelectedEvent(event);
    setIsFormOpen(true);
  };
  const handleCloseForm = () => {
    setIsFormOpen(false);
    setSelectedEvent(null);
  };

  const handleViewMoreClick = (event) => {
    setViewingPastEvent(event);
    setLoadingGallery(true);

    getEventById(event.id)
      .then((fullEvent) => {
        if (fullEvent) {
          eventCache.current[event.id] = fullEvent;
          setViewingPastEvent(fullEvent);
        }
        setLoadingGallery(false);
      })
      .catch(() => {
        setLoadingGallery(false);
      });
  };

  const handleBackToList = () => {
    setViewingPastEvent(null);
  };

  const handleOpenFeedbackForm = () => setIsFeedbackFormOpen(true);
  const handleCloseFeedbackForm = () => setIsFeedbackFormOpen(false);

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const upcomingEvents = filteredEvents.filter(
    (e) => e.type === 'upcoming' && new Date(e.date) >= today
  );
  const pastEvents = filteredEvents.filter((e) => e.type === 'past');
  const feedbackFormEventsList = [
    'Select Event',
    ...Array.from(new Set(allEvents.map((e) => e.name).filter(Boolean))),
  ];

  const renderContent = () => {
    if (loading && allEvents.length === 0) {
      return <EventsSkeletonView />;
    }
    if (viewingPastEvent) {
      return (
        <PastEventDetail
          event={viewingPastEvent}
          onBack={handleBackToList}
          loadingGallery={loadingGallery}
        />
      );
    }
    return (
      <div className="relative z-content container-shell text-center pt-10 sm:pt-0">
        <FilterControls
          tempFilters={tempFilters}
          onTempFilterChange={handleTempFilterChange}
          onApply={handleApplyFilters}
          onFeedbackClick={handleOpenFeedbackForm}
        />
        <MainEventsView
          upcomingEvents={upcomingEvents}
          pastEvents={pastEvents}
          onRegister={handleRegisterClick}
          onViewMore={handleViewMoreClick}
          onPrefetch={prefetchEvent}
          totalEventsCount={allEvents.length}
          filteredEventsCount={filteredEvents.length}
        />
      </div>
    );
  };

  return (
    <>
      <main className="relative min-h-screen bg-bg text-ink section-pad overflow-hidden font-body">
        <EditorialBackground glyph="EVENTS" secondaryGlyph="03/" />
        {renderContent()}
      </main>
      {isFormOpen && <RegistrationForm event={selectedEvent} onClose={handleCloseForm} />}
      {isFeedbackFormOpen && (
        <FeedbackModal
          dynamicEvents={feedbackFormEventsList}
          onClose={handleCloseFeedbackForm}
        />
      )}
    </>
  );
}
