from django.core.management.base import BaseCommand
from django.utils import timezone
from datetime import timedelta
from flights.models import Airport, Flight, Booking, Passenger

class Command(BaseCommand):
    help = 'Seeds initial sample data for airports, flights, bookings, and passengers in Indian Rupees (INR).'

    def handle(self, *args, **kwargs):
        self.stdout.write("Seeding database with INR pricing...")

        # 1. Seed Airports
        airports_data = [
            {"code": "HYD", "name": "Rajiv Gandhi International Airport", "city": "Hyderabad", "country": "India"},
            {"code": "BLR", "name": "Kempegowda International Airport", "city": "Bengaluru", "country": "India"},
            {"code": "MAA", "name": "Chennai International Airport", "city": "Chennai", "country": "India"},
            {"code": "DEL", "name": "Indira Gandhi International Airport", "city": "Delhi", "country": "India"},
            {"code": "BOM", "name": "Chhatrapati Shivaji Maharaj Airport", "city": "Mumbai", "country": "India"},
            {"code": "FRA", "name": "Frankfurt Airport", "city": "Frankfurt", "country": "Germany"},
            {"code": "MUC", "name": "Munich Airport", "city": "Munich", "country": "Germany"},
            {"code": "AMS", "name": "Amsterdam Airport Schiphol", "city": "Amsterdam", "country": "Netherlands"},
            {"code": "JFK", "name": "John F. Kennedy International Airport", "city": "New York", "country": "USA"},
            {"code": "LHR", "name": "London Heathrow Airport", "city": "London", "country": "UK"},
        ]

        for data in airports_data:
            Airport.objects.get_or_create(code=data["code"], defaults=data)

        # 2. Seed Flights (Prices in INR ₹)
        now = timezone.now()
        flights_data = [
            {
                "flight_number": "LH753",
                "airline": "Lufthansa",
                "origin": "Hyderabad",
                "destination": "Frankfurt",
                "departure_time": now + timedelta(days=1, hours=2),
                "arrival_time": now + timedelta(days=1, hours=11),
                "duration_minutes": 540,
                "price": 54500.00,
                "available_seats": 140,
                "status": "ON_TIME",
                "stops": 0,
                "flight_class": "Economy"
            },
            {
                "flight_number": "LH759",
                "airline": "Lufthansa",
                "origin": "Chennai",
                "destination": "Frankfurt",
                "departure_time": now + timedelta(days=1, hours=5),
                "arrival_time": now + timedelta(days=1, hours=14),
                "duration_minutes": 540,
                "price": 52000.00,
                "available_seats": 120,
                "status": "DELAYED",
                "delay_reason": "Air Traffic Control congestion over European airspace",
                "stops": 0,
                "flight_class": "Economy"
            },
            {
                "flight_number": "LH755",
                "airline": "Lufthansa",
                "origin": "Bengaluru",
                "destination": "Frankfurt",
                "departure_time": now + timedelta(days=2, hours=3),
                "arrival_time": now + timedelta(days=2, hours=12),
                "duration_minutes": 540,
                "price": 68000.00,
                "available_seats": 85,
                "status": "ON_TIME",
                "stops": 0,
                "flight_class": "Business"
            },
            {
                "flight_number": "LH400",
                "airline": "Lufthansa",
                "origin": "Frankfurt",
                "destination": "New York",
                "departure_time": now + timedelta(days=2, hours=6),
                "arrival_time": now + timedelta(days=2, hours=14),
                "duration_minutes": 480,
                "price": 75000.00,
                "available_seats": 110,
                "status": "ON_TIME",
                "stops": 0,
                "flight_class": "Economy"
            },
            {
                "flight_number": "LH990",
                "airline": "Lufthansa",
                "origin": "Frankfurt",
                "destination": "Amsterdam",
                "departure_time": now + timedelta(days=1, hours=8),
                "arrival_time": now + timedelta(days=1, hours=9, minutes=15),
                "duration_minutes": 75,
                "price": 15000.00,
                "available_seats": 60,
                "status": "ON_TIME",
                "stops": 0,
                "flight_class": "Economy"
            }
        ]

        for fdata in flights_data:
            Flight.objects.update_or_create(flight_number=fdata["flight_number"], defaults=fdata)

        # 3. Seed Sample Booking & Passenger
        first_flight = Flight.objects.first()
        if first_flight:
            booking, created = Booking.objects.get_or_create(
                user_email="passenger@example.com",
                flight=first_flight,
                defaults={
                    "passenger_count": 1,
                    "total_price": first_flight.price,
                    "status": "CONFIRMED"
                }
            )
            if not created:
                booking.total_price = first_flight.price
                booking.save()

            Passenger.objects.get_or_create(
                booking=booking,
                defaults={
                    "first_name": "John",
                    "last_name": "Doe",
                    "email": "passenger@example.com",
                    "phone": "+919876543210",
                    "passport_number": "A12345678",
                    "seat_number": "14A"
                }
            )

        self.stdout.write(self.style.SUCCESS("Successfully seeded airports, flights (in INR Rs.), bookings, and passengers!"))
