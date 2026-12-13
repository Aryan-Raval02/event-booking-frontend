import { useCallback, useEffect, useState } from 'react';
import { Pencil, Plus, PlusCircle, Trash2 } from 'lucide-react';
import { ApiClientError } from '../../../shared/api/httpClient';
import { LoadingSpinner } from '../../../shared/components/ui';
import { useToast } from '../../../shared/context/ToastContext';
import { formatCurrency, formatDateTime } from '../../../shared/utils/formatters';
import { eventsApi } from '../api/eventsApi';
import { AddSeatsModal } from '../components/AddSeatsModal';
import { EventFormModal } from '../components/EventFormModal';
import { CreateEventPayload, EventItem } from '../types/event.types';

export function AdminEventsPage() {
  const { showToast } = useToast();
  const [events, setEvents] = useState<EventItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [formOpen, setFormOpen] = useState(false);
  const [editingEvent, setEditingEvent] = useState<EventItem | null>(null);
  const [seatsEvent, setSeatsEvent] = useState<EventItem | null>(null);

  const loadAllEvents = useCallback(async () => {
    setLoading(true);
    try {
      const data = await eventsApi.search({});
      setEvents(data.events);
    } catch (err) {
      showToast('error', err instanceof ApiClientError ? err.message : 'Failed to load events');
    } finally {
      setLoading(false);
    }
  }, [showToast]);

  useEffect(() => {
    loadAllEvents();
  }, [loadAllEvents]);

  const handleSaveEvent = async (payload: CreateEventPayload, eventId?: string) => {
    try {
      if (eventId) {
        const res = await eventsApi.update(eventId, payload);
        setEvents((prev) => prev.map((e) => (e.id === eventId ? res.event : e)));
        showToast('success', 'Event updated successfully.');
      } else {
        const res = await eventsApi.create(payload);
        setEvents((prev) => [...prev, res.event]);
        showToast('success', 'New event created.');
      }
    } catch (err) {
      showToast('error', err instanceof ApiClientError ? err.message : 'Failed to save event');
      throw err;
    }
  };

  const handleDelete = async (event: EventItem) => {
    try {
      await eventsApi.remove(event.id);
      setEvents((prev) => prev.filter((e) => e.id !== event.id));
      showToast('success', `Deleted "${event.name}".`);
    } catch (err) {
      showToast('error', err instanceof ApiClientError ? err.message : 'Failed to delete event');
    }
  };

  const handleAddSeats = async (eventId: string, seats: number) => {
    try {
      const res = await eventsApi.addSeats(eventId, seats);
      setEvents((prev) => prev.map((e) => (e.id === eventId ? res.event : e)));
      showToast('success', `Added ${seats} seats.`);
    } catch (err) {
      showToast('error', err instanceof ApiClientError ? err.message : 'Failed to add seats');
      throw err;
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-white">Admin Event Manager</h1>
          <p className="mt-1 text-sm text-slate-400">
            Create, edit, delete events, and expand seat capacity in real time
          </p>
        </div>

        <button
          type="button"
          onClick={() => {
            setEditingEvent(null);
            setFormOpen(true);
          }}
          className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 px-4 py-2.5 text-sm font-semibold text-white shadow-lg shadow-indigo-600/25 cursor-pointer"
        >
          <Plus className="h-4 w-4" />
          Add Event
        </button>
      </div>

      {loading ? (
        <LoadingSpinner label="Loading event catalog..." />
      ) : (
        <div className="overflow-x-auto rounded-2xl border border-slate-800 bg-slate-900/75 shadow-xl">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-slate-800 bg-slate-950/60 text-xs uppercase text-slate-400">
              <tr>
                <th className="px-5 py-3.5">Code</th>
                <th className="px-5 py-3.5">Event & Venue</th>
                <th className="px-5 py-3.5">Category</th>
                <th className="px-5 py-3.5">Date & Time</th>
                <th className="px-5 py-3.5">Price</th>
                <th className="px-5 py-3.5">Seats</th>
                <th className="px-5 py-3.5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800">
              {events.map((event) => (
                <tr key={event.id} className="hover:bg-slate-800/40 transition-colors">
                  <td className="px-5 py-4 font-mono text-xs text-indigo-300">{event.eventCode}</td>
                  <td className="px-5 py-4">
                    <div className="font-semibold text-white">{event.name}</div>
                    <div className="text-xs text-slate-400">{event.venue}</div>
                  </td>
                  <td className="px-5 py-4 text-xs text-slate-300">{event.category}</td>
                  <td className="px-5 py-4 text-xs text-slate-300">{formatDateTime(event.dateTime)}</td>
                  <td className="px-5 py-4 font-medium text-white">
                    {formatCurrency(event.ticketPrice)}
                  </td>
                  <td className="px-5 py-4">
                    <span
                      className={`font-semibold ${
                        event.seatsAvailable === 0 ? 'text-rose-400' : 'text-emerald-400'
                      }`}
                    >
                      {event.seatsAvailable}
                    </span>
                  </td>
                  <td className="px-5 py-4">
                    <div className="flex items-center justify-end gap-2">
                      <button
                        type="button"
                        onClick={() => setSeatsEvent(event)}
                        className="inline-flex items-center gap-1 rounded-lg border border-emerald-500/30 bg-emerald-500/10 hover:bg-emerald-500/20 px-2.5 py-1.5 text-xs font-medium text-emerald-300 cursor-pointer"
                        title="Add seats"
                      >
                        <PlusCircle className="h-3.5 w-3.5" />
                        Seats
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setEditingEvent(event);
                          setFormOpen(true);
                        }}
                        className="inline-flex items-center gap-1 rounded-lg border border-slate-700 bg-slate-800 hover:bg-slate-700 px-2.5 py-1.5 text-xs font-medium text-slate-200 cursor-pointer"
                        title="Edit event"
                      >
                        <Pencil className="h-3.5 w-3.5" />
                        Edit
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDelete(event)}
                        className="inline-flex items-center gap-1 rounded-lg border border-rose-500/30 bg-rose-500/10 hover:bg-rose-500/20 px-2.5 py-1.5 text-xs font-medium text-rose-300 cursor-pointer"
                        title="Delete event"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {events.length === 0 && (
                <tr>
                  <td colSpan={7} className="px-5 py-10 text-center text-slate-400">
                    No events created yet. Click &ldquo;Add Event&rdquo; to create one.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      )}

      <EventFormModal
        isOpen={formOpen}
        initialEvent={editingEvent}
        onClose={() => setFormOpen(false)}
        onSubmit={handleSaveEvent}
      />

      <AddSeatsModal
        event={seatsEvent}
        onClose={() => setSeatsEvent(null)}
        onConfirm={handleAddSeats}
      />
    </div>
  );
}
