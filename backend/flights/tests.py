from django.test import TestCase
from django.utils import timezone
from datetime import timedelta
from rest_framework.test import APIClient
from rest_framework import status
from flights.models import Airport, Flight, Booking, Passenger

class FlightsAPITestCase(TestCase):
    def setUp(self):
        self.client = APIClient()
        self.airport = Airport.objects.create(code="FRA", name="Frankfurt Airport", city="Frankfurt", country="Germany")
        self.flight = Flight.objects.create(
            flight_number="LH759",
            airline="Lufthansa",
            origin="Chennai",
            destination="Frankfurt",
            departure_time=timezone.now() + timedelta(days=1),
            arrival_time=timezone.now() + timedelta(days=1, hours=9),
            duration_minutes=540,
            price=600.00,
            available_seats=150,
            status="ON_TIME",
            stops=0
        )

    def test_list_airports(self):
        response = self.client.get('/api/airports/')
        self.assertEqual(response.status_code, status.HTTP_200_OK)

    def test_list_flights(self):
        response = self.client.get('/api/flights/')
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertTrue(len(response.data['results']) > 0)

    def test_filter_flights_by_origin(self):
        response = self.client.get('/api/flights/?origin=Chennai')
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(response.data['results'][0]['flight_number'], 'LH759')

    def test_create_booking(self):
        payload = {
            "user_email": "testuser@lufthansa.com",
            "flight": self.flight.id,
            "passenger_count": 1,
            "total_price": "600.00",
            "status": "CONFIRMED"
        }
        response = self.client.post('/api/bookings/', payload)
        self.assertEqual(response.status_code, status.HTTP_201_CREATED)
        self.assertIn("booking_reference", response.data)
