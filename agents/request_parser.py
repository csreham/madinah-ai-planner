import json
from openai import OpenAI
import os
from dotenv import load_dotenv

load_dotenv()

OPENAI_API_KEY = os.getenv("OPENAI_API_KEY")

client = OpenAI(api_key=OPENAI_API_KEY)


class RequestParserAgent:

    def run(self, user_request):

        prompt = f"""
Extract the travel information from the user's request.

Return ONLY valid JSON.

The JSON must contain these fields:

- city: the destination city
- days: number of travel days
- budget: maximum total trip budget in SAR

Example:
{{
    "city": "Madinah",
    "days": 3,
    "budget": 2500
}}

Important:
- Extract the budget if the user provides it.
- The budget is the maximum amount the user is willing to spend for the whole trip.
- Return budget as a number, without "SAR" or any currency symbol.
- If the user does not provide a budget, return 0.
- Return days as a number.
- Return ONLY valid JSON.

User Request:
{user_request}
"""

        response = client.chat.completions.create(
            model="gpt-4.1-mini",
            response_format={"type": "json_object"},
            messages=[
                {
                    "role": "user",
                    "content": prompt
                }
            ]
        )

        result = response.choices[0].message.content

        print("===== LLM Response =====")
        print(repr(result))
        print("========================")

        parsed_result = json.loads(result)

        print("===== Parsed Request =====")
        print(f"City: {parsed_result.get('city')}")
        print(f"Days: {parsed_result.get('days')}")
        print(f"Budget: {parsed_result.get('budget')}")
        print("==========================")

        return parsed_result