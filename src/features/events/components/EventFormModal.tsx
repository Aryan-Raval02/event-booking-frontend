import React, { useEffect, useState } from 'react';
import { Modal } from '../../../shared/components/ui';
import { toDateTimeLocalValue } from '../../../shared/utils/formatters';
import {
  CreateEventPayload,
  EventCategory,
  EventItem,
} from '../types/event.types';

interface EventFormModalProps {
  isOpen: boolean;
  initialEvent: EventItem | null;
  onClose: () => void;
  onSubmit: (payload: CreateEventPayload, eventId?: string) => Promise<void>;
}

export function EventFormModal({
  isOpen,
  initialEvent,
  onClose,
  onSubmit,
}: EventFormModalProps) {
  const [eventCode, setEventCode] = useState('');
  const [name, setName] = useState('');
  const [venue, setVenue] = useState('');
  const [category, setCategory] = useState<EventCategory>('CONCERT');
  const [dateTime, setDateTime] = useState('');
  const [ticketPrice, setTicketPrice] = useState('50');
  const [seatsAvailable, setSeatsAvailable] = useState('100');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (initialEvent) {
      setEventCode(initialEvent.eventCode);
      setName(initialEvent.name);
      setVenue(initialEvent.venue);
      setCategory(initialEvent.category);
      setDateTime(toDateTimeLocalValue(initialEvent.dateTime));
      setTicketPrice(String(initialEvent.ticketPrice));
      setSeatsAvailable(String(initialEvent.seatsAvailable));
    } else {
      const defaultDate = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000);
      setEventCode('');
      setName('');
      setVenue('');
      setCategory('CONCERT');
      setDateTime(toDateTimeLocalValue(defaultDate.toISOString()));
      setTicketPrice('50');
      setSeatsAvailable('100');
    }
  }, [initialEvent, isOpen]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await onSubmit(
        {
          eventCode: eventCode.trim(),
          name: name.trim(),
          venue: venue.trim(),
          category,
          dateTime: new Date(dateTime).toISOString(),
          ticketPrice: Number(ticketPrice),
          seatsAvailable: Number(seatsAvailable),
        },
        initialEvent?.id,
      );
      onClose();
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={initialEvent ? 'Update Event Details' : 'Create New Event'}
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor="evt-code" className="block text-xs font-medium text-slate-300 mb-1">
              Event Code
            </label>
            <input
              id="evt-code"
              type="text"
              required
              minLength={2}
              value={eventCode}
              onChange={(e) => setEventCode(e.target.value)}
              placeholder="CONC-2026-10"
              className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-white focus:border-indigo-500 focus:outline-none"
            />
          </div>

          <div>
            <label htmlFor="evt-cat" className="block text-xs font-medium text-slate-300 mb-1">
              Category
            </label>
            <select
              id="evt-cat"
              value={category}
              onChange={(e) => setCategory(e.target.value as EventCategory)}
              className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-white focus:border-indigo-500 focus:outline-none"
            >
              <option value="CONCERT">Concert</option>
              <option value="CONFERENCE">Conference</option>
              <option value="SPORTS">Sports</option>
              <option value="THEATRE">Theatre</option>
              <option value="OTHER">Other</option>
            </select>
          </div>
        </div>

        <div>
          <label htmlFor="evt-name" className="block text-xs font-medium text-slate-300 mb-1">
            Event Name
          </label>
          <input
            id="evt-name"
            type="text"
            required
            minLength={2}
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Summer Jazz Festival"
            className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-white focus:border-indigo-500 focus:outline-none"
          />
        </div>

        <div>
          <label htmlFor="evt-venue" className="block text-xs font-medium text-slate-300 mb-1">
            Venue
          </label>
          <input
            id="evt-venue"
            type="text"
            required
            minLength={2}
            value={venue}
            onChange={(e) => setVenue(e.target.value)}
            placeholder="Grand Arena"
            className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-white focus:border-indigo-500 focus:outline-none"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="sm:col-span-1">
            <label htmlFor="evt-price" className="block text-xs font-medium text-slate-300 mb-1">
              Price ($)
            </label>
            <input
              id="evt-price"
              type="number"
              min="0"
              step="0.01"
              required
              value={ticketPrice}
              onChange={(e) => setTicketPrice(e.target.value)}
              className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-white focus:border-indigo-500 focus:outline-none"
            />
          </div>

          <div className="sm:col-span-1">
            <label htmlFor="evt-seats" className="block text-xs font-medium text-slate-300 mb-1">
              Seats Available
            </label>
            <input
              id="evt-seats"
              type="number"
              min="0"
              step="1"
              required
              value={seatsAvailable}
              onChange={(e) => setSeatsAvailable(e.target.value)}
              className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-white focus:border-indigo-500 focus:outline-none"
            />
          </div>

          <div className="sm:col-span-1">
            <label htmlFor="evt-date" className="block text-xs font-medium text-slate-300 mb-1">
              Date & Time
            </label>
            <input
              id="evt-date"
              type="datetime-local"
              required
              value={dateTime}
              onChange={(e) => setDateTime(e.target.value)}
              className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-white focus:border-indigo-500 focus:outline-none"
            />
          </div>
        </div>

        <div className="flex justify-end gap-3 pt-3">
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl border border-slate-700 px-4 py-2 text-sm font-medium text-slate-300 hover:bg-slate-800 cursor-pointer"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={submitting}
            className="rounded-xl bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 px-5 py-2 text-sm font-semibold text-white cursor-pointer"
          >
            {submitting ? 'Saving...' : initialEvent ? 'Save Changes' : 'Create Event'}
          </button>
        </div>
      </form>
    </Modal>
  );
}
