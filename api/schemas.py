from typing import Literal, Optional

from pydantic import BaseModel, Field


class TripRequest(BaseModel):

    user_request: str = Field(
        ...,
        min_length=3,
        description="User's tourism trip request"
    )


class TripData(BaseModel):

    city: str

    days: int

    weather: dict

    hotels: list

    restaurants: list

    places: list

    schedule: dict

    transportation: dict

    budget: dict


class TripResponse(BaseModel):

    success: bool

    data: TripData


# ==========================================
# Chat assistant
# ==========================================

class ChatMessage(BaseModel):

    role: Literal["user", "assistant"]

    content: str = Field(..., min_length=1, max_length=4000)


class ChatRequest(BaseModel):

    messages: list[ChatMessage] = Field(..., min_length=1, max_length=40)

    # لغة الواجهة: تُستخدم فقط إذا لم تتضح لغة رسالة المستخدم
    ui_language: Literal["ar", "en"] = "ar"

    # ملخص نصي للرحلة الحالية من الواجهة (اختياري)
    trip_context: Optional[str] = Field(None, max_length=4000)


class ChatSource(BaseModel):

    title: str

    url: str


class ChatResponse(BaseModel):

    reply: str

    sources: list[ChatSource]