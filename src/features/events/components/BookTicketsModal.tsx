import React, { useState } from 'react';
import { Minus, Plus, Ticket } from 'lucide-react';
import { Modal } from '../../../shared/components/ui';
import { formatCurrency, formatDateTime } from '../../../shared/utils/formatters';
import { EventItem } from '../types/event.types';

interface BookTicketsModalProps {
  event: EventItem | null;
  onClose: () => void;
  onConfirm: (eventId: string, tickets: number) => Promise<void>;
}

export function BookTicketsModal({ event, onClose, onConfirm }: BookTicketsModalProps) {
  const [tickets, setTickets] = useState(1);
  const [submitting, setSubmitting] = useState(false);

  if (!event) return null;

  const maxSeats = event.seatsAvailable;
  const total = Math.round(event.ticketPrice * tickets * 100) / 100;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await onConfirm(event.id, tickets);
      setTickets(1);
      onClose();
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Modal isOpen={Boolean(event)} onClose={onClose} title="Confirm Ticket Booking">
      <form onSubmit={handleSubmit} className="space-y-5">
        <div className="rounded-xl border border-slate-800 bg-slate-950/70 p-4 space-y-1">
          <p className="text-xs font-mono text-indigo-400">{event.eventCode}</p>
          <h3 className="text-base font-bold text-white">{event.name}</h3>
          <p className="text-xs text-slate-400">
            {formatDateTime(event.dateTime)} · {event.venue}
          </p>
        </div>

        <div className="flex items-center justify-between">
          <div>
            <label htmlFor="ticket-count" className="text-sm font-medium text-slate-200">
              Number of Tickets
            </label>
            <p className="text-xs text-slate-400">{maxSeats} seats currently available</p>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setTickets((t) => Math.max(1, t - 1))}
              disabled={tickets <= 1}
              className="rounded-lg border border-slate-700 bg-slate-800 p-2 text-slate-200 hover:bg-slate-700 disabled:opacity-40 cursor-pointer"
              aria-label="Decrease tickets"
            >
              <Minus className="h-4 w-4" />
            </button>
            <input
              id="ticket-count"
              type="number"
              min={1}
              max={maxSeats}
              step={1}
              value={tickets}
              onChange={(e) => {
                const val = Math.floor(Number(e.target.value));
                if (!Number.isNaN(val)) {
                  setTickets(Math.max(1, Math.min(maxSeats, val)));
                }
              }}
              className="w-16 rounded-lg border border-slate-700 bg-slate-950 py-1.5 text-center text-sm font-semibold text-white"
            />
            <button
              type="button"
              onClick={() => setTickets((t) => Math.min(maxSeats, t + 1))}
              disabled={tickets >= maxSeats}
              className="rounded-lg border border-slate-700 bg-slate-800 p-2 text-slate-200 hover:bg-slate-700 disabled:opacity-40 cursor-pointer"
              aria-label="Increase tickets"
            >
              <Plus className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="rounded-xl bg-indigo-950/40 border border-indigo-500/30 p-4 flex items-center justify-between">
          <span className="text-sm text-indigo-200">Total Amount</span>
          <span className="text-xl font-bold text-white">{formatCurrency(total)}</span>
        </div>

        <div className="flex items-center justify-end gap-3 pt-2">
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl border border-slate-700 px-4 py-2 text-sm font-medium text-slate-300 hover:bg-slate-800 cursor-pointer"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={submitting || tickets < 1 || tickets > maxSeats}
            className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 px-5 py-2 text-sm font-semibold text-white cursor-pointer"
          >
            <Ticket className="h-4 w-4" />
            {submitting ? 'Booking...' : 'Confirm Booking'}
          </button>
        </div>
      </form>
    </Modal>
  );
}
