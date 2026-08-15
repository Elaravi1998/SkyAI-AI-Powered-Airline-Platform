from rest_framework import viewsets, status
from rest_framework.decorators import action
from rest_framework.response import Response
from .models import Airport, Flight, Booking, Passenger
from .serializers import AirportSerializer, FlightSerializer, BookingSerializer, PassengerSerializer

class AirportViewSet(viewsets.ModelViewSet):
    queryset = Airport.objects.all()
    serializer_class = AirportSerializer

class FlightViewSet(viewsets.ModelViewSet):
    queryset = Flight.objects.all()
    serializer_class = FlightSerializer

    def get_queryset(self):
        queryset = Flight.objects.all()
        origin = self.request.query_params.get('origin', None)
        destination = self.request.query_params.get('destination', None)
        flight_class = self.request.query_params.get('flight_class', None)

        if origin:
            queryset = queryset.filter(origin__icontains=origin)
        if destination:
            queryset = queryset.filter(destination__icontains=destination)
        if flight_class:
            queryset = queryset.filter(flight_class__icontains=flight_class)

        return queryset

    @action(detail=False, methods=['get'])
    def status_check(self, request):
        flight_number = request.query_params.get('flight_number', '')
        if not flight_number:
            return Response({"error": "flight_number query parameter required"}, status=status.HTTP_400_BAD_REQUEST)
        
        flights = Flight.objects.filter(flight_number__icontains=flight_number)
        if not flights.exists():
            return Response({"error": "Flight not found"}, status=status.HTTP_404_NOT_FOUND)
        
        serializer = self.get_serializer(flights.first())
        return Response(serializer.data)

class BookingViewSet(viewsets.ModelViewSet):
    queryset = Booking.objects.all()
    serializer_class = BookingSerializer

    def get_queryset(self):
        queryset = Booking.objects.all()
        user_email = self.request.query_params.get('email', None)
        ref = self.request.query_params.get('ref', None)

        if user_email:
            queryset = queryset.filter(user_email__iexact=user_email)
        if ref:
            queryset = queryset.filter(booking_reference__iexact=ref)
        return queryset

    @action(detail=False, methods=['get'])
    def lookup(self, request):
        ref = request.query_params.get('ref', '')
        email = request.query_params.get('email', '')
        
        query = Booking.objects.all()
        if ref:
            query = query.filter(booking_reference__iexact=ref)
        if email:
            query = query.filter(user_email__iexact=email)

        booking = query.first()
        if not booking:
            return Response({"error": "Booking not found"}, status=status.HTTP_404_NOT_FOUND)
        
        return Response(self.get_serializer(booking).data)

class PassengerViewSet(viewsets.ModelViewSet):
    queryset = Passenger.objects.all()
    serializer_class = PassengerSerializer
