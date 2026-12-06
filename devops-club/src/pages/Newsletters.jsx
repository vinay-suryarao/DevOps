import React, { useState, useEffect } from 'react';
import { subscribeAnnouncements } from '../db/neonService';
import { FileText, Search } from 'lucide-react';
import { Badge, Card, EditorialBackground, SectionHeader, Skeleton } from '../components/ui';

export default function Newsletters() {
  const [announcements, setAnnouncements] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedDate, setSelectedDate] = useState('');
  const [filteredAnnouncements, setFilteredAnnouncements] = useState([]);

  useEffect(() => {
    const unsubscribe = subscribeAnnouncements(
      (announcementsData) => {
        setAnnouncements(announcementsData);
        setLoading(false);
      },
      (error) => {
        console.error('Error fetching announcements: ', error);
        setLoading(false);
      }
    );
    return () => unsubscribe();
  }, []);

  useEffect(() => {
    let results = announcements;
    if (searchTerm) {
      results = results.filter((item) =>
        item.title.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }
    if (selectedDate) {
      results = results.filter((item) => {
        if (!item.createdAt) return false;
        const itemDate = new Date(item.createdAt.seconds * 1000).toISOString().split('T')[0];
        return itemDate === selectedDate;
      });
    }
    setFilteredAnnouncements(results);
  }, [searchTerm, selectedDate, announcements]);

  const formatDate = (timestamp) => {
    if (!timestamp) return 'Just now';
    return new Date(timestamp.seconds * 1000).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  return (
    <div className="relative bg-bg text-ink min-h-screen section-pad overflow-hidden">
      <EditorialBackground glyph="NEWS" secondaryGlyph="01/" />

      <div className="container-shell relative z-content max-w-4xl">
        <SectionHeader
          eyebrow="BULLETINS · 01"
          title={
            <>
              DevOps <em className="text-emphasis">Announcements</em>
            </>
          }
          tagline="The latest news, updates, and articles from our team."
          align="center"
        />

        {/* Search & Date Filter Bar */}
        <Card hoverable={false} variant="surface" className="p-4 sm:p-5 mb-10">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="relative w-full sm:w-2/3">
              <Search
                size={18}
                className="text-ink-muted absolute top-1/2 left-4 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="search"
                aria-label="Search announcements by title"
                placeholder="Search by title..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-11 pr-4 py-3 rounded-control border border-line bg-bg font-body text-sm text-ink placeholder:text-ink-muted/60 focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20"
              />
            </div>
            <div className="relative w-full sm:w-1/3">
              <input
                type="date"
                aria-label="Filter announcements by date"
                value={selectedDate}
                onChange={(e) => setSelectedDate(e.target.value)}
                className="w-full px-4 py-3 rounded-control border border-line bg-bg font-body text-sm text-ink focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20"
              />
            </div>
          </div>
        </Card>

        {loading ? (
          <div className="space-y-6">
            {[1, 2, 3].map((i) => (
              <Card key={i} hoverable={false} className="p-6 sm:p-8 space-y-4">
                <Skeleton className="h-5 w-32" />
                <Skeleton className="h-8 w-3/4" />
                <Skeleton className="h-20 w-full" />
              </Card>
            ))}
          </div>
        ) : filteredAnnouncements.length === 0 ? (
          <Card hoverable={false} variant="surface" className="p-12 text-center">
            <FileText className="mx-auto w-14 h-14 text-accent/60 mb-4" aria-hidden="true" />
            <h2 className="text-display text-2xl text-ink">No Announcements Found</h2>
          </Card>
        ) : (
          <div className="space-y-6">
            {filteredAnnouncements.map((item, idx) => (
              <Card key={item.id} number={idx + 1} className="p-6 sm:p-8">
                <article>
                  <Badge variant="soft" className="mb-4">
                    {formatDate(item.createdAt)}
                  </Badge>
                  <h2 className="text-display text-2xl sm:text-3xl text-ink">
                    {item.title}
                  </h2>
                  <p className="mt-4 text-ink-muted leading-relaxed whitespace-pre-wrap">
                    {item.content}
                  </p>
                </article>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
