import React, { useState, useEffect } from 'react';
import { getHackathons } from '../db/neonService';
import { Calendar, Users } from 'lucide-react';
import {
  Badge,
  Button,
  Card,
  EditorialBackground,
  Input,
  Modal,
  SectionHeader,
  Skeleton,
} from '../components/ui';

const googleScriptUrl = import.meta.env.VITE_HACKATHON_REGISTRATION_SCRIPT_URL;

export default function Hackathons() {
  const [hackathons, setHackathons] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isRegFormOpen, setRegFormOpen] = useState(false);
  const [selectedHackathon, setSelectedHackathon] = useState(null);

  useEffect(() => {
    const fetchHackathons = async () => {
      setLoading(true);
      try {
        const data = await getHackathons(true);
        setHackathons(data);
      } catch (error) {
        console.error('Error fetching hackathons: ', error);
      }
      setLoading(false);
    };
    fetchHackathons();
  }, []);

  const handleApplyClick = (hackathon) => {
    setSelectedHackathon(hackathon);
    setRegFormOpen(true);
  };

  return (
    <div className="relative bg-bg text-ink min-h-screen section-pad overflow-hidden font-body">
      <EditorialBackground glyph="HACK" secondaryGlyph="05/" />

      <div className="container-shell relative z-content">
        <SectionHeader
          eyebrow="HACKATHONS · 01"
          title={
            <>
              Upcoming <em className="text-emphasis">Hackathons</em>
            </>
          }
          tagline="Join us for exciting challenges, learning opportunities, and amazing prizes."
          align="center"
        />

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[1, 2, 3].map((i) => (
              <Card key={i} hoverable={false} className="p-6 space-y-4">
                <Skeleton className="h-6 w-28 rounded-full" />
                <Skeleton className="h-8 w-3/4" />
                <Skeleton className="h-20 w-full" />
                <Skeleton className="h-11 w-full rounded-full" />
              </Card>
            ))}
          </div>
        ) : hackathons.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {hackathons.map((hackathon, idx) => (
              <Card key={hackathon.id} number={idx + 1} className="flex flex-col">
                <div className="p-6 sm:p-7 flex-grow space-y-4">
                  <Badge variant="soft">
                    <Users size={12} aria-hidden="true" />
                    <span>{hackathon.teamSize || 'N/A'} Members</span>
                  </Badge>
                  <h2 className="text-display text-2xl text-ink">{hackathon.name}</h2>
                  <p className="text-ink-muted text-sm sm:text-base leading-relaxed whitespace-pre-wrap">
                    {hackathon.description}
                  </p>
                  <div className="pt-2 border-t border-line flex items-center gap-2 text-sm text-ink-muted">
                    <Calendar size={16} className="text-accent shrink-0" aria-hidden="true" />
                    <span>
                      <strong className="text-ink">Date:</strong>{' '}
                      {new Date(hackathon.date).toLocaleDateString('en-US', {
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric',
                      })}
                    </span>
                  </div>
                </div>
                <div className="p-6 bg-surface border-t border-line">
                  <Button
                    onClick={() => handleApplyClick(hackathon)}
                    variant="primary"
                    className="w-full"
                    showArrow
                  >
                    Apply Now
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        ) : (
          <Card hoverable={false} variant="surface" className="p-12 text-center max-w-2xl mx-auto">
            <p className="text-tagline text-ink-muted">
              No hackathons scheduled right now. Check back soon!
            </p>
          </Card>
        )}
      </div>

      {isRegFormOpen && (
        <RegistrationModal
          hackathon={selectedHackathon}
          onClose={() => setRegFormOpen(false)}
        />
      )}
    </div>
  );
}

const RegistrationModal = ({ hackathon, onClose }) => {
  const teamSize = parseInt(hackathon.teamSize, 10) || 4;
  const createInitialState = () =>
    Array.from({ length: teamSize }, () => ({
      name: '',
      college: '',
      email: '',
      contactNumber: '',
    }));

  const [members, setMembers] = useState(createInitialState);
  const [teamName, setTeamName] = useState('');
  const [regStatus, setRegStatus] = useState({ submitting: false, message: '' });

  const handleMemberChange = (index, e) => {
    const updatedMembers = [...members];
    updatedMembers[index][e.target.name] = e.target.value;
    setMembers(updatedMembers);
  };

  const handleRegSubmit = async (e) => {
    e.preventDefault();

    if (!teamName.trim()) {
      setRegStatus({ submitting: false, message: 'Please enter a Team Name.' });
      return;
    }

    setRegStatus({ submitting: true, message: 'Checking your registration status...' });

    const allEmails = members.map((m) => m.email.trim()).filter((email) => email !== '');
    if (allEmails.length === 0) {
      setRegStatus({ submitting: false, message: 'Please enter at least one email.' });
      return;
    }

    if (!googleScriptUrl) {
      setRegStatus({
        submitting: false,
        message:
          'Google Apps Script URL is missing in .env (VITE_HACKATHON_REGISTRATION_SCRIPT_URL).',
      });
      return;
    }

    try {
      const checkUrl = `${googleScriptUrl}?emails=${encodeURIComponent(
        allEmails.join(',')
      )}&hackathonName=${encodeURIComponent(hackathon.name)}`;

      const checkResponse = await fetch(checkUrl);
      const checkResult = await checkResponse.json();

      if (checkResult.result === 'success' && checkResult.isRegistered) {
        setRegStatus({
          submitting: false,
          message: 'An email you entered is already registered for this hackathon.',
        });
        return;
      }

      if (checkResult.result !== 'success') {
        throw new Error(checkResult.message || 'Could not verify registration status.');
      }
    } catch (error) {
      setRegStatus({
        submitting: false,
        message: `Verification Error: ${error.message}. Make sure your Apps Script Web App is deployed with "Who has access: Anyone".`,
      });
      return;
    }

    setRegStatus({ submitting: true, message: 'Registering...' });

    const dataToSubmit = {
      hackathonName: hackathon.name,
      TeamName: teamName,
    };

    members.forEach((member, index) => {
      const prefix = index === 0 ? 'Leader' : `Member${index + 1}`;
      dataToSubmit[`${prefix}Name`] = member.name;
      dataToSubmit[`${prefix}College`] = member.college;
      dataToSubmit[`${prefix}Email`] = member.email;
      dataToSubmit[`${prefix}ContactNumber`] = member.contactNumber;
    });

    try {
      const response = await fetch(googleScriptUrl, {
        method: 'POST',
        redirect: 'follow',
        body: JSON.stringify(dataToSubmit),
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      });

      const result = await response.json();
      if (result.result === 'success') {
        setRegStatus({ submitting: false, message: 'Registration successful!' });
        setTimeout(() => {
          onClose();
        }, 3000);
      } else {
        throw new Error(result.message || 'An unknown error occurred during registration.');
      }
    } catch (error) {
      setRegStatus({ submitting: false, message: `Error: ${error.message}` });
    }
  };

  const isSuccess = regStatus.message.includes('successful');

  return (
    <Modal
      onClose={regStatus.submitting ? undefined : onClose}
      eyebrow="HACKATHON REGISTRATION"
      title={`Register for ${hackathon.name}`}
      maxWidth="max-w-2xl"
    >
      <p className="text-tagline text-ink-muted mb-6">
        Please fill in details for your team.
      </p>

      {regStatus.message && (
        <div
          className={`p-3.5 my-4 rounded-control border text-center text-sm font-medium ${
            isSuccess
              ? 'bg-[var(--status-success-bg)] border-[var(--status-success-line)] text-[var(--status-success-ink)]'
              : 'bg-[var(--status-error-bg)] border-[var(--status-error-line)] text-[var(--status-error-ink)]'
          }`}
        >
          {regStatus.message}
        </div>
      )}

      {!isSuccess && (
        <form onSubmit={handleRegSubmit} className="space-y-6">
          <div className="p-4 bg-surface border border-line rounded-card">
            <h3 className="text-display text-lg text-ink mb-3 flex items-center gap-2">
              <Users className="w-5 h-5 text-accent" aria-hidden="true" />
              <span>Team Details</span>
            </h3>
            <Input
              type="text"
              placeholder="Enter Team Name"
              value={teamName}
              onChange={(e) => setTeamName(e.target.value)}
              required
            />
          </div>

          {members.map((member, index) => (
            <div
              key={index}
              className="p-4 border border-line rounded-card bg-bg space-y-3"
            >
              <h3 className="text-display text-lg text-ink">
                {index === 0 ? 'Team Leader' : `Member ${index + 1}`}
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <Input
                  type="text"
                  name="name"
                  placeholder="Full Name"
                  value={member.name}
                  onChange={(e) => handleMemberChange(index, e)}
                  required
                />
                <Input
                  type="text"
                  name="college"
                  placeholder="College Name"
                  value={member.college}
                  onChange={(e) => handleMemberChange(index, e)}
                  required
                />
                <Input
                  type="email"
                  name="email"
                  placeholder="Email ID"
                  value={member.email}
                  onChange={(e) => handleMemberChange(index, e)}
                  required
                />
                <Input
                  type="tel"
                  name="contactNumber"
                  placeholder="Contact Number"
                  value={member.contactNumber}
                  onChange={(e) => handleMemberChange(index, e)}
                  required
                />
              </div>
            </div>
          ))}

          <Button
            type="submit"
            disabled={regStatus.submitting}
            size="lg"
            className="w-full"
            showArrow={!regStatus.submitting}
          >
            {regStatus.submitting ? 'Please wait...' : 'Submit Registration'}
          </Button>
        </form>
      )}
    </Modal>
  );
};
