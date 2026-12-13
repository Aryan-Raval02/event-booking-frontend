import { Calendar, MapPin, Ticket, XCircle } from 'lucide-react';
import { formatCurrency, formatDateTime, isEventPast } from '../../../shared/utils/formatters';
import { BookingItem } from '../types/booking.types';

interface BookingCardProps {
  booking: BookingItem;
  onCancel: (bookingId: string) => void;
  cancelling: boolean;
}

export function BookingCard({ booking, onCancel, cancelling }: BookingCardProps) {
  const isConfirmed = booking.status === 'CONFIRMED';
  const hasStarted = isEventPast(booking.event.dateTime);
  const canCancel = isConfirmed && !hasStarted;

  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-900/75 p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-5 hover:border-slate-700 transition-colors">
      <div className="space-y-2.5">
        <div className="flex flex-wrap items-center gap-2.5">
          <span
            className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold ${
              isConfirmed
                ? 'bg-emerald-500/15 text-emerald-300 border border-emerald-500/30'
                : 'bg-slate-700/40 text-slate-300 border border-slate-600/40'
            }`}
          >
            {booking.status}
          </span>
          <span className="text-xs font-mono text-slate-400 bg-slate-800 px-2 py-0.5 rounded-md">
            {booking.event.eventCode}
          </span>
          <span className="text-xs text-slate-500">
            Booked {formatDateTime(booking.bookedAt)}
          </span>
        </div>

        <h3 className="text-lg font-semibold text-white">{booking.event.name}</h3>

        <div className="flex flex-wrap gap-x-5 gap-y-1.5 text-sm text-slate-400">
          <span className="inline-flex items-center gap-1.5">
            <Calendar className="h-4 w-4 text-indigo-400" />
            {formatDateTime(booking.event.dateTime)}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <MapPin className="h-4 w-4 text-indigo-400" />
            {booking.event.venue}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Ticket className="h-4 w-4 text-indigo-400" />
            {booking.tickets} {booking.tickets === 1 ? 'ticket' : 'tickets'}
          </span>
        </div>
      </div>

      <div className="flex sm:flex-col items-center sm:items-end justify-between gap-3 border-t sm:border-t-0 pt-4 sm:pt-0 border-slate-800">
        <div className="text-left sm:text-right">
          <p className="text-xs uppercase tracking-wider text-slate-500">Total Paid</p>
          <p className="text-xl font-bold text-white">{formatCurrency(booking.totalPrice)}</p>
        </div>

        {canCancel ? (
          <button
            type="button"
            disabled={cancelling}
            onClick={() => onCancel(booking.id)}
            className="inline-flex items-center gap-1.5 rounded-xl border border-rose-500/40 bg-rose-500/10 hover:bg-rose-500/20 disabled:opacity-50 px-3.5 py-2 text-xs font-semibold text-rose-300 transition-colors cursor-pointer"
          >
            <XCircle className="h-4 w-4" />
            {cancelling ? 'Cancelling...' : 'Cancel Booking'}
          </button>
        ) : (
          isConfirmed &&
          hasStarted && (
            <span className="text-xs text-slate-500">Event already started</span>
          )
        )}
      </div>
    </div>
  );
}
