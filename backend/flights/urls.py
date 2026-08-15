from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import AirportViewSet, FlightViewSet, BookingViewSet, PassengerViewSet

router = DefaultRouter()
router.register(r'airports', AirportViewSet, basename='airport')
router.register(r'flights', FlightViewSet, basename='flight')
router.register(r'bookings', BookingViewSet, basename='booking')
router.register(r'passengers', PassengerViewSet, basename='passenger')

urlpatterns = [
    path('', include(router.urls)),
]
