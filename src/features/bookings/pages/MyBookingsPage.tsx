import { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { TicketCheck, ArrowRight } from 'lucide-react';
import { ApiClientError } from '../../../shared/api/httpClient';
import { LoadingSpinner } from '../../../shared/components/ui';
import { useToast } from '../../../shared/context/ToastContext';
import { formatCurrency } from '../../../shared/utils/formatters';
import { bookingsApi } from '../api/bookingsApi';
import { BookingCard } from '../components/BookingCard';
import { BookingItem } from '../types/booking.types';

export function MyBookingsPage() {
  const { showToast } = useToast();
  const [bookings, setBookings] = useState<BookingItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [cancellingId, setCancellingId] = useState<string | null>(null);

  const loadBookings = useCallback(async () => {
    setLoading(true);
    try {
      const data = await bookingsApi.getMyBookings();
      setBookings(data.bookings);
    } catch (err) {
      showToast('error', err instanceof ApiClientError ? err.message : 'Failed to load bookings');
    } finally {
      setLoading(false);
    }
  }, [showToast]);

  useEffect(() => {
    loadBookings();
  }, [loadBookings]);

  const handleCancel = async (bookingId: string) => {
    setCancellingId(bookingId);
    try {
      const data = await bookingsApi.cancelBooking(bookingId);
      setBookings((prev) =>
        prev.map((item) =>
          item.id === bookingId ? { ...item, status: data.booking.status } : item,
        ),
      );
      showToast('success', 'Booking cancelled and seats restored.');
    } catch (err) {
      showToast('error', err instanceof ApiClientError ? err.message : 'Cancellation failed');
    } finally {
      setCancellingId(null);
    }
  };

  const confirmedCount = bookings.filter((b) => b.status === 'CONFIRMED').length;
  const totalConfirmedSpend = bookings
    .filter((b) => b.status === 'CONFIRMED')
    .reduce((sum, b) => sum + b.totalPrice, 0);

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-white">My Bookings</h1>
          <p className="mt-1 text-sm text-slate-400">
            Track your confirmed passes and cancel upcoming reservations if plans change
          </p>
        </div>

        <div className="flex gap-3">
          <div className="rounded-xl border border-slate-800 bg-slate-900/80 px-4 py-2.5">
            <p className="text-xs text-slate-400">Active Passes</p>
            <p className="text-lg font-bold text-white">{confirmedCount}</p>
          </div>
          <div className="rounded-xl border border-slate-800 bg-slate-900/80 px-4 py-2.5">
            <p className="text-xs text-slate-400">Confirmed Total</p>
            <p className="text-lg font-bold text-indigo-400">{formatCurrency(totalConfirmedSpend)}</p>
          </div>
        </div>
      </div>

      {loading ? (
        <LoadingSpinner label="Loading your bookings..." />
      ) : bookings.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-800 bg-slate-900/40 p-12 text-center space-y-4">
          <TicketCheck className="h-12 w-12 text-slate-600 mx-auto" />
          <div>
            <h2 className="text-lg font-semibold text-white">No bookings yet</h2>
            <p className="text-sm text-slate-400 mt-1">
              Explore upcoming concerts, conferences, sports, and theatre shows.
            </p>
          </div>
          <Link
            to="/"
            className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 px-4 py-2.5 text-sm font-semibold text-white transition-colors"
          >
            Browse Upcoming Events
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      ) : (
        <div className="space-y-4">
          {bookings.map((booking) => (
            <BookingCard
              key={booking.id}
              booking={booking}
              onCancel={handleCancel}
              cancelling={cancellingId === booking.id}
            />
          ))}
        </div>
      )}
    </div>
  );
}
