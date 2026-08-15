import { fetchAPI } from './api';

export const flightService = {
  getAirports: async () => {
    return await fetchAPI('/airports/');
  },

  searchFlights: async (filters = {}) => {
    const query = new URLSearchParams();
    if (filters.origin) query.append('origin', filters.origin);
    if (filters.destination) query.append('destination', filters.destination);
    if (filters.flight_class) query.append('flight_class', filters.flight_class);

    const queryString = query.toString() ? `?${query.toString()}` : '';
    return await fetchAPI(`/flights/${queryString}`);
  },

  getFlightStatus: async (flightNumber) => {
    return await fetchAPI(`/flights/status_check/?flight_number=${encodeURIComponent(flightNumber)}`);
  }
};

export default flightService;
