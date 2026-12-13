import { apiRequest } from '../../../shared/api/httpClient';
import {
  CreateEventPayload,
  EventItem,
  EventSearchFilters,
  UpdateEventPayload,
} from '../types/event.types';

export const eventsApi = {
  getUpcoming(): Promise<{ events: EventItem[] }> {
    return apiRequest<{ events: EventItem[] }>('/events');
  },

  search(filters: EventSearchFilters): Promise<{ events: EventItem[] }> {
    const params = new URLSearchParams();
    Object.entries(filters).forEach(([key, value]) => {
      if (value !== undefined && value !== '') {
        params.set(key, value);
      }
    });
    const query = params.toString();
    return apiRequest<{ events: EventItem[] }>(`/events/search${query ? `?${query}` : ''}`);
  },

  create(payload: CreateEventPayload): Promise<{ event: EventItem }> {
    return apiRequest<{ event: EventItem }>('/events', {
      method: 'POST',
      body: JSON.stringify(payload),
    });
  },

  update(id: string, payload: UpdateEventPayload): Promise<{ event: EventItem }> {
    return apiRequest<{ event: EventItem }>(`/events/${id}`, {
      method: 'PUT',
      body: JSON.stringify(payload),
    });
  },

  remove(id: string): Promise<{ deleted: boolean }> {
    return apiRequest<{ deleted: boolean }>(`/events/${id}`, {
      method: 'DELETE',
    });
  },

  addSeats(id: string, seats: number): Promise<{ event: EventItem }> {
    return apiRequest<{ event: EventItem }>(`/events/${id}/add-seats`, {
      method: 'POST',
      body: JSON.stringify({ seats }),
    });
  },
};
