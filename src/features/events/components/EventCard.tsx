import { Calendar, MapPin, Ticket, Users } from 'lucide-react';
import { formatCurrency, formatDateTime, isEventPast } from '../../../shared/utils/formatters';
import { EventCategory, EventItem } from '../types/event.types';

const CATEGORY_STYLES: Record<EventCategory, string> = {
  CONCERT: 'bg-fuchsia-500/15 text-fuchsia-300 border-fuchsia-500/30',
  CONFERENCE: 'bg-sky-500/15 text-sky-300 border-sky-500/30',
  SPORTS: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30',
  THEATRE: 'bg-amber-500/15 text-amber-300 border-amber-500/30',
  OTHER: 'bg-slate-500/15 text-slate-300 border-slate-500/30',
};

interface EventCardProps {
  event: EventItem;
  onBookClick: (event: EventItem) => void;
}

export function EventCard({ event, onBookClick }: EventCardProps) {
  const isSoldOut = event.seatsAvailable <= 0;
  const hasStarted = isEventPast(event.dateTime);
  const isDisabled = isSoldOut || hasStarted;

  let buttonLabel = 'Book Tickets';
  if (hasStarted) buttonLabel = 'Event Started';
  else if (isSoldOut) buttonLabel = 'Sold Out';

  return (
    <article className="group flex flex-col justify-between rounded-2xl border border-slate-800 bg-slate-900/75 p-6 shadow-lg hover:border-indigo-500/50 hover:bg-slate-900 transition-all">
      <div>
        <div className="flex items-center justify-between gap-2 mb-3">
          <span
            className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold ${
              CATEGORY_STYLES[event.category] ?? CATEGORY_STYLES.OTHER
            }`}
          >
            {event.category}
          </span>
          <span className="text-xs font-mono text-slate-400 bg-slate-800/90 px-2 py-0.5 rounded-md">
            {event.eventCode}
          </span>
        </div>

        <h3 className="text-lg font-bold text-white group-hover:text-indigo-300 transition-colors line-clamp-2">
          {event.name}
        </h3>

        <div className="mt-4 space-y-2 text-sm text-slate-400">
          <div className="flex items-center gap-2">
            <Calendar className="h-4 w-4 shrink-0 text-indigo-400" />
            <span>{formatDateTime(event.dateTime)}</span>
          </div>
          <div className="flex items-center gap-2">
            <MapPin className="h-4 w-4 shrink-0 text-indigo-400" />
            <span className="truncate">{event.venue}</span>
          </div>
          <div className="flex items-center gap-2">
            <Users className="h-4 w-4 shrink-0 text-indigo-400" />
            <span
              className={
                isSoldOut
                  ? 'text-rose-400 font-medium'
                  : event.seatsAvailable <= 15
                    ? 'text-amber-400 font-medium'
                    : 'text-slate-300'
              }
            >
              {isSoldOut ? '0 seats left' : `${event.seatsAvailable} seats available`}
            </span>
          </div>
        </div>
      </div>

      <div className="mt-6 pt-4 border-t border-slate-800 flex items-center justify-between gap-4">
        <div>
          <p className="text-xs text-slate-500">Ticket Price</p>
          <p className="text-xl font-bold text-white">{formatCurrency(event.ticketPrice)}</p>
        </div>

        <button
          type="button"
          disabled={isDisabled}
          onClick={() => onBookClick(event)}
          className={`inline-flex items-center gap-1.5 rounded-xl px-4 py-2.5 text-sm font-semibold transition-all ${
            isDisabled
              ? 'bg-slate-800 text-slate-500 cursor-not-allowed border border-slate-700'
              : 'bg-indigo-600 hover:bg-indigo-500 text-white shadow-lg shadow-indigo-600/25 cursor-pointer'
          }`}
        >
          <Ticket className="h-4 w-4" />
          {buttonLabel}
        </button>
      </div>
    </article>
  );
}
