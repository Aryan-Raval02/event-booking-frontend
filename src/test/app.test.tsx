import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { EventCard } from '../features/events/components/EventCard';
import { BookingCard } from '../features/bookings/components/BookingCard';
import { EventsDashboardPage } from '../features/events/pages/EventsDashboardPage';
import { MyBookingsPage } from '../features/bookings/pages/MyBookingsPage';
import { ToastProvider } from '../shared/context/ToastContext';
import { eventsApi } from '../features/events/api/eventsApi';
import { bookingsApi } from '../features/bookings/api/bookingsApi';
import { EventItem } from '../features/events/types/event.types';
import { BookingItem } from '../features/bookings/types/booking.types';

const futureIso = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString();
const pastIso = new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString();

const baseEvent: EventItem = {
  id: 'evt-1',
  eventCode: 'CONC-01',
  name: 'Neon Horizons Tour',
  venue: 'Starlight Arena',
  category: 'CONCERT',
  dateTime: futureIso,
  ticketPrice: 75,
  seatsAvailable: 20,
};

describe('Frontend Event & Booking Components', () => {
  beforeEach(() => {
    vi.restoreAllMocks();
  });

  it('enables Book Tickets for upcoming available events and disables for sold-out or past events', () => {
    const onBook = vi.fn();

    const { rerender } = render(<EventCard event={baseEvent} onBookClick={onBook} />);
    expect(screen.getByRole('button', { name: /book tickets/i })).toBeEnabled();

    rerender(
      <EventCard event={{ ...baseEvent, seatsAvailable: 0 }} onBookClick={onBook} />,
    );
    expect(screen.getByRole('button', { name: /sold out/i })).toBeDisabled();

    rerender(
      <EventCard event={{ ...baseEvent, dateTime: pastIso }} onBookClick={onBook} />,
    );
    expect(screen.getByRole('button', { name: /event started/i })).toBeDisabled();
  });

  it('renders Cancel Booking only on confirmed upcoming bookings', () => {
    const onCancel = vi.fn();
    const booking: BookingItem = {
      id: 'bk-1',
      userId: 'usr-1',
      eventId: 'evt-1',
      tickets: 2,
      totalPrice: 150,
      bookedAt: new Date().toISOString(),
      status: 'CONFIRMED',
      event: baseEvent,
    };

    const { rerender } = render(
      <BookingCard booking={booking} onCancel={onCancel} cancelling={false} />,
    );
    expect(screen.getByRole('button', { name: /cancel booking/i })).toBeEnabled();

    rerender(
      <BookingCard
        booking={{ ...booking, status: 'CANCELLED' }}
        onCancel={onCancel}
        cancelling={false}
      />,
    );
    expect(screen.queryByRole('button', { name: /cancel booking/i })).not.toBeInTheDocument();

    rerender(
      <BookingCard
        booking={{ ...booking, event: { ...baseEvent, dateTime: pastIso } }}
        onCancel={onCancel}
        cancelling={false}
      />,
    );
    expect(screen.queryByRole('button', { name: /cancel booking/i })).not.toBeInTheDocument();
  });

  it('allows browsing upcoming events and booking tickets on EventsDashboardPage', async () => {
    const user = userEvent.setup();
    vi.spyOn(eventsApi, 'getUpcoming').mockResolvedValue({ events: [baseEvent] });
    vi.spyOn(bookingsApi, 'bookTickets').mockResolvedValue({
      booking: {
        id: 'bk-new',
        userId: 'usr-1',
        eventId: 'evt-1',
        tickets: 2,
        totalPrice: 150,
        bookedAt: new Date().toISOString(),
        status: 'CONFIRMED',
        event: baseEvent,
      },
    });

    render(
      <MemoryRouter>
        <ToastProvider>
          <EventsDashboardPage />
        </ToastProvider>
      </MemoryRouter>,
    );

    expect(await screen.findByText('Neon Horizons Tour')).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /book tickets/i }));
    await user.click(screen.getByRole('button', { name: /increase tickets/i }));
    await user.click(screen.getByRole('button', { name: /confirm booking/i }));

    await waitFor(() => {
      expect(bookingsApi.bookTickets).toHaveBeenCalledWith('evt-1', 2);
      expect(screen.getByText(/18 seats available/i)).toBeInTheDocument();
    });
  });

  it('allows cancelling a confirmed booking on MyBookingsPage', async () => {
    const user = userEvent.setup();
    const confirmedBooking: BookingItem = {
      id: 'bk-1',
      userId: 'usr-1',
      eventId: 'evt-1',
      tickets: 2,
      totalPrice: 150,
      bookedAt: new Date().toISOString(),
      status: 'CONFIRMED',
      event: baseEvent,
    };

    vi.spyOn(bookingsApi, 'getMyBookings').mockResolvedValue({
      bookings: [confirmedBooking],
    });
    vi.spyOn(bookingsApi, 'cancelBooking').mockResolvedValue({
      booking: { ...confirmedBooking, status: 'CANCELLED' },
    });

    render(
      <MemoryRouter>
        <ToastProvider>
          <MyBookingsPage />
        </ToastProvider>
      </MemoryRouter>,
    );

    expect(await screen.findByText('Neon Horizons Tour')).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: /cancel booking/i }));

    await waitFor(() => {
      expect(bookingsApi.cancelBooking).toHaveBeenCalledWith('bk-1');
      expect(screen.getByText('CANCELLED')).toBeInTheDocument();
    });
  });
});
