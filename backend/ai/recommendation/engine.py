from flights.models import Flight

class RecommendationEngine:
    @staticmethod
    def recommend(origin=None, destination=None, preference='best_overall'):
        queryset = Flight.objects.all()
        if origin:
            queryset = queryset.filter(origin__icontains=origin)
        if destination:
            queryset = queryset.filter(destination__icontains=destination)

        flights = list(queryset)
        if not flights:
            # Fallback mock flight candidate if DB has not been seeded yet
            return {
                "recommended_flight": None,
                "score": 0,
                "reasons": ["No flights found matching criteria."],
                "preference": preference
            }

        min_price = min(f.price for f in flights)
        min_duration = min(f.duration_minutes for f in flights)

        scored_flights = []
        for flight in flights:
            price_score = (min_price / flight.price) * 40 if flight.price > 0 else 40
            duration_score = (min_duration / flight.duration_minutes) * 40 if flight.duration_minutes > 0 else 40
            stop_score = 20 if flight.stops == 0 else (10 if flight.stops == 1 else 0)

            if preference == 'cheapest':
                total_score = (min_price / flight.price) * 80 + stop_score
            elif preference == 'fastest':
                total_score = (min_duration / flight.duration_minutes) * 80 + stop_score
            elif preference == 'fewest_stops':
                total_score = stop_score * 4 + (min_price / flight.price) * 20
            else:  # best_overall
                total_score = price_score + duration_score + stop_score

            score_int = min(99, max(60, int(total_score)))
            scored_flights.append((score_int, flight))

        scored_flights.sort(key=lambda x: x[0], reverse=True)
        top_score, top_flight = scored_flights[0]

        reasons = []
        if top_flight.price <= min_price * 1.05:
            reasons.append("Competitive & lowest available fare on this route")
        if top_flight.duration_minutes <= min_duration * 1.1:
            reasons.append("Shorter travel time & optimal flight path")
        if top_flight.stops == 0:
            reasons.append("Non-stop direct flight")
        elif top_flight.stops == 1:
            reasons.append("Single comfortable hub connection")
        reasons.append(f"Convenient scheduled departure time ({top_flight.departure_time.strftime('%H:%M') if hasattr(top_flight.departure_time, 'strftime') else 'Optimal Slot'})")

        return {
            "recommended_flight": {
                "id": top_flight.id,
                "flight_number": top_flight.flight_number,
                "airline": top_flight.airline,
                "origin": top_flight.origin,
                "destination": top_flight.destination,
                "price": str(top_flight.price),
                "duration_minutes": top_flight.duration_minutes,
                "stops": top_flight.stops,
                "departure_time": str(top_flight.departure_time),
                "status": top_flight.status
            },
            "score": top_score,
            "reasons": reasons,
            "preference": preference
        }
