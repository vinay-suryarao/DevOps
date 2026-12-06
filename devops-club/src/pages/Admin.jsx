import React, { useState, useEffect, useMemo } from 'react';
import {
  onAdminAuthStateChanged,
  adminSignIn,
  adminSignOut,
  adminChangePassword,
  getAdminUsers,
  createAdminUser,
  deleteAdminUser,
} from '../db/neonAuth';
import {
  subscribeEvents,
  createEvent,
  updateEvent,
  deleteEvent,
  subscribeHackathons,
  createHackathon,
  updateHackathon,
  toggleHackathonStatus,
  deleteHackathon,
  subscribeAnnouncements,
  createAnnouncement,
  updateAnnouncement,
  deleteAnnouncement,
  uploadImageToNeon,
  getEventById,
  subscribeEventRegistrations,
  deleteEventRegistration,
} from '../db/neonService';
import {
  LogIn,
  LogOut,
  PlusCircle,
  Loader,
  User,
  Lock,
  Trash2,
  Pencil,
  XCircle,
  Mail,
  ArrowLeft,
  ToggleLeft,
  ToggleRight,
  Users,
  UploadCloud,
  Download,
  Search,
} from 'lucide-react';
import {
  Badge,
  Button,
  Card,
  EditorialBackground,
  Input,
  Modal,
  Select,
  Tabs,
  Textarea,
} from '../components/ui';

// --- MAIN ADMIN PANEL COMPONENT ---
export default function Admin() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAdminAuthStateChanged((currentUser) => {
      setUser(currentUser);
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen bg-bg">
        <Loader className="w-10 h-10 animate-spin text-accent" />
      </div>
    );
  }

  if (!user) {
    return <LoginForm />;
  }

  return <AdminDashboard loggedInUser={user} />;
}

// --- LOGIN FORM COMPONENT (Powered by Neon DB) ---
const LoginForm = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [error, setError] = useState('');
  const [resetMessage, setResetMessage] = useState('');
  const [isResetView, setIsResetView] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');
    setResetMessage('');
    setSubmitting(true);
    try {
      await adminSignIn(email, password);
    } catch (err) {
      setError(err.message || 'Failed to log in. Check credentials.');
    } finally {
      setSubmitting(false);
    }
  };

  const handlePasswordChange = async (e) => {
    e.preventDefault();
    setError('');
    setResetMessage('');
    setSubmitting(true);
    try {
      await adminChangePassword(email, currentPassword, newPassword);
      setResetMessage('Password updated successfully! Returning to login...');
      setTimeout(() => {
        setIsResetView(false);
        setPassword('');
        setCurrentPassword('');
        setNewPassword('');
        setResetMessage('');
      }, 2000);
    } catch (err) {
      setError(err.message || 'Failed to update password.');
    } finally {
      setSubmitting(false);
    }
  };

  if (isResetView) {
    return (
      <div className="relative flex items-center justify-center min-h-[calc(100vh-80px)] bg-bg px-4 py-12 overflow-hidden">
        <EditorialBackground glyph="AUTH" secondaryGlyph="LOCK" />
        <Card hoverable={false} className="relative z-content w-full max-w-md p-8 space-y-6 shadow-navy-lg">
          <div className="text-center">
            <p className="text-eyebrow text-accent mb-2">ADMIN CREDENTIALS</p>
            <h1 className="text-display text-3xl text-ink">Change Password</h1>
            <p className="text-tagline text-sm text-ink-muted mt-2">
              Update your Neon DB admin credentials.
            </p>
          </div>
          <form onSubmit={handlePasswordChange} className="space-y-4 mt-6">
            <div className="relative">
              <Mail className="w-4 h-4 text-ink-muted absolute top-1/2 -translate-y-1/2 left-4 pointer-events-none" />
              <input
                type="email"
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full pl-11 pr-4 py-3 border border-line bg-bg rounded-control text-ink focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20"
              />
            </div>
            <div className="relative">
              <Lock className="w-4 h-4 text-ink-muted absolute top-1/2 -translate-y-1/2 left-4 pointer-events-none" />
              <input
                type="password"
                placeholder="Current Password"
                value={currentPassword}
                onChange={(e) => setCurrentPassword(e.target.value)}
                required
                className="w-full pl-11 pr-4 py-3 border border-line bg-bg rounded-control text-ink focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20"
              />
            </div>
            <div className="relative">
              <Lock className="w-4 h-4 text-ink-muted absolute top-1/2 -translate-y-1/2 left-4 pointer-events-none" />
              <input
                type="password"
                placeholder="New Password (min 6 chars)"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                required
                className="w-full pl-11 pr-4 py-3 border border-line bg-bg rounded-control text-ink focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20"
              />
            </div>
            {resetMessage && (
              <p className="text-sm text-[var(--status-success-ink)] bg-[var(--status-success-bg)] border border-[var(--status-success-line)] p-3 rounded-control">
                {resetMessage}
              </p>
            )}
            {error && (
              <p className="text-sm text-[var(--status-error-ink)] bg-[var(--status-error-bg)] border border-[var(--status-error-line)] p-3 rounded-control">
                {error}
              </p>
            )}
            <Button type="submit" disabled={submitting} size="lg" className="w-full">
              <span className="inline-flex items-center gap-2">
                <Lock className="w-4 h-4" />
                <span>{submitting ? 'Updating...' : 'Update Password'}</span>
              </span>
            </Button>
          </form>
          <div className="pt-2 text-center">
            <button
              type="button"
              onClick={() => {
                setIsResetView(false);
                setError('');
                setResetMessage('');
              }}
              className="text-xs font-semibold uppercase tracking-[0.14em] text-accent hover:text-accent-strong inline-flex items-center justify-center gap-1.5"
            >
              <ArrowLeft className="w-4 h-4" /> Back to Login
            </button>
          </div>
        </Card>
      </div>
    );
  }

  return (
    <div className="relative flex items-center justify-center min-h-[calc(100vh-80px)] bg-bg px-4 py-12 overflow-hidden">
      <EditorialBackground glyph="ADMIN" secondaryGlyph="01/" />
      <Card hoverable={false} className="relative z-content w-full max-w-md p-8 space-y-6 shadow-navy-lg">
        <div className="text-center">
          <p className="text-eyebrow text-accent mb-2">CONTROL PANEL</p>
          <h1 className="text-display text-3xl text-ink">Admin Login</h1>
          <p className="text-tagline text-sm text-ink-muted mt-2">
            Access the central dashboard.
          </p>
        </div>
        <form onSubmit={handleLogin} className="space-y-5 mt-6">
          <div className="relative">
            <User className="w-4 h-4 text-ink-muted absolute top-1/2 -translate-y-1/2 left-4 pointer-events-none" />
            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full pl-11 pr-4 py-3 border border-line bg-bg rounded-control text-ink focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20"
            />
          </div>
          <div className="relative">
            <Lock className="w-4 h-4 text-ink-muted absolute top-1/2 -translate-y-1/2 left-4 pointer-events-none" />
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="w-full pl-11 pr-4 py-3 border border-line bg-bg rounded-control text-ink focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20"
            />
          </div>
          {error && (
            <p className="text-sm text-[var(--status-error-ink)] bg-[var(--status-error-bg)] border border-[var(--status-error-line)] p-3 rounded-control">
              {error}
            </p>
          )}
          <div className="text-right">
            <button
              type="button"
              onClick={() => {
                setIsResetView(true);
                setError('');
                setResetMessage('');
              }}
              className="text-tagline text-xs text-accent hover:text-accent-strong underline underline-offset-4"
            >
              Change Password?
            </button>
          </div>
          <Button type="submit" disabled={submitting} size="lg" className="w-full" showArrow={!submitting}>
            <span className="inline-flex items-center gap-2">
              <LogIn className="w-4 h-4" />
              <span>{submitting ? 'Logging In...' : 'Log In'}</span>
            </span>
          </Button>
        </form>
      </Card>
    </div>
  );
};

// --- ADMIN DASHBOARD COMPONENT ---
const AdminDashboard = ({ loggedInUser }) => {
  const [activeTab, setActiveTab] = useState('events');
  const [selectedRegistrationEvent, setSelectedRegistrationEvent] = useState('all');

  const handleViewRegistrations = (event) => {
    if (event) {
      setSelectedRegistrationEvent(event.name);
    } else {
      setSelectedRegistrationEvent('all');
    }
    setActiveTab('registrations');
  };

  const tabItems = [
    { id: 'events', label: 'Manage Events' },
    { id: 'hackathons', label: 'Manage Hackathons' },
    { id: 'announcements', label: 'Manage Announcements' },
    { id: 'registrations', label: 'Event Registrations' },
    { id: 'admins', label: 'Manage Admins' },
  ];

  return (
    <div className="min-h-screen bg-surface py-10 sm:py-14 font-body text-ink">
      <div className="container-shell">
        <header className="flex flex-col sm:flex-row justify-between sm:items-end gap-6 pb-8 mb-8 border-b border-line">
          <div>
            <p className="text-eyebrow text-accent mb-2">ADMINISTRATION · PORTAL</p>
            <h1 className="text-display text-3xl sm:text-5xl text-ink">Central Dashboard</h1>
            <p className="text-tagline text-sm text-ink-muted mt-2">
              Logged in as {loggedInUser.email}
            </p>
          </div>
          <Button onClick={() => adminSignOut()} variant="outline" size="md">
            <span className="inline-flex items-center gap-2">
              <LogOut className="w-4 h-4" />
              <span>Logout</span>
            </span>
          </Button>
        </header>

        <div className="mb-8 overflow-x-auto pb-2">
          <Tabs items={tabItems} activeId={activeTab} onChange={setActiveTab} />
        </div>

        <div>
          <div className={activeTab === 'events' ? 'block' : 'hidden'}>
            <EventManager onViewRegistrations={handleViewRegistrations} />
          </div>
          <div className={activeTab === 'hackathons' ? 'block' : 'hidden'}>
            <Manager section="hackathons" title="Hackathon" />
          </div>
          <div className={activeTab === 'announcements' ? 'block' : 'hidden'}>
            <Manager section="announcements" title="Announcement" />
          </div>
          <div className={activeTab === 'registrations' ? 'block' : 'hidden'}>
            <RegistrationsManager
              selectedEventName={selectedRegistrationEvent}
              onSelectEventName={setSelectedRegistrationEvent}
            />
          </div>
          <div className={activeTab === 'admins' ? 'block' : 'hidden'}>
            <AdminAccountsManager loggedInUser={loggedInUser} />
          </div>
        </div>
      </div>
    </div>
  );
};

// --- GENERIC MANAGER COMPONENT (For Hackathons & Announcements) ---
const Manager = ({ section, title }) => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [formData, setFormData] = useState({ title: '', content: '', date: '', teamSize: '4' });
  const [isEditing, setIsEditing] = useState(false);
  const [currentId, setCurrentId] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    const subscriber = section === 'hackathons' ? subscribeHackathons : subscribeAnnouncements;
    const unsubscribe = subscriber(
      (data) => {
        setItems(data);
        setLoading(false);
      },
      (err) => {
        console.error('Error fetching items: ', err);
        setLoading(false);
      }
    );
    return () => unsubscribe();
  }, [section]);

  const handleFormChange = (e) =>
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  const resetForm = () => {
    setIsEditing(false);
    setCurrentId(null);
    setFormData({ title: '', content: '', date: '', teamSize: '4' });
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    const dataToSubmit =
      section === 'hackathons'
        ? {
            name: formData.title,
            description: formData.content,
            date: formData.date,
            teamSize: parseInt(formData.teamSize),
          }
        : { title: formData.title, content: formData.content };

    try {
      if (isEditing) {
        if (section === 'hackathons') {
          await updateHackathon(currentId, dataToSubmit);
        } else {
          await updateAnnouncement(currentId, dataToSubmit);
        }
      } else {
        if (section === 'hackathons') {
          await createHackathon({ ...dataToSubmit, isEnabled: true });
        } else {
          await createAnnouncement(dataToSubmit);
        }
      }
      resetForm();
    } catch (err) {
      console.error('Error submitting document: ', err);
    }
    setSubmitting(false);
  };

  const handleEditClick = (item) => {
    setIsEditing(true);
    setCurrentId(item.id);
    setFormData({
      title: item.name || item.title,
      content: item.description || item.content,
      date: item.date || '',
      teamSize: item.teamSize?.toString() || '4',
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDelete = async (id) => {
    if (window.confirm(`Are you sure you want to delete this ${title}?`)) {
      if (section === 'hackathons') {
        await deleteHackathon(id);
      } else {
        await deleteAnnouncement(id);
      }
      if (isEditing && id === currentId) resetForm();
    }
  };

  const handleToggleStatus = async (id, currentStatus) => {
    try {
      await toggleHackathonStatus(id, currentStatus);
    } catch (error) {
      console.error('Error updating status: ', error);
    }
  };

  return (
    <div className="flex flex-col lg:flex-row gap-8">
      <div className="lg:w-2/5 w-full">
        <Card hoverable={false} className="p-6 sm:p-8 sticky top-28">
          <h2 className="text-display text-2xl text-ink flex items-center gap-3">
            {isEditing ? (
              <Pencil className="w-5 h-5 text-accent" />
            ) : (
              <PlusCircle className="w-5 h-5 text-accent" />
            )}
            <span>{isEditing ? `Edit ${title}` : `Create New ${title}`}</span>
          </h2>
          <form onSubmit={handleFormSubmit} className="mt-6 space-y-4">
            <Input
              type="text"
              name="title"
              label={`${title} Title`}
              value={formData.title}
              onChange={handleFormChange}
              required
            />
            <Textarea
              name="content"
              label={section === 'hackathons' ? 'Description' : 'Content'}
              rows={6}
              value={formData.content}
              onChange={handleFormChange}
              required
            />
            {section === 'hackathons' && (
              <>
                <Input
                  type="date"
                  name="date"
                  label="Date"
                  value={formData.date}
                  onChange={handleFormChange}
                  required
                />
                <div>
                  <label className="block font-body font-semibold text-[11px] uppercase tracking-[0.15em] text-ink mb-2">
                    Team Size
                  </label>
                  <div className="flex items-center gap-6">
                    {[4, 5, 6].map((size) => (
                      <div key={size} className="flex items-center">
                        <input
                          id={`size-${size}`}
                          type="radio"
                          name="teamSize"
                          value={size}
                          checked={formData.teamSize === size.toString()}
                          onChange={handleFormChange}
                          className="h-4 w-4 accent-accent border-line"
                        />
                        <label
                          htmlFor={`size-${size}`}
                          className="ml-2 block text-sm text-ink"
                        >
                          {size} Members
                        </label>
                      </div>
                    ))}
                  </div>
                </div>
              </>
            )}
            <div className="flex justify-end items-center gap-3 pt-2">
              {isEditing && (
                <Button type="button" onClick={resetForm} variant="outline" size="sm">
                  <span className="inline-flex items-center gap-1.5">
                    <XCircle className="w-4 h-4" /> Cancel
                  </span>
                </Button>
              )}
              <Button type="submit" disabled={submitting} size="md">
                {submitting ? (
                  <Loader className="animate-spin w-4 h-4" />
                ) : isEditing ? (
                  'Update'
                ) : (
                  'Post'
                )}
              </Button>
            </div>
          </form>
        </Card>
      </div>

      <div className="lg:w-3/5 w-full">
        <Card hoverable={false} className="p-6 sm:p-8 h-full">
          <h2 className="text-display text-2xl text-ink mb-6">Manage {title}s</h2>
          {loading ? (
            <div className="flex justify-center py-10">
              <Loader className="w-8 h-8 text-accent animate-spin" />
            </div>
          ) : items.length === 0 ? (
            <p className="text-tagline text-ink-muted">No {title.toLowerCase()}s to manage yet.</p>
          ) : (
            <div className="space-y-4">
              {items.map((item) => (
                <div
                  key={item.id}
                  className="flex justify-between items-start gap-4 p-4 bg-surface rounded-card border border-line"
                >
                  <div>
                    <p className="font-semibold text-ink">{item.name || item.title}</p>
                    <p className="text-xs font-mono text-ink-muted mt-1">
                      {new Date(item.createdAt?.seconds * 1000).toLocaleDateString()}
                    </p>
                    {section === 'hackathons' && item.teamSize && (
                      <div className="mt-2">
                        <Badge variant="soft">
                          <Users className="w-3 h-3" /> {item.teamSize} Members
                        </Badge>
                      </div>
                    )}
                  </div>
                  <div className="flex items-center gap-1 flex-shrink-0">
                    {section === 'hackathons' &&
                      (item.isEnabled ? (
                        <button
                          type="button"
                          onClick={() => handleToggleStatus(item.id, item.isEnabled)}
                          title="Disable Registrations"
                          className="p-2 text-[var(--status-success-ink)] hover:bg-[var(--status-success-bg)] rounded-full transition-colors"
                        >
                          <ToggleRight className="w-6 h-6" />
                        </button>
                      ) : (
                        <button
                          type="button"
                          onClick={() => handleToggleStatus(item.id, item.isEnabled)}
                          title="Enable Registrations"
                          className="p-2 text-ink-muted hover:text-ink rounded-full transition-colors"
                        >
                          <ToggleLeft className="w-6 h-6" />
                        </button>
                      ))}
                    <button
                      type="button"
                      onClick={() => handleEditClick(item)}
                      title="Edit"
                      className="p-2 text-ink-muted hover:text-accent hover:bg-accent-soft rounded-full transition-colors"
                    >
                      <Pencil className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDelete(item.id)}
                      title="Delete"
                      className="p-2 text-ink-muted hover:text-[var(--status-error-ink)] hover:bg-[var(--status-error-bg)] rounded-full transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </Card>
      </div>
    </div>
  );
};

// --- EVENT MANAGER COMPONENT ---
const EventManager = ({ onViewRegistrations }) => {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingEvent, setEditingEvent] = useState(null);
  const [formType, setFormType] = useState('upcoming');

  useEffect(() => {
    const unsubscribe = subscribeEvents(
      (data) => {
        setEvents(data);
        setLoading(false);
      },
      (err) => {
        console.error('Error fetching events: ', err);
        setLoading(false);
      }
    );
    return () => unsubscribe();
  }, []);

  const [loadingEditId, setLoadingEditId] = useState(null);

  const openForm = async (type, eventToEdit = null) => {
    setFormType(type);
    if (eventToEdit?.id) {
      setLoadingEditId(eventToEdit.id);
      try {
        const fullEvent = await getEventById(eventToEdit.id, true);
        setEditingEvent(fullEvent || eventToEdit);
      } catch (err) {
        console.error('Error fetching full event:', err);
        setEditingEvent(eventToEdit);
      } finally {
        setLoadingEditId(null);
        setIsFormOpen(true);
      }
    } else {
      setEditingEvent(null);
      setIsFormOpen(true);
    }
  };

  const closeForm = () => {
    setIsFormOpen(false);
    setEditingEvent(null);
  };

  const handleDelete = async (event) => {
    if (window.confirm(`Are you sure you want to delete the event: "${event.name}"?`)) {
      try {
        await deleteEvent(event.id);
        alert('Event deleted successfully.');
      } catch (error) {
        console.error('Error deleting event: ', error);
        alert('Failed to delete event. Check console for details.');
      }
    }
  };

  const upcomingEvents = events
    .filter((e) => e.type === 'upcoming')
    .sort((a, b) => new Date(a.date) - new Date(b.date));
  const pastEvents = events
    .filter((e) => e.type === 'past')
    .sort((a, b) => new Date(b.date) - new Date(a.date));

  return (
    <>
      {isFormOpen && <EventForm event={editingEvent} type={formType} onClose={closeForm} />}

      <Card hoverable={false} className="p-6 sm:p-8 space-y-12">
        <div>
          <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4 mb-6">
            <h2 className="text-display text-2xl text-ink">Manage Upcoming Events</h2>
            <Button onClick={() => openForm('upcoming')} variant="primary" size="md">
              <span className="inline-flex items-center gap-2">
                <PlusCircle className="w-4 h-4" /> Add Upcoming Event
              </span>
            </Button>
          </div>
          <EventList
            events={upcomingEvents}
            onEdit={(event) => openForm('upcoming', event)}
            onDelete={handleDelete}
            onViewRegistrations={onViewRegistrations}
            loading={loading}
            loadingEditId={loadingEditId}
          />
        </div>

        <div className="pt-8 border-t border-line">
          <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4 mb-6">
            <h2 className="text-display text-2xl text-ink">Manage Past Events</h2>
            <Button onClick={() => openForm('past')} variant="outline" size="md">
              <span className="inline-flex items-center gap-2">
                <PlusCircle className="w-4 h-4" /> Add Past Event
              </span>
            </Button>
          </div>
          <EventList
            events={pastEvents}
            onEdit={(event) => openForm('past', event)}
            onDelete={handleDelete}
            onViewRegistrations={onViewRegistrations}
            loading={loading}
            loadingEditId={loadingEditId}
          />
        </div>
      </Card>
    </>
  );
};

const EventList = ({
  events,
  onEdit,
  onDelete,
  onViewRegistrations,
  loading,
  loadingEditId,
}) => {
  if (loading)
    return (
      <div className="flex justify-center py-8">
        <Loader className="w-8 h-8 text-accent animate-spin" />
      </div>
    );
  if (events.length === 0)
    return <p className="text-tagline text-ink-muted">No events to manage yet.</p>;

  return (
    <div className="space-y-3">
      {events.map((event) => (
        <div
          key={event.id}
          className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 bg-surface rounded-card border border-line hover:border-accent/40 transition-colors"
        >
          <div>
            <p className="font-semibold text-ink">{event.name}</p>
            <p className="text-xs font-mono text-ink-muted mt-1">
              {new Date(event.date).toLocaleDateString('en-GB', {
                day: 'numeric',
                month: 'long',
                year: 'numeric',
              })}
            </p>
          </div>
          <div className="flex items-center gap-2 flex-shrink-0">
            <button
              type="button"
              onClick={() => onViewRegistrations && onViewRegistrations(event)}
              title="View Registrations"
              className="flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold uppercase tracking-[0.1em] text-accent bg-accent-soft hover:bg-accent hover:text-on-accent rounded-full transition-colors"
            >
              <Users className="w-3.5 h-3.5" />
              <span>Registrations</span>
            </button>
            <button
              type="button"
              onClick={() => onEdit(event)}
              title="Edit"
              disabled={loadingEditId === event.id}
              className="p-2 text-ink-muted hover:text-accent hover:bg-accent-soft rounded-full disabled:opacity-50 transition-colors"
            >
              {loadingEditId === event.id ? (
                <Loader className="w-4 h-4 animate-spin text-accent" />
              ) : (
                <Pencil className="w-4 h-4" />
              )}
            </button>
            <button
              type="button"
              onClick={() => onDelete(event)}
              title="Delete"
              className="p-2 text-ink-muted hover:text-[var(--status-error-ink)] hover:bg-[var(--status-error-bg)] rounded-full transition-colors"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

// --- REGISTRATIONS MANAGER COMPONENT with CSV Export ---
const RegistrationsManager = ({ selectedEventName, onSelectEventName }) => {
  const [registrations, setRegistrations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    const unsubscribe = subscribeEventRegistrations(
      (data) => {
        setRegistrations(data);
        setLoading(false);
      },
      (err) => {
        console.error('Error fetching registrations: ', err);
        setLoading(false);
      }
    );
    return () => unsubscribe();
  }, []);

  const uniqueEvents = useMemo(() => {
    const set = new Set();
    registrations.forEach((r) => {
      if (r.eventName) set.add(r.eventName);
    });
    return Array.from(set);
  }, [registrations]);

  const filteredRegistrations = useMemo(() => {
    return registrations.filter((reg) => {
      const matchesEvent =
        selectedEventName === 'all' || reg.eventName === selectedEventName;
      const q = searchQuery.toLowerCase().trim();
      const matchesSearch =
        !q ||
        (reg.fullName && reg.fullName.toLowerCase().includes(q)) ||
        (reg.email && reg.email.toLowerCase().includes(q)) ||
        (reg.phone && reg.phone.includes(q)) ||
        (reg.moodleId && reg.moodleId.toLowerCase().includes(q)) ||
        (reg.branch && reg.branch.toLowerCase().includes(q));
      return matchesEvent && matchesSearch;
    });
  }, [registrations, selectedEventName, searchQuery]);

  const handleExportCSV = () => {
    if (filteredRegistrations.length === 0) {
      alert('No registrations available to export.');
      return;
    }

    const headers = [
      'Event Name',
      'Full Name',
      'Email Address',
      'Phone Number',
      'Moodle ID',
      'Semester',
      'Branch',
      'Division',
      'Registration Date & Time',
    ];

    const rows = filteredRegistrations.map((r) => [
      r.eventName || '',
      r.fullName || '',
      r.email || '',
      r.phone || '',
      r.moodleId || '',
      r.semester || '',
      r.branch || '',
      r.division || '',
      r.createdAt ? new Date(r.createdAt).toLocaleString('en-GB') : '',
    ]);

    const csvContent = [
      headers.map((h) => `"${h.replace(/"/g, '""')}"`).join(','),
      ...rows.map((row) =>
        row.map((cell) => `"${String(cell).replace(/"/g, '""')}"`).join(',')
      ),
    ].join('\r\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;

    const sanitizedEvent =
      selectedEventName !== 'all'
        ? selectedEventName.replace(/[^a-zA-Z0-9_-]/g, '_').substring(0, 35)
        : 'All_Events';
    const dateStr = new Date().toISOString().split('T')[0];
    link.download = `Registrations_${sanitizedEvent}_${dateStr}.csv`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const handleDelete = async (registration) => {
    if (
      window.confirm(
        `Are you sure you want to delete registration for "${registration.fullName}"?`
      )
    ) {
      try {
        await deleteEventRegistration(registration.id);
      } catch (err) {
        console.error('Error deleting registration:', err);
        alert('Failed to delete registration.');
      }
    }
  };

  return (
    <Card hoverable={false} className="p-6 sm:p-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
        <div>
          <h2 className="text-display text-2xl text-ink flex items-center gap-2.5">
            <Users className="w-6 h-6 text-accent" />
            <span>Event Registrations</span>
          </h2>
          <p className="text-tagline text-sm text-ink-muted mt-1">
            Showing {filteredRegistrations.length} of {registrations.length} total registrations
          </p>
        </div>
        <Button
          onClick={handleExportCSV}
          disabled={filteredRegistrations.length === 0}
          variant="primary"
          size="md"
        >
          <span className="inline-flex items-center gap-2">
            <Download className="w-4 h-4" />
            <span>Generate .CSV ({filteredRegistrations.length})</span>
          </span>
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
        <Select
          label="Filter by Event"
          value={selectedEventName}
          onChange={(e) => onSelectEventName(e.target.value)}
        >
          <option value="all">All Events ({registrations.length})</option>
          {uniqueEvents.map((evtName) => {
            const count = registrations.filter((r) => r.eventName === evtName).length;
            return (
              <option key={evtName} value={evtName}>
                {evtName} ({count})
              </option>
            );
          })}
        </Select>

        <div>
          <label className="block font-body font-semibold text-[11px] uppercase tracking-[0.15em] text-ink mb-2">
            Search Registrations
          </label>
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-ink-muted pointer-events-none" />
            <input
              type="text"
              placeholder="Search by student name, email, moodle ID..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-11 pr-4 py-3 bg-bg border border-line rounded-control text-sm text-ink focus:outline-none focus:border-accent focus:ring-2 focus:ring-accent/20"
            />
          </div>
        </div>
      </div>

      {loading ? (
        <div className="flex justify-center py-16">
          <Loader className="w-8 h-8 text-accent animate-spin" />
        </div>
      ) : filteredRegistrations.length === 0 ? (
        <div className="text-center py-12 bg-surface rounded-card border border-dashed border-line">
          <Users className="w-12 h-12 text-accent/40 mx-auto mb-3" />
          <p className="text-display text-lg text-ink">No registrations found</p>
          <p className="text-tagline text-xs text-ink-muted mt-1">
            {registrations.length === 0
              ? 'Nobody has registered for any events yet.'
              : 'Try selecting another event or clearing your search filter.'}
          </p>
        </div>
      ) : (
        <>
          {/* Mobile Cards View */}
          <div className="md:hidden space-y-3">
            {filteredRegistrations.map((reg, idx) => (
              <div
                key={reg.id}
                className="p-4 rounded-card border border-line bg-surface space-y-2.5"
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <p className="font-mono text-[10px] text-ink-muted">
                      #{idx + 1} · {reg.moodleId}
                    </p>
                    <p className="font-semibold text-ink truncate">{reg.fullName}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleDelete(reg)}
                    title="Delete Registration"
                    className="p-2 text-ink-muted hover:text-[var(--status-error-ink)] hover:bg-[var(--status-error-bg)] rounded-lg transition-colors shrink-0"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
                <p className="text-xs font-semibold text-accent">{reg.eventName}</p>
                <div className="text-xs text-ink-muted space-y-0.5">
                  <p className="break-all">{reg.email}</p>
                  <p className="font-mono">{reg.phone}</p>
                </div>
                <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                  <Badge variant="soft">
                    {reg.branch || '—'} · Sem {reg.semester || '—'} · Div {reg.division || '—'}
                  </Badge>
                  <span className="font-mono text-[11px] text-ink-muted">
                    {new Date(reg.createdAt).toLocaleDateString('en-GB', {
                      day: 'numeric',
                      month: 'short',
                      year: 'numeric',
                    })}
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Desktop Table View */}
          <div className="hidden md:block overflow-x-auto border border-line rounded-card">
            <table className="min-w-full divide-y divide-line text-left text-sm">
              <thead className="bg-surface text-ink font-body font-semibold text-[11px] uppercase tracking-[0.12em]">
                <tr>
                  <th className="px-4 py-3">#</th>
                  <th className="px-4 py-3">Student Name</th>
                  <th className="px-4 py-3">Event</th>
                  <th className="px-4 py-3">Contact</th>
                  <th className="px-4 py-3">Moodle ID</th>
                  <th className="px-4 py-3">Branch / Sem / Div</th>
                  <th className="px-4 py-3">Registered At</th>
                  <th className="px-4 py-3 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line bg-bg">
                {filteredRegistrations.map((reg, idx) => (
                  <tr key={reg.id} className="hover:bg-surface/60 transition-colors">
                    <td className="px-4 py-3 text-ink-muted font-mono text-xs">{idx + 1}</td>
                    <td className="px-4 py-3 font-semibold text-ink">{reg.fullName}</td>
                    <td
                      className="px-4 py-3 text-accent font-medium max-w-xs truncate"
                      title={reg.eventName}
                    >
                      {reg.eventName}
                    </td>
                    <td className="px-4 py-3">
                      <p className="text-ink">{reg.email}</p>
                      <p className="text-xs text-ink-muted font-mono">{reg.phone}</p>
                    </td>
                    <td className="px-4 py-3 font-mono text-xs font-semibold text-ink">
                      {reg.moodleId}
                    </td>
                    <td className="px-4 py-3">
                      <Badge variant="soft">
                        {reg.branch || '—'} · Sem {reg.semester || '—'} · Div {reg.division || '—'}
                      </Badge>
                    </td>
                    <td className="px-4 py-3 text-xs font-mono text-ink-muted whitespace-nowrap">
                      {new Date(reg.createdAt).toLocaleDateString('en-GB', {
                        day: 'numeric',
                        month: 'short',
                        year: 'numeric',
                      })}
                    </td>
                    <td className="px-4 py-3 text-right">
                      <button
                        type="button"
                        onClick={() => handleDelete(reg)}
                        title="Delete Registration"
                        className="p-1.5 text-ink-muted hover:text-[var(--status-error-ink)] hover:bg-[var(--status-error-bg)] rounded-lg transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}
    </Card>
  );
};

// --- UNIVERSAL EVENT FORM ---
const EventForm = ({ event, type, onClose }) => {
  const [formData, setFormData] = useState(() => ({
    name: event?.name || '',
    date: (event?.date || '').split('T')[0],
    time: event?.time || '',
    location: event?.location || '',
    mode: event?.mode || 'Offline',
    speakers: event?.speakers || event?.speaker || '',
    brief: event?.brief || '',
    reportUrl: event?.reportUrl || '',
    posterUrl: event?.posterUrl || '',
    cardImageUrl: event?.cardImageUrl || '',
    galleryImages: event?.galleryImages || [],
    posterUrlFile: null,
    cardImageUrlFile: null,
    galleryImagesFiles: [],
  }));
  const [posterPreview, setPosterPreview] = useState(event?.posterUrl || '');
  const [cardPreview, setCardPreview] = useState(event?.cardImageUrl || '');
  const [submitting, setSubmitting] = useState(false);

  const handleFileChange = (e) => {
    const { name, files } = e.target;
    if (name === 'galleryImagesFiles') {
      setFormData((prev) => ({ ...prev, [name]: Array.from(files) }));
    } else {
      const file = files[0];
      setFormData((prev) => ({ ...prev, [name]: file }));
      if (file) {
        const objectUrl = URL.createObjectURL(file);
        if (name === 'posterUrlFile') setPosterPreview(objectUrl);
        if (name === 'cardImageUrlFile') setCardPreview(objectUrl);
      }
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const dataToSubmit = { ...formData, type };

      if (formData.posterUrlFile) {
        const uploadedPoster = await uploadImageToNeon(formData.posterUrlFile);
        if (uploadedPoster) dataToSubmit.posterUrl = uploadedPoster;
      }
      if (type === 'past' && formData.cardImageUrlFile) {
        const uploadedCard = await uploadImageToNeon(formData.cardImageUrlFile);
        if (uploadedCard) dataToSubmit.cardImageUrl = uploadedCard;
      }
      if (type === 'past' && formData.galleryImagesFiles.length > 0) {
        const galleryUrls = await Promise.all(
          formData.galleryImagesFiles.map((file) => uploadImageToNeon(file))
        );
        const successfulUrls = galleryUrls.filter((url) => url !== null);
        if (successfulUrls.length !== formData.galleryImagesFiles.length) {
          alert('Some gallery images failed to upload. Please try again.');
          setSubmitting(false);
          return;
        }
        dataToSubmit.galleryImages = [
          ...(formData.galleryImages || event?.galleryImages || []),
          ...successfulUrls,
        ];
      } else if (event?.galleryImages) {
        dataToSubmit.galleryImages = event.galleryImages;
      }

      delete dataToSubmit.posterUrlFile;
      delete dataToSubmit.cardImageUrlFile;
      delete dataToSubmit.galleryImagesFiles;

      if (event) {
        await updateEvent(event.id, dataToSubmit);
        alert('Event updated successfully!');
      } else {
        await createEvent(dataToSubmit);
        alert('Event created successfully!');
      }
      onClose();
    } catch (error) {
      console.error('Error submitting event:', error);
      alert('An error occurred: ' + (error?.message || 'Check console.'));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Modal
      onClose={onClose}
      eyebrow="EVENT EDITOR"
      title={`${event ? 'Edit' : 'Create'} ${type === 'upcoming' ? 'Upcoming' : 'Past'} Event`}
      maxWidth="max-w-2xl"
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <Input
          label="Event Name"
          name="name"
          value={formData.name}
          onChange={handleInputChange}
          required
        />
        <Input
          label="Date"
          name="date"
          type="date"
          value={formData.date}
          onChange={handleInputChange}
          required
        />
        <Input label="Time" name="time" value={formData.time} onChange={handleInputChange} />
        <FileInputField
          label="Event Poster (Main Banner)"
          name="posterUrlFile"
          onChange={handleFileChange}
          accept="image/*"
          files={formData.posterUrlFile}
          previewUrl={posterPreview}
        />

        {type === 'upcoming' && (
          <>
            <Input
              label="Location / Venue"
              name="location"
              value={formData.location}
              onChange={handleInputChange}
              required
            />
            <Select label="Mode" name="mode" value={formData.mode} onChange={handleInputChange}>
              <option>Offline</option>
              <option>Online</option>
            </Select>
          </>
        )}

        {type === 'past' && (
          <>
            <Input
              label="Speaker(s)"
              name="speakers"
              value={formData.speakers}
              onChange={handleInputChange}
              placeholder="e.g., John Doe, Jane Smith"
            />
            <Textarea
              label="Event Brief / Description (Event Highlights)"
              name="brief"
              value={formData.brief || ''}
              onChange={handleInputChange}
              rows={8}
              placeholder="Enter event highlights and description..."
            />
            <FileInputField
              label="Card Image (for list view thumbnail)"
              name="cardImageUrlFile"
              onChange={handleFileChange}
              accept="image/*"
              files={formData.cardImageUrlFile}
              previewUrl={cardPreview}
            />
            <Input
              label="Event Report URL (Google Drive Link)"
              name="reportUrl"
              type="text"
              value={formData.reportUrl || ''}
              onChange={handleInputChange}
              placeholder="Paste public link to the PDF here"
            />
            {event?.reportUrl && (
              <p className="text-xs text-ink-muted">
                Current:{' '}
                <a
                  href={event.reportUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-accent underline"
                >
                  View/Download
                </a>
              </p>
            )}
            <FileInputField
              label="Gallery Images"
              name="galleryImagesFiles"
              onChange={handleFileChange}
              accept="image/*"
              multiple
              files={formData.galleryImagesFiles}
            />
          </>
        )}

        <div className="pt-4 flex justify-end">
          <Button type="submit" disabled={submitting} size="lg">
            {submitting ? (
              <span className="inline-flex items-center gap-2">
                <Loader className="animate-spin w-4 h-4" /> Submitting...
              </span>
            ) : event ? (
              'Update Event'
            ) : (
              'Create Event'
            )}
          </Button>
        </div>
      </form>
    </Modal>
  );
};

// --- FileInputField Component with Preview Support ---
const FileInputField = ({ label, name, accept, multiple, onChange, files, previewUrl }) => (
  <div>
    <label className="block font-body font-semibold text-[11px] uppercase tracking-[0.15em] text-ink mb-2">
      {label}
    </label>
    <div className="flex flex-col items-center justify-center p-4 border-2 border-line border-dashed rounded-card bg-surface hover:bg-surface-2/60 transition-colors">
      {previewUrl ? (
        <div className="flex flex-col sm:flex-row items-center gap-4 w-full">
          <div className="relative rounded-control overflow-hidden border border-line bg-bg flex-shrink-0">
            <img src={previewUrl} alt="Preview" className="h-24 w-36 object-cover" />
          </div>
          <div className="flex-1 text-center sm:text-left space-y-2">
            <p className="text-tagline text-xs text-ink-muted">
              {files ? `New file chosen: ${files.name}` : 'Current image on file'}
            </p>
            <label
              htmlFor={name}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 bg-accent-soft text-accent rounded-full text-xs font-semibold uppercase tracking-[0.1em] hover:bg-accent hover:text-on-accent cursor-pointer transition-colors"
            >
              <UploadCloud className="w-4 h-4" />
              <span>{files ? 'Choose Another Image' : 'Upload New Image'}</span>
              <input
                id={name}
                type="file"
                name={name}
                accept={accept}
                multiple={multiple}
                onChange={onChange}
                className="sr-only"
              />
            </label>
          </div>
        </div>
      ) : (
        <div className="space-y-1.5 text-center py-2">
          <UploadCloud className="mx-auto h-9 w-9 text-accent/70" />
          <label htmlFor={name} className="relative cursor-pointer block">
            <span className="font-semibold text-accent hover:text-accent-strong text-sm underline underline-offset-4">
              Click to upload
            </span>
            <input
              id={name}
              type="file"
              name={name}
              accept={accept}
              multiple={multiple}
              onChange={onChange}
              className="sr-only"
            />
          </label>
          <p className="text-tagline text-xs text-ink-muted">PNG, JPG, WebP images</p>
          {files && !Array.isArray(files) && (
            <p className="text-xs text-[var(--status-success-ink)] font-medium">
              Selected: {files.name}
            </p>
          )}
        </div>
      )}
      {multiple && files && Array.isArray(files) && files.length > 0 && (
        <div className="mt-2">
          <Badge variant="soft">{files.length} images selected</Badge>
        </div>
      )}
    </div>
  </div>
);

// --- ADMIN ACCOUNTS & ACCESS MANAGER COMPONENT ---
const AdminAccountsManager = ({ loggedInUser }) => {
  const [admins, setAdmins] = useState([]);
  const [loading, setLoading] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [role, setRole] = useState('admin');
  const [submitting, setSubmitting] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  const loadAdmins = async () => {
    setLoading(true);
    try {
      const list = await getAdminUsers();
      setAdmins(list);
    } catch (err) {
      console.error('Failed to load admins:', err);
      setErrorMessage('Could not load admin accounts: ' + err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadAdmins();
  }, []);

  const handleCreateAdmin = async (e) => {
    e.preventDefault();
    setSuccessMessage('');
    setErrorMessage('');

    if (password !== confirmPassword) {
      setErrorMessage('Passwords do not match.');
      return;
    }
    if (password.length < 6) {
      setErrorMessage('Password must be at least 6 characters long.');
      return;
    }

    setSubmitting(true);
    try {
      const newAdmin = await createAdminUser(email, password, role);
      setSuccessMessage(`Admin account created successfully for ${newAdmin.email}!`);
      setEmail('');
      setPassword('');
      setConfirmPassword('');
      await loadAdmins();
      setTimeout(() => setSuccessMessage(''), 5000);
    } catch (err) {
      setErrorMessage(err.message || 'Failed to create admin user.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleDeleteAdmin = async (id, targetEmail) => {
    if (!window.confirm(`Are you sure you want to remove admin access for ${targetEmail}?`)) {
      return;
    }
    setSuccessMessage('');
    setErrorMessage('');
    try {
      await deleteAdminUser(id, loggedInUser.id);
      setSuccessMessage(`Admin ${targetEmail} was successfully removed.`);
      await loadAdmins();
      setTimeout(() => setSuccessMessage(''), 4000);
    } catch (err) {
      setErrorMessage(err.message || 'Failed to delete admin user.');
    }
  };

  return (
    <div className="space-y-8">
      <Card hoverable={false} className="p-6 sm:p-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="text-display text-2xl text-ink flex items-center gap-2.5">
            <Users className="w-6 h-6 text-accent" />
            <span>Admin Access &amp; Accounts</span>
          </h2>
          <p className="text-tagline text-sm text-ink-muted mt-1">
            Manage central administrator accounts stored securely in Neon PostgreSQL database. Any admin created here can immediately log in to this portal.
          </p>
        </div>
        <Button onClick={loadAdmins} disabled={loading} variant="outline" size="sm">
          {loading ? 'Refreshing...' : 'Refresh Accounts'}
        </Button>
      </Card>

      {successMessage && (
        <div className="p-4 bg-[var(--status-success-bg)] border border-[var(--status-success-line)] text-[var(--status-success-ink)] rounded-control text-sm font-medium">
          {successMessage}
        </div>
      )}
      {errorMessage && (
        <div className="p-4 bg-[var(--status-error-bg)] border border-[var(--status-error-line)] text-[var(--status-error-ink)] rounded-control text-sm font-medium">
          {errorMessage}
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <Card hoverable={false} className="lg:col-span-2 p-6 sm:p-8">
          <h3 className="text-display text-xl text-ink mb-6 flex items-center gap-3">
            <span>Active Administrators</span>
            <Badge variant="soft">
              {admins.length} {admins.length === 1 ? 'Account' : 'Accounts'}
            </Badge>
          </h3>

          {loading ? (
            <div className="py-12 flex justify-center items-center">
              <Loader className="w-8 h-8 animate-spin text-accent" />
            </div>
          ) : admins.length === 0 ? (
            <p className="text-tagline text-sm text-ink-muted py-8 text-center">
              No admin accounts found.
            </p>
          ) : (
            <div className="divide-y divide-line">
              {admins.map((admin) => {
                const isCurrent =
                  admin.id === loggedInUser.id ||
                  admin.email.toLowerCase() === loggedInUser.email.toLowerCase();
                return (
                  <div key={admin.id} className="py-4 flex items-center justify-between gap-4">
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="w-10 h-10 rounded-full bg-accent-soft text-accent flex items-center justify-center font-display font-bold text-sm shrink-0">
                        {admin.email.charAt(0).toUpperCase()}
                      </div>
                      <div className="min-w-0">
                        <div className="flex items-center gap-2 flex-wrap">
                          <p className="font-semibold text-ink text-sm truncate">
                            {admin.email}
                          </p>
                          {isCurrent && <Badge variant="navy">You (Active)</Badge>}
                          <Badge variant="outline">{admin.role}</Badge>
                        </div>
                        <p className="text-xs font-mono text-ink-muted mt-1">
                          Added{' '}
                          {admin.createdAt.toLocaleDateString('en-GB', {
                            day: 'numeric',
                            month: 'short',
                            year: 'numeric',
                          })}
                        </p>
                      </div>
                    </div>

                    <div>
                      {isCurrent ? (
                        <span className="text-tagline text-xs text-ink-muted px-3 py-1.5">
                          Current User
                        </span>
                      ) : (
                        <button
                          type="button"
                          onClick={() => handleDeleteAdmin(admin.id, admin.email)}
                          disabled={admins.length <= 1}
                          className="p-2 text-[var(--status-error-ink)] hover:bg-[var(--status-error-bg)] rounded-lg transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
                          title={
                            admins.length <= 1
                              ? 'Cannot delete the only remaining admin'
                              : 'Remove admin access'
                          }
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </Card>

        <Card hoverable={false} className="p-6 sm:p-8">
          <h3 className="text-display text-xl text-ink mb-1 flex items-center gap-2">
            <PlusCircle className="w-5 h-5 text-accent" />
            <span>Create New Admin</span>
          </h3>
          <p className="text-tagline text-xs text-ink-muted mb-6">
            Add a new team member with administrative privileges.
          </p>

          <form onSubmit={handleCreateAdmin} className="space-y-4">
            <Input
              type="email"
              label="Email Address"
              placeholder="name@devopsclub.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <Input
              type="password"
              label="Password (min. 6 characters)"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              minLength={6}
            />
            <Input
              type="password"
              label="Confirm Password"
              placeholder="••••••••"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              required
              minLength={6}
            />
            <Select
              label="Access Role"
              value={role}
              onChange={(e) => setRole(e.target.value)}
            >
              <option value="admin">Administrator (Full Access)</option>
              <option value="editor">Editor (Events &amp; Bulletins)</option>
            </Select>

            <Button type="submit" disabled={submitting} size="md" className="w-full mt-4">
              {submitting ? (
                <span className="inline-flex items-center gap-2">
                  <Loader className="w-4 h-4 animate-spin" />
                  <span>Creating Account...</span>
                </span>
              ) : (
                <span className="inline-flex items-center gap-2">
                  <PlusCircle className="w-4 h-4" />
                  <span>Create Admin Account</span>
                </span>
              )}
            </Button>
          </form>
        </Card>
      </div>
    </div>
  );
};
