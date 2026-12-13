import React, { useState } from 'react';
import { Modal } from '../../../shared/components/ui';
import { EventItem } from '../types/event.types';

interface AddSeatsModalProps {
  event: EventItem | null;
  onClose: () => void;
  onConfirm: (eventId: string, seats: number) => Promise<void>;
}

export function AddSeatsModal({ event, onClose, onConfirm }: AddSeatsModalProps) {
  const [seats, setSeats] = useState('50');
  const [submitting, setSubmitting] = useState(false);

  if (!event) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await onConfirm(event.id, Number(seats));
      setSeats('50');
      onClose();
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Modal isOpen={Boolean(event)} onClose={onClose} title="Add Seats to Event">
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="rounded-xl border border-slate-800 bg-slate-950/70 p-4">
          <p className="text-xs font-mono text-indigo-400">{event.eventCode}</p>
          <p className="font-semibold text-white">{event.name}</p>
          <p className="text-xs text-slate-400 mt-1">
            Current seats available: <strong className="text-white">{event.seatsAvailable}</strong>
          </p>
        </div>

        <div>
          <label htmlFor="add-seats-input" className="block text-sm font-medium text-slate-300 mb-1.5">
            Seats to Add
          </label>
          <input
            id="add-seats-input"
            type="number"
            min="1"
            step="1"
            required
            value={seats}
            onChange={(e) => setSeats(e.target.value)}
            className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3.5 py-2.5 text-sm text-white focus:border-indigo-500 focus:outline-none"
          />
        </div>

        <div className="flex justify-end gap-3 pt-2">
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
            className="rounded-xl bg-emerald-600 hover:bg-emerald-500 disabled:opacity-50 px-5 py-2 text-sm font-semibold text-white cursor-pointer"
          >
            {submitting ? 'Adding...' : 'Add Seats'}
          </button>
        </div>
      </form>
    </Modal>
  );
}
