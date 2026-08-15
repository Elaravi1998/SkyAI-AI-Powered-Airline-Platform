import uuid
from django.db import models

class Airport(models.Model):
    code = models.CharField(max_length=10, unique=True)
    name = models.CharField(max_length=150)
    city = models.CharField(max_length=100)
    country = models.CharField(max_length=100)

    def __str__(self):
        return f"{self.city} ({self.code}) - {self.name}"

class Flight(models.Model):
    STATUS_CHOICES = [
        ('ON_TIME', 'On Time'),
        ('DELAYED', 'Delayed'),
        ('BOARDING', 'Boarding'),
        ('CANCELLED', 'Cancelled'),
    ]

    flight_number = models.CharField(max_length=20, unique=True)
    airline = models.CharField(max_length=100, default='Lufthansa')
    origin = models.CharField(max_length=100)
    destination = models.CharField(max_length=100)
    departure_time = models.DateTimeField()
    arrival_time = models.DateTimeField()
    duration_minutes = models.IntegerField(default=120)
    price = models.DecimalField(max_digits=10, decimal_places=2)
    available_seats = models.IntegerField(default=150)
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default='ON_TIME')
    delay_reason = models.TextField(blank=True, null=True)
    stops = models.IntegerField(default=0)
    flight_class = models.CharField(max_length=50, default='Economy')

    def __str__(self):
        return f"{self.flight_number}: {self.origin} -> {self.destination} ({self.status})"

class Booking(models.Model):
    STATUS_CHOICES = [
        ('CONFIRMED', 'Confirmed'),
        ('PENDING', 'Pending'),
        ('CANCELLED', 'Cancelled'),
    ]

    booking_reference = models.CharField(max_length=20, unique=True, editable=False)
    user_email = models.EmailField()
    flight = models.ForeignKey(Flight, on_delete=models.CASCADE, related_name='bookings')
    passenger_count = models.IntegerField(default=1)
    total_price = models.DecimalField(max_digits=10, decimal_places=2)
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default='CONFIRMED')
    created_at = models.DateTimeField(auto_now_add=True)

    def save(self, *args, **kwargs):
        if not self.booking_reference:
            self.booking_reference = f"LH-{uuid.uuid4().hex[:6].upper()}"
        super().save(*args, **kwargs)

    def __str__(self):
        return f"Booking {self.booking_reference} for {self.user_email}"

class Passenger(models.Model):
    booking = models.ForeignKey(Booking, on_delete=models.CASCADE, related_name='passengers')
    first_name = models.CharField(max_length=100)
    last_name = models.CharField(max_length=100)
    email = models.EmailField()
    phone = models.CharField(max_length=30, blank=True, null=True)
    passport_number = models.CharField(max_length=50, blank=True, null=True)
    seat_number = models.CharField(max_length=10, blank=True, null=True)

    def __str__(self):
        return f"{self.first_name} {self.last_name} ({self.seat_number or 'No seat'})"
