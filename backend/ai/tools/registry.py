from flights.models import Flight, Booking, Airport
from ai.rag.service import RAGService

class ToolRegistry:
    @staticmethod
    def get_available_tools():
        return [
            {
                "name": "search_flights",
                "description": "Search available airline flights by origin and destination.",
                "parameters": ["origin", "destination"]
            },
            {
                "name": "get_flight_status",
                "description": "Check real-time status of a flight by flight number.",
                "parameters": ["flight_number"]
            },
            {
                "name": "lookup_booking",
                "description": "Retrieve booking information using booking reference or email.",
                "parameters": ["ref", "email"]
            },
            {
                "name": "search_policy_rag",
                "description": "Search official airline policy knowledge base for baggage, cancellation, refunds, etc.",
                "parameters": ["query"]
            },
            {
                "name": "get_airport_info",
                "description": "Get details about an airport by airport code or city.",
                "parameters": ["code"]
            }
        ]

    @staticmethod
    def execute_tool(tool_name, params):
        if tool_name == "search_flights":
            origin = params.get("origin", "")
            dest = params.get("destination", "")
            qs = Flight.objects.filter(origin__icontains=origin, destination__icontains=dest)
            return [
                {
                    "flight_number": f.flight_number,
                    "origin": f.origin,
                    "destination": f.destination,
                    "price": str(f.price),
                    "status": f.status
                }
                for f in qs[:5]
            ]
        elif tool_name == "get_flight_status":
            num = params.get("flight_number", "")
            f = Flight.objects.filter(flight_number__icontains=num).first()
            if f:
                return {"flight_number": f.flight_number, "status": f.status, "origin": f.origin, "destination": f.destination}
            return {"error": "Flight not found"}
        elif tool_name == "lookup_booking":
            ref = params.get("ref", "")
            b = Booking.objects.filter(booking_reference__iexact=ref).first()
            if b:
                return {"reference": b.booking_reference, "user_email": b.user_email, "status": b.status, "flight": b.flight.flight_number}
            return {"error": "Booking not found"}
        elif tool_name == "search_policy_rag":
            rag = RAGService()
            return rag.generate_response(params.get("query", ""))
        elif tool_name == "get_airport_info":
            code = params.get("code", "")
            a = Airport.objects.filter(code__iexact=code).first()
            if a:
                return {"code": a.code, "name": a.name, "city": a.city, "country": a.country}
            return {"error": "Airport code not found"}
        else:
            return {"error": f"Tool '{tool_name}' not registered or restricted for safety."}
