import re


class BudgetAgent:

    def run(self, budget_data):

        print("Budget Agent is working...")

        # ------------------------------------------
        # التحقق من البيانات
        # ------------------------------------------

        if not isinstance(budget_data, dict):
            budget_data = {}

        # ------------------------------------------
        # الميزانية القصوى
        # ------------------------------------------

        total_budget = budget_data.get("budget", 0)

        try:
            total_budget = float(total_budget)
        except (ValueError, TypeError):
            total_budget = 0

        # ------------------------------------------
        # البيانات
        # ------------------------------------------

        schedule = budget_data.get("schedule", {})

        if not isinstance(schedule, dict):
            schedule = {}

        hotel = budget_data.get("hotel")

        transportation = budget_data.get(
            "transportation",
            {}
        )

        # ==========================================
        # 1. حساب الفندق
        # ==========================================

        hotel_price_per_night = 0

        if isinstance(hotel, dict):

            hotel_price_per_night = self.extract_number(
                hotel.get("price")
            )

            if hotel_price_per_night is None:

                hotel_price_per_night = self.extract_number(
                    hotel.get("price_per_night")
                )

            if hotel_price_per_night is None:

                hotel_price_per_night = self.extract_number(
                    hotel.get("nightly_price")
                )

            if hotel_price_per_night is None:
                hotel_price_per_night = 0

        # ------------------------------------------
        # عدد الأيام والليالي
        # ------------------------------------------

        days = self.get_days(schedule)

        nights = max(days - 1, 0)

        hotel_cost = (
            hotel_price_per_night * nights
        )

        # ==========================================
        # 2. حساب الطعام والأنشطة
        # ==========================================

        food_cost = 0
        activities_cost = 0

        restaurant_count = 0
        activity_count = 0

        restaurants_with_price = 0
        restaurants_without_price = 0

        activities_with_price = 0
        activities_without_price = 0

        # ------------------------------------------
        # تقديرات عند عدم توفر السعر
        # ------------------------------------------

        DEFAULT_RESTAURANT_COST = 40
        DEFAULT_ACTIVITY_COST = 0

        # ------------------------------------------
        # قراءة الجدول
        # ------------------------------------------

        for day, activities in schedule.items():

            if not isinstance(activities, list):
                continue

            for activity in activities:

                if not isinstance(activity, dict):
                    continue

                category = str(
                    activity.get("category", "")
                ).lower()

                # ==================================
                # المطاعم
                # ==================================

                if category == "restaurant":

                    # نحسب المطعم حتى لو السعر غير موجود
                    restaurant_count += 1

                    price = self.extract_price_range(
                        activity.get("price")
                    )

                    if price:

                        minimum = price[0]
                        maximum = price[1]

                        average_price = (
                            minimum + maximum
                        ) / 2

                        food_cost += average_price

                        restaurants_with_price += 1

                    else:

                        # لا يوجد سعر من API
                        # نستخدم تقديرًا واضحًا
                        food_cost += DEFAULT_RESTAURANT_COST

                        restaurants_without_price += 1

                # ==================================
                # الأنشطة / الأماكن
                # ==================================

                elif category == "attraction":

                    # نحسب المكان حتى لو السعر غير موجود
                    activity_count += 1

                    price = self.extract_price_range(
                        activity.get("price")
                    )

                    if price:

                        minimum = price[0]
                        maximum = price[1]

                        average_price = (
                            minimum + maximum
                        ) / 2

                        activities_cost += average_price

                        activities_with_price += 1

                    else:

                        # الأماكن السياحية المجانية
                        # لا نضيف تكلفة
                        activities_cost += DEFAULT_ACTIVITY_COST

                        activities_without_price += 1

        # ==========================================
        # 3. حساب المواصلات
        # ==========================================

        transportation_cost = 0

        if isinstance(transportation, dict):

            for day, data in transportation.items():

                if not isinstance(data, dict):
                    continue

                cost = data.get(
                    "total_estimated_cost"
                )

                if cost is None:
                    continue

                try:

                    transportation_cost += float(cost)

                except (ValueError, TypeError):

                    continue

        # ==========================================
        # 4. التكلفة الإجمالية
        # ==========================================

        total_cost = (
            hotel_cost
            + food_cost
            + activities_cost
            + transportation_cost
        )

        # ==========================================
        # 5. المبلغ المتبقي
        # ==========================================

        remaining = (
            total_budget - total_cost
        )

        # ==========================================
        # 6. حالة الميزانية
        # ==========================================

        if remaining >= 0:
            budget_status = "within_budget"
        else:
            budget_status = "over_budget"

        # ==========================================
        # النتيجة
        # ==========================================

        result = {

            "budget": round(
                total_budget,
                2
            ),

            "days": days,

            "nights": nights,

            "hotel": {

                "name": (
                    hotel.get("name")
                    if isinstance(hotel, dict)
                    else None
                ),

                "price_per_night": round(
                    hotel_price_per_night,
                    2
                ),

                "nights": nights,

                "cost": round(
                    hotel_cost,
                    2
                )
            },

            "food": {

                "restaurants": restaurant_count,

                "restaurants_with_price":
                    restaurants_with_price,

                "restaurants_without_price":
                    restaurants_without_price,

                "estimated_cost_per_restaurant":
                    DEFAULT_RESTAURANT_COST,

                "cost": round(
                    food_cost,
                    2
                )
            },

            "activities": {

                "count": activity_count,

                "with_price":
                    activities_with_price,

                "without_price":
                    activities_without_price,

                "cost": round(
                    activities_cost,
                    2
                )
            },

            "transportation": {

                "cost": round(
                    transportation_cost,
                    2
                )
            },

            "total_cost": round(
                total_cost,
                2
            ),

            "remaining": round(
                remaining,
                2
            ),

            "budget_status":
                budget_status
        }

        # ==========================================
        # طباعة النتيجة
        # ==========================================

        print("==========================================")
        print("Trip Budget")
        print("==========================================")

        print(
            f"Total Budget: "
            f"{result['budget']} SAR"
        )

        print(
            f"Days: "
            f"{result['days']}"
        )

        print(
            f"Nights: "
            f"{result['nights']}"
        )

        print("------------------------------------------")

        print(
            f"Hotel: "
            f"{result['hotel']['cost']} SAR"
        )

        print(
            f"Food: "
            f"{result['food']['cost']} SAR"
        )

        print(
            f"Restaurants: "
            f"{result['food']['restaurants']}"
        )

        print(
            f"Activities: "
            f"{result['activities']['cost']} SAR"
        )

        print(
            f"Activities count: "
            f"{result['activities']['count']}"
        )

        print(
            f"Transportation: "
            f"{result['transportation']['cost']} SAR"
        )

        print("------------------------------------------")

        print(
            f"Total Trip Cost: "
            f"{result['total_cost']} SAR"
        )

        print(
            f"Remaining: "
            f"{result['remaining']} SAR"
        )

        print(
            f"Status: "
            f"{result['budget_status']}"
        )

        print("==========================================")

        return result

    # ==========================================
    # استخراج رقم من السعر
    # ==========================================

    def extract_number(self, value):

        if value is None:
            return None

        if isinstance(value, (int, float)):
            return float(value)

        value = str(value)

        value = value.replace(",", "")

        numbers = re.findall(
            r"\d+(?:\.\d+)?",
            value
        )

        if not numbers:
            return None

        return float(numbers[0])

    # ==========================================
    # استخراج نطاق السعر
    # ==========================================

    def extract_price_range(self, value):

        if value is None:
            return None

        if isinstance(value, (int, float)):

            value = float(value)

            return (
                value,
                value
            )

        value = str(value)

        value = value.replace(",", "")

        numbers = re.findall(
            r"\d+(?:\.\d+)?",
            value
        )

        if not numbers:
            return None

        if len(numbers) == 1:

            value = float(numbers[0])

            return (
                value,
                value
            )

        return (
            float(numbers[0]),
            float(numbers[1])
        )

    # ==========================================
    # معرفة عدد الأيام
    # ==========================================

    def get_days(self, schedule):

        if not isinstance(schedule, dict):
            return 0

        days = [
            key
            for key in schedule.keys()
            if str(key)
            .lower()
            .startswith("day")
        ]

        return len(days)