from datetime import date, timedelta

from agents.request_parser import RequestParserAgent
from agents.geocoding import GeocodingAgent
from agents.weather import WeatherAgent
from agents.PlacesAgent import PlacesAgent
from agents.RestaurantsAgent import RestaurantAgent
from agents.HotelAgent import HotelAgent
from agents.scheduleAgent import ScheduleAgent
from agents.TransportationAgent import TransportationAgent
from agents.BudgetAgent import BudgetAgent


class PlannerAgent:

    def run(self, user_request):

        print("===== Planner Agent =====")
        print(f"User Request: {user_request}")

        # ==========================================
        # 1. Parse user request
        # ==========================================

        try:

            parsed_request = RequestParserAgent().run(
                user_request
            )

        except Exception as e:

            print(f"Request Parser Error: {e}")

            return None

        city = parsed_request.get("city")
        days = parsed_request.get("days")
        budget = parsed_request.get("budget", 0)

        if not city or not days:

            print("City or days not found.")

            return None

        print(f"City: {city}")
        print(f"Days: {days}")
        print(f"Budget: {budget}")

        # ==========================================
        # 2. Geocoding
        # ==========================================

        coordinates = GeocodingAgent().run(
            city
        )

        if not coordinates:

            print("City not found.")

            return None

        latitude = coordinates["latitude"]
        longitude = coordinates["longitude"]

        # ==========================================
        # 3. Weather
        # ==========================================

        weather = WeatherAgent().run(
            latitude,
            longitude
        )

        # ==========================================
        # 4. Places
        # ==========================================

        print("Places Agent is working...")

        places = PlacesAgent().run(
            city=city,
            max_places=200
        )

        print(
            f"Total places collected: "
            f"{len(places) if isinstance(places, list) else 0}"
        )

        # ==========================================
        # 5. Restaurants
        # ==========================================

        print("Restaurant Agent is working...")

        restaurants = RestaurantAgent().run(
            city=city,
            max_restaurants=200
        )

        # ==========================================
        # Restaurant Debug
        # ==========================================

        print("===== Restaurant Debug =====")

        print(
            f"Restaurants type: "
            f"{type(restaurants)}"
        )

        print(
            f"Restaurants count: "
            f"{len(restaurants) if isinstance(restaurants, list) else 'NOT LIST'}"
        )

        if isinstance(restaurants, list):

            for restaurant in restaurants[:5]:

                print(
                    f"Restaurant: {restaurant.get('name')} | "
                    f"Rating: {restaurant.get('rating')} | "
                    f"Price: {restaurant.get('price')} | "
                    f"Type: {restaurant.get('type')}"
                )

        # ==========================================
        # 6. Hotels
        # ==========================================

        print("Hotel Agent is working...")

        today = date.today()

        check_in = today + timedelta(days=1)

        check_out = check_in + timedelta(
            days=max(int(days) - 1, 0)
        )

        print(f"Hotel check-in: {check_in}")
        print(f"Hotel check-out: {check_out}")

        hotels = HotelAgent().run(
            city=city,
            check_in=check_in.strftime("%Y-%m-%d"),
            check_out=check_out.strftime("%Y-%m-%d")
        )

        print(
            f"Total hotels collected: "
            f"{len(hotels) if isinstance(hotels, list) else 0}"
        )

        # ==========================================
        # 7. Schedule
        # ==========================================

        print("Schedule Agent is working...")

        schedule_result = ScheduleAgent().run(
            city=city,
            days=days,
            weather=weather,
            hotels=hotels,
            restaurants=restaurants,
            places=places
        )

        schedule = schedule_result.get(
            "schedule",
            {}
        )

        # ==========================================
        # Schedule Debug
        # ==========================================

        print("===== Schedule Debug =====")

        for day, activities in schedule.items():

            print(
                f"{day}: "
                f"{len(activities)} activities"
            )

            for activity in activities:

                print(
                    f" - {activity.get('time')} | "
                    f"{activity.get('name')} | "
                    f"{activity.get('category')}"
                )

        # ==========================================
        # 8. Transportation
        # ==========================================

        print("Transportation Agent is working...")

        transportation = TransportationAgent().run(
            schedule
        )

               # ==========================================
        # 8. Select Hotel
        # ==========================================

        selected_hotel = schedule_result.get(
            "hotel"
        )

        if not selected_hotel and hotels:

            selected_hotel = hotels[0]

        print("Selected hotel:")

        if selected_hotel:

            print(
                f" - {selected_hotel.get('name')} | "
                f"Price: {selected_hotel.get('price')} | "
                f"Rating: {selected_hotel.get('rating')}"
            )

        else:

            print("No hotel selected.")

        # ==========================================
        # 9. Transportation
        # ==========================================

        print("Transportation Agent is working...")

        transportation = TransportationAgent().run(
        schedule=schedule
         )

        # ==========================================
        # 10. Budget
        # ==========================================

        print("Budget Agent is working...")

        budget_data = {

            "budget": budget,

            "hotel": selected_hotel,

            "schedule": schedule,

            "transportation": transportation

        }

        budget_result = BudgetAgent().run(
            budget_data
        )

        # ==========================================
        # 11. Final Result
        # ==========================================

        return {

            "city": city,

            "days": days,

            "weather": weather,

            "hotels": hotels,

            "restaurants": restaurants,

            "places": places,

            "schedule": schedule_result,

            "transportation": transportation,

            "budget": budget_result

        }