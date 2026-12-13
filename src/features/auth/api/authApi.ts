import { apiRequest } from '../../../shared/api/httpClient';
import { AuthResponse, AuthUser } from '../types/auth.types';

export const authApi = {
  register(payload: { name: string; email: string; password: string }): Promise<AuthResponse> {
    return apiRequest<AuthResponse>('/auth/register', {
      method: 'POST',
      body: JSON.stringify(payload),
    });
  },

  login(payload: { email: string; password: string }): Promise<AuthResponse> {
    return apiRequest<AuthResponse>('/auth/login', {
      method: 'POST',
      body: JSON.stringify(payload),
    });
  },

  me(): Promise<{ user: AuthUser }> {
    return apiRequest<{ user: AuthUser }>('/auth/me');
  },
};
