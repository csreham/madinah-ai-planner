import os, time
from dotenv import load_dotenv
from openai import OpenAI
import openai

load_dotenv()
print("openai version:", openai.__version__)
print("key loaded:", bool(os.getenv("OPENAI_API_KEY")))

client = OpenAI(timeout=60, max_retries=0)

t = time.time()
r = client.responses.create(model="gpt-4.1-mini", input="قل مرحبا")
print("1) بدون بحث:", round(time.time() - t, 1), "ثانية ->", r.output_text)

t = time.time()
r = client.responses.create(
    model="gpt-4.1-mini",
    input="أين يقع مسجد قباء؟",
    tools=[{"type": "web_search"}],
)
print("2) مع البحث:", round(time.time() - t, 1), "ثانية ->", r.output_text[:200])