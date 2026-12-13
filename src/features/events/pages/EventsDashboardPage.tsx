import React, { useCallback, useEffect, useState } from 'react';
import { CalendarDays, Sparkles } from 'lucide-react';
import { ApiClientError } from '../../../shared/api/httpClient';
import { LoadingSpinner } from '../../../shared/components/ui';
import { useToast } from '../../../shared/context/ToastContext';
import { bookingsApi } from '../../bookings/api/bookingsApi';
import { eventsApi } from '../api/eventsApi';
import { BookTicketsModal } from '../components/BookTicketsModal';
import { EventCard } from '../components/EventCard';
import { EventSearchBar } from '../components/EventSearchBar';
import { EventItem, EventSearchFilters } from '../types/event.types';

export function EventsDashboardPage() {
  const { showToast } = useToast();
  const [events, setEvents] = useState<EventItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState<EventSearchFilters>({});
  const [isFiltered, setIsFiltered] = useState(false);
  const [selectedEvent, setSelectedEvent] = useState<EventItem | null>(null);

  const loadUpcoming = useCallback(async () => {
    setLoading(true);
    try {
      const data = await eventsApi.getUpcoming();
      setEvents(data.events);
      setIsFiltered(false);
    } catch (err) {
      showToast('error', err instanceof ApiClientError ? err.message : 'Failed to load events');
    } finally {
      setLoading(false);
    }
  }, [showToast]);

  useEffect(() => {
    loadUpcoming();
  }, [loadUpcoming]);

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    const hasAnyFilter = Object.values(filters).some((v) => v !== undefined && v !== '');
    if (!hasAnyFilter) {
      await loadUpcoming();
      return;
    }

    setLoading(true);
    try {
      const normalized: EventSearchFilters = {
        ...filters,
        startDate: filters.startDate ? new Date(`${filters.startDate}T00:00:00`).toISOString() : undefined,
        endDate: filters.endDate ? new Date(`${filters.endDate}T23:59:59.999`).toISOString() : undefined,
      };
      const data = await eventsApi.search(normalized);
      setEvents(data.events);
      setIsFiltered(true);
    } catch (err) {
      showToast('error', err instanceof ApiClientError ? err.message : 'Search failed');
    } finally {
      setLoading(false);
    }
  };

  const handleReset = async () => {
    setFilters({});
    await loadUpcoming();
  };

  const handleBookConfirm = async (eventId: string, tickets: number) => {
    try {
      await bookingsApi.bookTickets(eventId, tickets);
      setEvents((prev) =>
        prev.map((item) =>
          item.id === eventId
            ? { ...item, seatsAvailable: Math.max(0, item.seatsAvailable - tickets) }
            : item,
        ),
      );
      showToast('success', `Successfully booked ${tickets} ticket(s)!`);
    } catch (err) {
      showToast('error', err instanceof ApiClientError ? err.message : 'Booking failed');
      throw err;
    }
  };

  const totalSeatsAvailable = events.reduce((acc, item) => acc + item.seatsAvailable, 0);

  return (
    <div className="space-y-8">
      <section className="relative overflow-hidden rounded-3xl border border-indigo-500/20 bg-gradient-to-br from-indigo-950/70 via-slate-900 to-slate-950 p-6 sm:p-8 shadow-2xl">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-1.5 rounded-full border border-indigo-400/30 bg-indigo-500/10 px-3 py-1 text-xs font-medium text-indigo-300">
              <Sparkles className="h-3.5 w-3.5" />
              Live Ticket Marketplace
            </div>
            <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
              {isFiltered ? 'Matching Events' : 'Upcoming Events'}
            </h1>
            <p className="text-sm sm:text-base text-slate-300">
              Browse live concerts, conferences, sports matchups, and theatre shows with instant seat locking.
            </p>
          </div>

          <div className="flex gap-3 shrink-0">
            <div className="rounded-2xl border border-slate-800 bg-slate-950/70 px-5 py-3">
              <p className="text-xs text-slate-400">Events Shown</p>
              <p className="text-2xl font-bold text-white">{events.length}</p>
            </div>
            <div className="rounded-2xl border border-slate-800 bg-slate-950/70 px-5 py-3">
              <p className="text-xs text-slate-400">Seats Open</p>
              <p className="text-2xl font-bold text-indigo-400">{totalSeatsAvailable}</p>
            </div>
          </div>
        </div>
      </section>

      <EventSearchBar
        filters={filters}
        onChange={setFilters}
        onSearch={handleSearch}
        onReset={handleReset}
      />

      {loading ? (
        <LoadingSpinner label="Fetching events..." />
      ) : events.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-800 bg-slate-900/40 p-12 text-center space-y-2">
          <CalendarDays className="h-12 w-12 text-slate-600 mx-auto" />
          <h2 className="text-lg font-semibold text-white">No events match your criteria</h2>
          <p className="text-sm text-slate-400">
            Try clearing or widening your search filters to view upcoming events.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {events.map((event) => (
            <EventCard
              key={event.id}
              event={event}
              onBookClick={(selected) => setSelectedEvent(selected)}
            />
          ))}
        </div>
      )}

      <BookTicketsModal
        event={selectedEvent}
        onClose={() => setSelectedEvent(null)}
        onConfirm={handleBookConfirm}
      />
    </div>
  );
}
