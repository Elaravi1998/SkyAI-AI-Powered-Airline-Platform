from django.test import TestCase
from django.utils import timezone
from datetime import timedelta
from rest_framework.test import APIClient
from rest_framework import status
from flights.models import Flight

class AIAPITestCase(TestCase):
    def setUp(self):
        self.client = APIClient()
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
            status="DELAYED",
            delay_reason="Weather conditions",
            stops=0
        )

    def test_ai_chat_rag_endpoint(self):
        payload = {"message": "What is the baggage allowance?"}
        response = self.client.post('/api/ai/chat/', payload, format='json')
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertIn("response", response.data)
        self.assertIn("sources", response.data)

    def test_ai_recommendation_endpoint(self):
        payload = {"origin": "Chennai", "destination": "Frankfurt", "preference": "cheapest"}
        response = self.client.post('/api/ai/recommend/', payload, format='json')
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertIn("recommended_flight", response.data)
        self.assertIn("score", response.data)

    def test_ai_disruption_alert_endpoint(self):
        payload = {"flight_number": "LH759"}
        response = self.client.post('/api/ai/flight-alert/', payload, format='json')
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(response.data["status"], "DELAYED")
        self.assertIn("action_items", response.data)

    def test_ai_tools_list_endpoint(self):
        response = self.client.get('/api/ai/tools/')
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertIn("tools", response.data)
