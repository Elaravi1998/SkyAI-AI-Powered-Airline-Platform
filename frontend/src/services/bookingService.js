import { fetchAPI } from './api';

export const bookingService = {
  // CREATE (POST)
  createBooking: async (bookingData) => {
    return await fetchAPI('/bookings/', {
      method: 'POST',
      body: JSON.stringify(bookingData),
    });
  },

  // READ (GET List)
  getBookings: async (email = '') => {
    const query = new URLSearchParams();
    if (email) query.append('email', email);
    const queryString = query.toString() ? `?${query.toString()}` : '';
    return await fetchAPI(`/bookings/${queryString}`);
  },

  // READ (GET Single)
  getBookingById: async (id) => {
    return await fetchAPI(`/bookings/${id}/`);
  },

  // UPDATE (PUT)
  updateBooking: async (id, updateData) => {
    return await fetchAPI(`/bookings/${id}/`, {
      method: 'PUT',
      body: JSON.stringify(updateData),
    });
  },

  // UPDATE Partial (PATCH)
  patchBooking: async (id, patchData) => {
    return await fetchAPI(`/bookings/${id}/`, {
      method: 'PATCH',
      body: JSON.stringify(patchData),
    });
  },

  // DELETE (DELETE)
  deleteBooking: async (id) => {
    return await fetchAPI(`/bookings/${id}/`, {
      method: 'DELETE',
    });
  },

  // Lookup Specific Booking by Reference / Email
  lookupBooking: async (ref, email) => {
    const query = new URLSearchParams();
    if (ref) query.append('ref', ref);
    if (email) query.append('email', email);
    return await fetchAPI(`/bookings/lookup/?${query.toString()}`);
  }
};

export default bookingService;
