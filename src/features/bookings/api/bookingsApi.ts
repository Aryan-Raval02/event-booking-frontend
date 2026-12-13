import { apiRequest } from '../../../shared/api/httpClient';
import { BookingItem } from '../types/booking.types';

export const bookingsApi = {
  bookTickets(eventId: string, tickets: number): Promise<{ booking: BookingItem }> {
    return apiRequest<{ booking: BookingItem }>(`/events/${eventId}/book`, {
      method: 'POST',
      body: JSON.stringify({ tickets }),
    });
  },

  getMyBookings(): Promise<{ bookings: BookingItem[] }> {
    return apiRequest<{ bookings: BookingItem[] }>('/bookings/me');
  },

  cancelBooking(bookingId: string): Promise<{ booking: BookingItem }> {
    return apiRequest<{ booking: BookingItem }>(`/bookings/${bookingId}/cancel`, {
      method: 'POST',
    });
  },
};
