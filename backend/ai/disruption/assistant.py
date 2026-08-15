from flights.models import Flight

class DisruptionAssistant:
    @staticmethod
    def evaluate_alert(flight_number):
        flight = Flight.objects.filter(flight_number__icontains=flight_number).first()
        if not flight:
            return {
                "flight_number": flight_number,
                "status": "UNKNOWN",
                "alert": "Flight record not found. Please verify the flight number."
            }

        status = flight.status
        if status == 'ON_TIME':
            message = f"Flight {flight.flight_number} from {flight.origin} to {flight.destination} is operating on schedule."
            action_items = ["Proceed to security 90 minutes prior to departure."]
            alert_level = "info"
        elif status == 'DELAYED':
            reason = flight.delay_reason or "air traffic control slot management & weather conditions"
            message = f"Flight {flight.flight_number} is delayed. Reason: {reason}."
            action_items = [
                "Your connection time at layover hub may be tight.",
                "Refresh mobile boarding pass for updated gate & boarding time.",
                "Visit Lufthansa Service Desk for complimentary meal voucher if delay exceeds 2 hours."
            ]
            alert_level = "warning"
        elif status == 'CANCELLED':
            message = f"Flight {flight.flight_number} has been cancelled."
            action_items = [
                "You are eligible for automatic free rebooking or 100% full refund.",
                "Contact ground staff or check your email for rebooking options."
            ]
            alert_level = "danger"
        else:  # BOARDING
            message = f"Flight {flight.flight_number} is currently boarding at assigned gate."
            action_items = ["Proceed immediately to the departure gate."]
            alert_level = "primary"

        return {
            "flight_number": flight.flight_number,
            "origin": flight.origin,
            "destination": flight.destination,
            "status": status,
            "alert": message,
            "action_items": action_items,
            "alert_level": alert_level
        }
