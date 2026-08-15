from django.contrib import admin
from .models import Airport, Flight, Booking, Passenger

@admin.register(Airport)
class AirportAdmin(admin.ModelAdmin):
    list_display = ('code', 'name', 'city', 'country')
    search_fields = ('code', 'city', 'name')

@admin.register(Flight)
class FlightAdmin(admin.ModelAdmin):
    list_display = ('flight_number', 'airline', 'origin', 'destination', 'departure_time', 'price', 'status')
    list_filter = ('status', 'flight_class', 'airline')
    search_fields = ('flight_number', 'origin', 'destination')

@admin.register(Booking)
class BookingAdmin(admin.ModelAdmin):
    list_display = ('booking_reference', 'user_email', 'flight', 'total_price', 'status', 'created_at')
    list_filter = ('status',)
    search_fields = ('booking_reference', 'user_email')

@admin.register(Passenger)
class PassengerAdmin(admin.ModelAdmin):
    list_display = ('first_name', 'last_name', 'email', 'booking', 'seat_number')
    search_fields = ('first_name', 'last_name', 'email', 'passport_number')
