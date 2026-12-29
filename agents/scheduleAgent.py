class ScheduleAgent:

    def run(
        self,
        city,
        days,
        weather,
        hotels,
        restaurants,
        places
    ):

        print("\n===== Schedule Agent Input Debug =====")
        print(f"Hotels received: {len(hotels) if isinstance(hotels, list) else 'NOT LIST'}")
        print(f"Restaurants received: {len(restaurants) if isinstance(restaurants, list) else 'NOT LIST'}")
        print(f"Places received: {len(places) if isinstance(places, list) else 'NOT LIST'}")

        # ------------------------------------------
        # تنظيف البيانات
        # ------------------------------------------

        if not isinstance(hotels, list):
            hotels = []

        if not isinstance(places, list):
            places = []

        if not isinstance(restaurants, list):
            restaurants = []

        try:
            days = int(days)
        except (ValueError, TypeError):
            days = 1

        if days < 1:
            days = 1

        # ------------------------------------------
        # اختيار الفندق الأفضل
        # ------------------------------------------

        hotels_sorted = sorted(
            hotels,
            key=lambda x: (
                x.get("rating") or 0,
                x.get("reviews") or 0
            ),
            reverse=True
        )

        selected_hotel = hotels_sorted[0] if hotels_sorted else None

        # ------------------------------------------
        # ترتيب الأماكن
        # ------------------------------------------

        places_sorted = sorted(
            places,
            key=lambda x: (
                x.get("rating") or 0,
                x.get("reviews") or 0
            ),
            reverse=True
        )

        # ------------------------------------------
        # ترتيب المطاعم
        # ------------------------------------------

        restaurants_sorted = sorted(
            restaurants,
            key=lambda x: (
                x.get("rating") or 0,
                x.get("reviews") or 0
            ),
            reverse=True
        )

        # ------------------------------------------
        # Debug للمطاعم
        # ------------------------------------------

        print("\n===== Restaurants Sent To Schedule =====")

        for i, restaurant in enumerate(restaurants_sorted[:10], start=1):

            print(
                f"{i}. "
                f"{restaurant.get('name')} | "
                f"Rating: {restaurant.get('rating')} | "
                f"Price: {restaurant.get('price')}"
            )

        # ------------------------------------------
        # إنشاء الجدول
        # ------------------------------------------

        schedule = {}

        place_index = 0
        restaurant_index = 0

        # ------------------------------------------
        # توزيع الأيام
        # ------------------------------------------

        for day in range(1, days + 1):

            day_schedule = []

            # ======================================
            # 09:00 AM
            # مكان / فعالية
            # ======================================

            if place_index < len(places_sorted):

                place = places_sorted[place_index]
                place_index += 1

                day_schedule.append({
                    "time": "09:00 AM",
                    "name": place.get("name"),
                    "type": place.get("type"),
                    "category": "attraction",
                    "rating": place.get("rating"),
                    "reviews": place.get("reviews"),
                    "price": place.get("price"),
                    "address": place.get("address"),
                    "latitude": place.get("latitude"),
                    "longitude": place.get("longitude"),
                    "image": place.get("image")
                })

            # ======================================
            # 01:00 PM
            # مطعم
            # ======================================

            if restaurant_index < len(restaurants_sorted):

                restaurant = restaurants_sorted[restaurant_index]
                restaurant_index += 1

                day_schedule.append({
                    "time": "01:00 PM",
                    "name": restaurant.get("name"),
                    "type": restaurant.get("type"),
                    "category": "restaurant",
                    "rating": restaurant.get("rating"),
                    "reviews": restaurant.get("reviews"),
                    "price": restaurant.get("price"),
                    "address": restaurant.get("address"),
                    "latitude": restaurant.get("latitude"),
                    "longitude": restaurant.get("longitude"),
                    "image": restaurant.get("image")
                })

            # ======================================
            # 04:00 PM
            # مكان / فعالية
            # ======================================

            if place_index < len(places_sorted):

                place = places_sorted[place_index]
                place_index += 1

                day_schedule.append({
                    "time": "04:00 PM",
                    "name": place.get("name"),
                    "type": place.get("type"),
                    "category": "attraction",
                    "rating": place.get("rating"),
                    "reviews": place.get("reviews"),
                    "price": place.get("price"),
                    "address": place.get("address"),
                    "latitude": place.get("latitude"),
                    "longitude": place.get("longitude"),
                    "image": place.get("image")
                })

            # ======================================
            # 08:00 PM
            # مطعم
            # ======================================

            if restaurant_index < len(restaurants_sorted):

                restaurant = restaurants_sorted[restaurant_index]
                restaurant_index += 1

                day_schedule.append({
                    "time": "08:00 PM",
                    "name": restaurant.get("name"),
                    "type": restaurant.get("type"),
                    "category": "restaurant",
                    "rating": restaurant.get("rating"),
                    "reviews": restaurant.get("reviews"),
                    "price": restaurant.get("price"),
                    "address": restaurant.get("address"),
                    "latitude": restaurant.get("latitude"),
                    "longitude": restaurant.get("longitude"),
                    "image": restaurant.get("image")
                })

            # ======================================
            # حفظ اليوم
            # ======================================

            schedule[f"Day {day}"] = day_schedule

        # ------------------------------------------
        # Debug للجدول النهائي
        # ------------------------------------------

        print("\n===== Final Schedule =====")

        for day, activities in schedule.items():

            print(f"\n{day}:")

            for activity in activities:

                print(
                    f" - {activity.get('time')} | "
                    f"{activity.get('name')} | "
                    f"{activity.get('category')} | "
                    f"Price: {activity.get('price')}"
                )

        print("\n========================================")

        # ------------------------------------------
        # النتيجة النهائية
        # ------------------------------------------

        return {
            "city": city,
            "days": days,
            "hotel": selected_hotel,
            "schedule": schedule
        }