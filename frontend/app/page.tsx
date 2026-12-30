"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import type { PointerEvent as ReactPointerEvent, ReactNode } from "react";
import { Noto_Kufi_Arabic, IBM_Plex_Sans_Arabic } from "next/font/google";

const kufi = Noto_Kufi_Arabic({
  subsets: ["arabic"],
  weight: ["500", "700"],
});

const plex = IBM_Plex_Sans_Arabic({
  subsets: ["arabic", "latin"],
  weight: ["400", "500", "600"],
});

/* نقش هندسي خفيف يُستخدم كخلفية للهيرو */
const pattern =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64' viewBox='0 0 64 64'%3E%3Cpath d='M32 6l7 19 19 7-19 7-7 19-7-19-19-7 19-7z' fill='none' stroke='%23ffffff' stroke-opacity='.07' stroke-width='1'/%3E%3C/svg%3E\")";

/*
  شعار «درب طيب» مضمّن داخل الملف حتى لا نحتاج إلى أي ملف إضافي.
  الصورة هي الشعار الأصلي نفسه بعد قص الهامش الفارغ وتصغيره (236×320).
*/
const LOGO_SRC =
  "data:image/webp;base64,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";
const LOGO_W = 236;
const LOGO_H = 320;

/* ==============================================================
   الإعدادات
   ============================================================== */

/* نفس الـ endpoint الموجود في الكود السابق — لم يتغير */
const API_URL = "http://127.0.0.1:8000/api/trips/";

/* الرحلات المحفوظة (نفس المفتاح السابق حتى لا تضيع الرحلات القديمة) */
const STORAGE_KEY = "madinah-planner-saved-trips-v1";
/* بيانات المستخدم وتفضيلاته — منفصلة تمامًا عن الرحلات */
const PROFILE_KEY = "darb-tayyib-profile-v1";

/*
  أسماء حقول اختيارية "مرشّحة": تُقرأ فقط إن وُجدت في استجابة الـ Backend.
  إن كانت الأسماء الفعلية مختلفة فأضفها هنا.
*/
const FIELDS = {
  lat: ["lat", "latitude"],
  lng: ["lng", "lon", "longitude"],
  image: ["image_url", "image", "photo_url", "photo", "thumbnail"],
  link: ["website", "url", "link", "booking_url"],
  hotelPrice: ["price_per_night", "price"],
  mealPrice: [
    "price_per_person",
    "average_price",
    "avg_price",
    "price",
    "price_range",
    "price_level",
  ],
  ticketPrice: [
    "ticket_price",
    "entry_fee",
    "entrance_fee",
    "admission_fee",
    "price",
  ],
  nameAr: ["name_ar", "arabic_name", "name_arabic", "nameAr", "ar_name"],
  description: [
    "description_ar",
    "description",
    "summary",
    "overview",
    "editorial_summary",
  ],
  cuisine: ["cuisine", "cuisine_type", "food_type", "type", "types"],
  uniqueId: ["place_id", "google_place_id", "restaurant_id", "hotel_id", "id"],
  transportMode: ["transport_mode", "transportation_mode", "mode", "type"],
};

/*
  الافتراضات التقديرية — كلها في مكان واحد لتسهيل تعديلها.
  لا تُستخدم إلا عند غياب السعر الفعلي من بيانات النظام.
*/
const ASSUME = {
  /* متوسط الوجبة للفرد (ريال) عندما يعيد النظام مستوى سعر مثل $$ بدل رقم */
  mealByLevel: { 1: 35, 2: 75, 3: 150, 4: 300 } as Record<number, number>,
  /* رسوم الدخول للفرد (ريال) حسب نوع المكان */
  museumTicket: 25,
  funTicket: 60,
  experienceTicket: 100,
  /* مسافة الطريق التقريبية = المسافة المباشرة × هذا المعامل */
  roadFactor: 1.35,
  /* تنقل أقصر من هذه المسافة يُفترض أنه مشي بلا تكلفة */
  walkKm: 0.8,
  /* تعرفة سيارة الأجرة العامة (سعة 4 ركاب) */
  taxiBase: 6.4,
  taxiPerKm: 2.1,
  taxiMin: 10,
  taxiSeats: 4,
  /* وقود السيارة الخاصة للكيلومتر (لا يشمل الإيجار أو المواقف) */
  carPerKm: 0.25,
  /* سعر صرف ثابت للدولار إذا جاء السعر به */
  usdToSar: 3.75,
};

const HOTELS_STEP = 4;
const RESTAURANTS_STEP = 6;

/* ==============================================================
   اللغة
   ============================================================== */

type Lang = "ar" | "en";

const LANG_KEY = "darb-tayyib-lang-v1";

/*
  اللغة الحالية للواجهة. تُضبط في بداية كل رسم للصفحة (Home)، وكل الدوال
  التي تنتج نصوصًا تقرأها عبر tr(). الحسابات المخزنة (useMemo) تعتمد على
  اللغة أيضًا حتى تُعاد عند تغييرها.
*/
let LANG: Lang = "ar";

/*
  تُستدعى في بداية رسم Home فقط. القيمة مشتقة من حالة React نفسها
  (نفس الحالة = نفس القيمة)، وتُضبط قبل أن يقرأها أي مكوّن فرعي.
*/
function applyLang(lang: Lang) {
  LANG = lang;
}

const tr = (ar: string, en: string) => (LANG === "ar" ? ar : en);
const headFont = () => (LANG === "ar" ? kufi.className : "font-semibold");

/* ==============================================================
   الأنواع
   ============================================================== */

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type Item = Record<string, any>;

type Group = "hotel" | "restaurant" | "place";
type Kind = "hotel" | "restaurant" | "religious" | "landmark" | "activity";
type ViewName = "plan" | "trip" | "options" | "saved";
type Basis = "confirmed" | "estimated" | "unknown";
type FeeClass = "free" | "fee" | "booking" | "unknown";
type TransportMode = "taxi" | "car" | "bus" | "walk";
type HotelPriority = "balanced" | "price" | "rating" | "location";
type Coords = { lat: number; lng: number };

type Profile = {
  name: string;
  travelers: number;
  interests: Kind[];
  hotelPriority: HotelPriority;
  transport: "taxi" | "car";
  city: string;
  days: number;
  budget: number;
};

/* إعدادات الرحلة المعروضة حاليًا (منفصلة عن نموذج الإدخال) */
type TripContext = {
  city: string;
  days: number;
  budget: number;
  travelers: number;
  transport: "taxi" | "car";
};

type SavedTrip = {
  id: string;
  savedAt: number;
  rev: number;
  form: TripContext;
  trip: Item;
  hotelIdx: number;
  overrides: Record<string, Item>;
};

type Stop = {
  slot: string;
  day: number;
  group: "restaurant" | "place";
  kind: Kind;
  key: string;
  item: Item;
  original: Item;
  /* original: من الـ Backend، auto: استُبدل لأنه مكرر، user: اختيار المستخدم */
  status: "original" | "auto" | "user" | "empty";
};

type TripModel = {
  city: string;
  days: number;
  schedule: Record<string, unknown>;
  hasSchedule: boolean;
  hotels: Item[];
  restaurants: Item[];
  places: Item[];
  baseHotelIdx: number;
  nights: number;
  mode: TransportMode | null;
  backend: {
    limit: number | null;
    hotelCost: number | null;
    hotelPpn: number | null;
    food: number | null;
    activities: number | null;
    transport: number | null;
  };
};

type CostItem = {
  label: string;
  amount: number | null;
  basis: Basis;
  note: string;
};

type BudgetLine = {
  key: "hotel" | "food" | "activities" | "transport";
  label: string;
  icon: IconName;
  color: string;
  items: CostItem[];
  confirmed: number;
  estimated: number;
  unknown: number;
  total: number | null;
};

type Budget = {
  lines: BudgetLine[];
  confirmed: number;
  estimated: number;
  unknown: number;
  total: number | null;
  limit: number | null;
  remaining: number | null;
};

type DayTransport = {
  day: number;
  km: number;
  rides: number;
  walks: number;
  skipped: number;
  cost: number | null;
};

type TransportSummary = {
  mode: TransportMode;
  modeFromData: boolean;
  days: DayTransport[];
  km: number;
  rides: number;
  walks: number;
  skipped: number;
  cost: number | null;
};

type Plan = {
  hotel: Item | null;
  hotelIdx: number;
  stops: Record<number, Stop[]>;
  allStops: Stop[];
  transport: TransportSummary;
  budget: Budget;
};

type MapPoint = {
  key: string;
  kind: Kind;
  item: Item;
  lat: number;
  lng: number;
  days: number[];
  isSelectedHotel: boolean;
  isAlternative: boolean;
};

/* ==============================================================
   الأيقونات — مجموعة خطية موحّدة (SVG مضمّن، بلا مكتبات)
   ============================================================== */

const ICONS = {
  hotel:
    "M3 6v13M3 16h18M21 19v-5a3 3 0 0 0-3-3h-8v5M8 12.5a1.5 1.5 0 1 1-3 0a1.5 1.5 0 0 1 3 0",
  restaurant:
    "M7 3v18M4 3v5a3 3 0 0 0 6 0V3M17 21v-7M17 14c-2 0-3-2-3-5s1.5-6 3-6z",
  religious:
    "M2.5 21h19M4.5 21v-7h11v7M5 14c0-3.8 5-4 5-7.5c0 3.5 5 3.7 5 7.5M10 6.5V4M8.5 21v-2.5a1.5 1.5 0 0 1 3 0V21M18 21V9.5L19.5 6L21 9.5V21",
  landmark: "M3 21h18M4 18h16M12 3l8 4.5V10H4V7.5zM6 10v8M10 10v8M14 10v8M18 10v8",
  activity:
    "M12 3a6 6 0 0 1 6 6c0 3-2.5 5-4 7h-4c-1.500-2-4-4-4-7a6 6 0 0 1 6-6zM12 3c-3 3-3 8-1 13M12 3c3 3 3 8 1 13M10 19h4v2h-4z",
  pin: "M12 21s7-6.200 7-11.500a7 7 0 0 0-14 0C5 14.800 12 21 12 21zM14.500 9.500a2.500 2.500 0 1 1-5 0a2.500 2.500 0 0 1 5 0",
  star: "M12 4l2.500 5l5.500.800l-4 3.900l1 5.500l-5-2.700l-5 2.700l1-5.500l-4-3.900l5.500-.800z",
  car: "M4 16v-3.500l2-5.500h12l2 5.500V16zM4 12.500h16M6 16v2.500M18 16v2.500M7.500 14.200h.01M16.500 14.200h.01",
  wallet: "M4 7h15a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1zM4 7l11-3v3M16.500 13h.01",
  calendar: "M4 6h16v14H4zM4 10h16M8 3.500V7M16 3.500V7",
  users:
    "M12 8a3 3 0 1 1-6 0a3 3 0 0 1 6 0M3 20c0-3.500 2.500-6 6-6s6 2.500 6 6M16 5.300a3 3 0 0 1 0 5.400M17.500 14.300c2.200.800 3.500 3 3.500 5.700",
  save: "M6 4h12v16l-6-4l-6 4z",
  print: "M7 8V4h10v4M7 17H4V8h16v9h-3M7 14h10v6H7z",
  edit: "M4 20l1-4L16 5l3 3L8 19zM14 7l3 3",
  plus: "M12 5v14M5 12h14",
  minus: "M5 12h14",
  check: "M5 12.500l4.500 4.500L19 7.500",
  swap: "M4 8h14M14 4l4 4l-4 4M20 16H6M10 12l-4 4l4 4",
  undo: "M9 6L4 11l5 5M4 11h10a5 5 0 0 1 0 10h-2",
  chevron: "M6 9l6 6l6-6",
  close: "M6 6l12 12M18 6L6 18",
  fit: "M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5",
  external: "M10 6H5v13h13v-5M14 4h6v6M20 4l-9 9",
  trash: "M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v5M14 11v5",
  info: "M21 12a9 9 0 1 1-18 0a9 9 0 0 1 18 0M12 11v5M12 8h.01",
  user: "M16 8a4 4 0 1 1-8 0a4 4 0 0 1 8 0M4 21c0-4 3.500-6.500 8-6.500s8 2.500 8 6.500",
  walk: "M14 4.500a1.500 1.500 0 1 1-3 0a1.500 1.500 0 0 1 3 0M12 8l-1.500 6l3 3l1 4M10.500 14L8 21M12 8l-3.500 2L8 13M12 8l3 3h2.500",
  chat: "M5 18.500V6a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H8zM9 9h6M9 12h4",
  send: "M4 12l16-8l-6 16l-3-7zM11 13l9-9",
  route: "M8 18a2 2 0 1 1-4 0a2 2 0 0 1 4 0M20 6a2 2 0 1 1-4 0a2 2 0 0 1 4 0M8 18h8a3 3 0 0 0 0-6H8a3 3 0 0 1 0-6h8",
} as const;

type IconName = keyof typeof ICONS;

function Icon({
  name,
  className = "h-4 w-4",
}: {
  name: IconName;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={`inline-block shrink-0 ${className}`}
    >
      <path d={ICONS[name]} />
    </svg>
  );
}

const KIND_META: Record<
  Kind,
  { label: string; plural: string; icon: IconName; color: string; soft: string }
> = {
  hotel: {
    get label() {
      return tr("فندق", "Hotel");
    },
    get plural() {
      return tr("الفنادق", "Hotels");
    },
    icon: "hotel",
    color: "#0F3D2E",
    soft: "#E6EEE8",
  },
  restaurant: {
    get label() {
      return tr("مطعم", "Restaurant");
    },
    get plural() {
      return tr("المطاعم", "Restaurants");
    },
    icon: "restaurant",
    color: "#A87424",
    soft: "#F7EDDA",
  },
  religious: {
    get label() {
      return tr("معلم ديني", "Religious site");
    },
    get plural() {
      return tr("المعالم الدينية", "Religious sites");
    },
    icon: "religious",
    color: "#1F7A5C",
    soft: "#E0F0EA",
  },
  landmark: {
    get label() {
      return tr("معلم سياحي وتاريخي", "Landmark & heritage");
    },
    get plural() {
      return tr("المعالم السياحية والتاريخية", "Landmarks & heritage");
    },
    icon: "landmark",
    color: "#7A5238",
    soft: "#F2E9E3",
  },
  activity: {
    get label() {
      return tr("نشاط وتجربة", "Activity");
    },
    get plural() {
      return tr("الأنشطة والتجارب", "Activities & experiences");
    },
    icon: "activity",
    color: "#2F6F8F",
    soft: "#E3EEF3",
  },
};

const ALL_KINDS = Object.keys(KIND_META) as Kind[];
const INTEREST_KINDS: Kind[] = ["religious", "landmark", "activity"];

const FEE_META: Record<FeeClass, { label: string; cls: string }> = {
  free: { get label() { return tr("مجاني", "Free"); }, cls: "bg-[#E0F0EA] text-[#1A6149]" },
  fee: { get label() { return tr("برسوم دخول", "Entry fee"); }, cls: "bg-[#F7EDDA] text-[#7A5A1C]" },
  booking: { get label() { return tr("يحتاج حجزًا أو تذكرة", "Booking or ticket"); }, cls: "bg-[#E3EEF3] text-[#235670]" },
  unknown: { get label() { return tr("الرسوم غير معروفة", "Fee unknown"); }, cls: "bg-[#ECEFED] text-[#56645B]" },
};

const BASIS_META: Record<Basis, { label: string; cls: string }> = {
  confirmed: { get label() { return tr("من بيانات النظام", "From system data"); }, cls: "bg-[#E0F0EA] text-[#1A6149]" },
  estimated: { get label() { return tr("تقديري", "Estimated"); }, cls: "bg-[#F7EDDA] text-[#7A5A1C]" },
  unknown: { get label() { return tr("غير متوفر", "Not available"); }, cls: "bg-[#ECEFED] text-[#56645B]" },
};

const MODE_LABEL = (m: TransportMode) =>
  ({
    taxi: tr("سيارة أجرة", "Taxi"),
    car: tr("سيارة خاصة", "Private car"),
    bus: tr("حافلة", "Bus"),
    walk: tr("مشي", "Walking"),
  })[m];

const PRIORITY_LABEL = (p: HotelPriority) =>
  ({
    balanced: tr("متوازن", "Balanced"),
    price: tr("الأوفر سعرًا", "Lowest price"),
    rating: tr("الأعلى تقييمًا", "Highest rated"),
    location: tr("الأقرب لمحطات الرحلة", "Closest to your stops"),
  })[p];

const PRIORITIES: HotelPriority[] = ["balanced", "price", "rating", "location"];

const STAGES = () => [
  tr("نفهم تفاصيل رحلتك", "Understanding your trip"),
  tr("نبحث عن الفنادق والإقامة", "Searching for hotels"),
  tr("نجمع المطاعم والأماكن السياحية", "Gathering restaurants and places"),
  tr("نرتب الجدول اليومي", "Arranging the daily schedule"),
  tr("نقدّر تكاليف التنقل والرحلة", "Estimating transport and trip costs"),
  tr("نجهّز خطتك النهائية", "Preparing your final plan"),
];
const STAGE_COUNT = 6;

const DEFAULT_PROFILE: Profile = {
  name: "",
  travelers: 1,
  interests: [],
  hotelPriority: "balanced",
  transport: "taxi",
  city: "Madinah",
  days: 3,
  budget: 1500,
};

/* ==============================================================
   دوال مساعدة عامة
   ============================================================== */

const isObj = (v: unknown): v is Item =>
  !!v && typeof v === "object" && !Array.isArray(v);

const hasVal = (v: unknown) => v !== null && v !== undefined && v !== "";

const num = (v: unknown): number | null =>
  typeof v === "number" && Number.isFinite(v) ? v : null;

const toNumber = (v: unknown): number | null => {
  if (typeof v === "number") return Number.isFinite(v) ? v : null;
  if (typeof v === "string" && v.trim() !== "") {
    const n = Number(v);
    return Number.isFinite(n) ? n : null;
  }
  return null;
};

const fmt = (n: number) => Math.round(n).toLocaleString("en-US");
const money = (n: number | null) =>
  n === null ? tr("غير متوفر", "N/A") : `${fmt(n)} ${tr("ريال", "SAR")}`;
const kmText = (n: number) => `${n.toFixed(1)} ${tr("كم", "km")}`;

/* صيغ العدد العربية، أو المفرد والجمع الإنجليزي */
const plural = (
  n: number,
  one: string,
  two: string,
  few: string,
  many: string,
  en?: [string, string]
) =>
  LANG === "en" && en
    ? `${n} ${n === 1 ? en[0] : en[1]}`
    : n === 1
    ? one
    : n === 2
      ? two
      : n % 100 >= 3 && n % 100 <= 10
        ? `${n} ${few}`
        : `${n} ${many}`;

const daysText = (n: number) => plural(n, "يوم واحد", "يومان", "أيام", "يومًا", ["day", "days"]);
const nightsText = (n: number) =>
  n === 0
    ? tr("بلا مبيت", "No overnight stay")
    : plural(n, "ليلة واحدة", "ليلتان", "ليالٍ", "ليلة", ["night", "nights"]);
const peopleText = (n: number) =>
  plural(n, "مسافر واحد", "مسافران", "مسافرين", "مسافرًا", ["traveler", "travelers"]);
const stopsText = (n: number) =>
  n === 0
    ? tr("بلا محطات", "No stops")
    : plural(n, "محطة واحدة", "محطتان", "محطات", "محطة", ["stop", "stops"]);
const toLatinDigits = (s: string) =>
  s
    .replace(/[٠-٩]/g, (d) => String(d.charCodeAt(0) - 0x0660))
    .replace(/[۰-۹]/g, (d) => String(d.charCodeAt(0) - 0x06f0));

const hasArabic = (s: string) => /[\u0621-\u064A]/.test(s);
const hasLatin = (s: string) => /[A-Za-z\u00C0-\u024F]/.test(s);

/* توحيد النص: التشكيل والهمزات والتاء المربوطة وعلامات الترقيم */
const normText = (v: unknown) =>
  toLatinDigits(String(v ?? ""))
    .normalize("NFKD")
    .replace(/[\u0300-\u036f\u0610-\u061a\u064b-\u065f\u0670\u0640]/g, "")
    .toLowerCase()
    .replace(/[أإآٱ]/g, "ا")
    .replace(/ى/g, "ي")
    .replace(/ة/g, "ه")
    .replace(/ؤ/g, "و")
    .replace(/ئ/g, "ي")
    .replace(/['’`]/g, "")
    .replace(/[^a-z0-9\u0621-\u064a]+/g, " ")
    .trim();

function pickString(o: Item | null | undefined, keys: string[]): string | null {
  if (!o) return null;
  for (const k of keys) {
    const v = isObj(o[k]) ? o[k].text : o[k];
    if (typeof v === "string" && v.trim()) return v.trim();
  }
  return null;
}

function pickUrl(o: Item | null | undefined, keys: string[]) {
  const candidates = keys.map((k) => o?.[k]);
  const found = candidates.find(
    (v) => typeof v === "string" && /^https?:\/\//i.test(v.trim())
  );
  return typeof found === "string" ? found.trim() : null;
}

function getCoords(o: Item | null | undefined): Coords | null {
  if (!isObj(o)) return null;
  const read = (h: Item, keys: string[]) => {
    for (const k of keys) {
      const v = toNumber(h[k]);
      if (v !== null) return v;
    }
    return null;
  };
  for (const h of [o, o.location, o.coordinates, o.geometry?.location]) {
    if (!isObj(h)) continue;
    const lat = read(h, FIELDS.lat);
    const lng = read(h, FIELDS.lng);
    if (
      lat !== null &&
      lng !== null &&
      Math.abs(lat) <= 90 &&
      Math.abs(lng) <= 180 &&
      !(lat === 0 && lng === 0)
    ) {
      return { lat, lng };
    }
  }
  return null;
}

/* المسافة المباشرة بالكيلومتر (Haversine) */
function directKm(a: Coords, b: Coords) {
  const rad = Math.PI / 180;
  const s =
    Math.sin(((b.lat - a.lat) * rad) / 2) ** 2 +
    Math.cos(a.lat * rad) *
      Math.cos(b.lat * rad) *
      Math.sin(((b.lng - a.lng) * rad) / 2) ** 2;
  return 12742 * Math.asin(Math.min(1, Math.sqrt(s)));
}

function centerOf(points: (Coords | null)[]): Coords | null {
  const p = points.filter((x): x is Coords => x !== null);
  if (p.length === 0) return null;
  return {
    lat: p.reduce((s, x) => s + x.lat, 0) / p.length,
    lng: p.reduce((s, x) => s + x.lng, 0) / p.length,
  };
}

const ratingOf = (it: Item): number | null => {
  const r = toNumber(it.rating);
  return r !== null && r > 0 ? r : null;
};

/* ==============================================================
   الأسماء العربية
   1) اسم عربي من الـ API  2) الجزء العربي من الاسم نفسه
   3) قاموس العلامات والكلمات الشائعة  4) كتابة صوتية تقريبية
   الاسم الأصلي لا يُعدَّل أبدًا في بيانات الرحلة.
   ============================================================== */

/* عبارات وعلامات معروفة بكتابتها العربية المتداولة (نقل صوتي لا ترجمة) */
const PHRASES: [RegExp, string][] = [
  [/\b(al )?masjid (an |al )?nabawi\b|\b(the )?prophets? mosque\b/g, "المسجد النبوي"],
  [/\b(masjid )?(al )?qiblatayn( mosque)?\b|\b(masjid )?(al )?qiblatain( mosque)?\b/g, "مسجد القبلتين"],
  [/\bquba mosque\b|\bmasjid quba\b/g, "مسجد قباء"],
  [/\b(the )?seven mosques\b/g, "المساجد السبعة"],
  [/\b(al |jannat al )baqi( cemetery)?\b/g, "البقيع"],
  [/\b(mount|jabal|mt) (of )?uhud( mountain)?\b|\buhud mountain\b/g, "جبل أحد"],
  [/\b(al |el )?madinah? (al )?munaww?ara?h?\b|\bal madinah?\b|\bal medina\b|\bmadinah?\b|\bmedina\b/g, "المدينة"],
  [/\b(hijaz|hejaz) railway( station)?\b/g, "سكة حديد الحجاز"],
  [/\b(al |el )?baik\b|\balbaik\b/g, "البيك"],
  [/\bal tazaj\b|\baltazaj\b/g, "الطازج"],
  [/\bkudu\b/g, "كودو"],
  [/\bherfy\b/g, "هرفي"],
  [/\bmc ?donalds?\b/g, "ماكدونالدز"],
  [/\bburger king\b/g, "برجر كنج"],
  [/\bkfc\b/g, "كنتاكي"],
  [/\bpizza hut\b/g, "بيتزا هت"],
  [/\bdominos?( pizza)?\b/g, "دومينوز بيتزا"],
  [/\bstarbucks\b/g, "ستاربكس"],
  [/\bal romansiah\b|\bromansiah\b/g, "الرومانسية"],
  [/\bshawarma house\b/g, "بيت الشاورما"],
  [/\bcrowne plaza\b/g, "كراون بلازا"],
  [/\bholiday inn\b/g, "هوليداي إن"],
  [/\binter ?continental\b/g, "إنتركونتيننتال"],
  [/\bfour points\b/g, "فور بوينتس"],
  [/\bbest western\b/g, "بست ويسترن"],
  [/\ble meridien\b/g, "لو ميريديان"],
  [/\bfairmont\b/g, "فيرمونت"],
  [/\bdar (al |el )?iman\b/g, "دار الإيمان"],
  [/\bdar (al |el )?hijra\b/g, "دار الهجرة"],
  [/\bdar (al |el )?taqwa\b/g, "دار التقوى"],
  [/\banwar\b/g, "أنوار"],
];

const WORDS: Record<string, string> = {
  movenpick: "موفنبيك", hilton: "هيلتون", pullman: "بولمان", oberoi: "أوبروي",
  millennium: "ميلينيوم", sheraton: "شيراتون", marriott: "ماريوت",
  novotel: "نوفوتيل", ibis: "إيبيس", mercure: "ميركيور", radisson: "راديسون",
  hyatt: "حياة", ramada: "رمادا", wyndham: "ويندهام", accor: "أكور",
  swissotel: "سويس أوتيل", raffles: "رافلز", sofitel: "سوفيتيل",
  frontel: "فرونتيل", shaza: "شذا", concorde: "كونكورد", emaar: "إعمار",
  elaf: "إيلاف", taiba: "طيبة", taibah: "طيبة", zamzam: "زمزم",
  rawda: "الروضة", rawdah: "الروضة", saha: "الساحة", haram: "الحرم",
  safwa: "الصفوة", ansar: "الأنصار", mukhtara: "المختارة", quba: "قباء",
  uhud: "أحد", aqeeq: "العقيق", aqiq: "العقيق", saudi: "السعودية",
  international: "الدولي", grand: "جراند", royal: "رويال", golden: "جولدن",
  city: "سيتي", center: "سنتر", centre: "سنتر", plaza: "بلازا",
  tower: "برج", towers: "أبراج", view: "فيو", palace: "بالاس", inn: "إن",
  house: "هاوس", burger: "برجر", pizza: "بيتزا", grill: "جريل",
  shawarma: "شاورما", broast: "بروست", mandi: "مندي", kabsa: "كبسة",
  kebab: "كباب", kabab: "كباب", bukhari: "بخاري", steak: "ستيك",
  coffee: "كوفي", tea: "شاي", bakery: "مخبز", sweets: "حلويات",
  seafood: "مأكولات بحرية", chicken: "تشيكن", fish: "أسماك",
  indian: "الهندي", turkish: "التركي", yemeni: "اليمني", syrian: "السوري",
  lebanese: "اللبناني", pakistani: "الباكستاني", italian: "الإيطالي",
  dar: "دار", bait: "بيت", bayt: "بيت", beit: "بيت", abu: "أبو", umm: "أم",
  bin: "بن", ibn: "ابن", noor: "نور", nour: "نور", nur: "نور",
  nakheel: "نخيل", nakhil: "نخيل", salam: "سلام", rayyan: "ريان",
  mount: "جبل", jabal: "جبل", wadi: "وادي", bir: "بئر", well: "بئر",
  heritage: "التراث", history: "التاريخ", islamic: "الإسلامي",
  prophet: "النبي", prophets: "النبي", biography: "السيرة", seerah: "السيرة",
  king: "الملك", prince: "الأمير", fahd: "فهد", abdulaziz: "عبدالعزيز",
  salman: "سلمان", old: "القديم", national: "الوطني", central: "المركزي",
  urwah: "عروة", zubayr: "الزبير", zubair: "الزبير", harithia: "الحارثية",
  hijrah: "الهجرة", hijra: "الهجرة", shahd: "شهد", ghamama: "الغمامة",
  ghamamah: "الغمامة", istanbul: "إسطنبول", arabesque: "أرابيسك",
  donuts: "دونات", donut: "دونات", safari: "سفاري", desert: "الصحراء",
  convention: "كونفنشن", sultan: "سلطان", zaitoon: "زيتون", zaytoon: "زيتون",
  bustan: "بستان", safiya: "الصافية", safiyyah: "الصافية", ali: "علي",
  hassan: "حسن", omar: "عمر", khaled: "خالد", ahmed: "أحمد",
  mohammed: "محمد", muhammad: "محمد", branch: "فرع", road: "طريق",
  street: "شارع", north: "الشمالي", south: "الجنوبي",
  east: "الشرقي", west: "الغربي",
};

/* كلمات نوع المكان: تنتقل إلى بداية الاسم العربي */
const HEADS: Record<string, string> = {
  hotel: "فندق", hotels: "فندق", suites: "أجنحة", suite: "أجنحة",
  apartments: "شقق", residence: "ريزيدنس", resort: "منتجع",
  restaurant: "مطعم", restaurants: "مطاعم", kitchen: "مطبخ", kitchens: "مطابخ",
  cafe: "مقهى", mosque: "مسجد", masjid: "مسجد", museum: "متحف",
  park: "حديقة", garden: "حديقة", gardens: "حدائق", market: "سوق",
  souq: "سوق", souk: "سوق", mall: "مول", castle: "قلعة", fort: "حصن",
 farm: "مزرعة", library: "مكتبة", zoo: "حديقة حيوان",
  station: "محطة", valley: "وادي", mountain: "جبل", square: "ساحة",
  exhibition: "معرض", cemetery: "مقبرة", tour: "جولة",
};

const TRANSLIT: [RegExp, string][] = [
  [/tion/g, "شن"], [/que$/g, "ك"], [/tch/g, "تش"], [/sch/g, "ش"], [/sh/g, "ش"], [/ch/g, "تش"], [/th/g, "ث"],
  [/kh/g, "خ"], [/gh/g, "غ"], [/dh/g, "ذ"], [/ph/g, "ف"], [/ck/g, "ك"],
  [/([bcdfghjklmnpqrstvwxz])\1/g, "$1"],
  [/ah$/g, "ة"], [/iya$/g, "ية"],
  [/^(ai|ay|ei|ee|ea|e|i)/g, "إي"], [/^o+u?/g, "أو"], [/^u/g, "أ"], [/^a+/g, "أ"],
  [/oo|ou|au|aw/g, "و"], [/ee|ea|ai|ay|ei|ey|ie/g, "ي"], [/a+/g, "ا"],
  [/c(?=[eiy])/g, "س"], [/e$/g, ""], [/e/g, ""], [/i|y/g, "ي"], [/o|u|w/g, "و"],
  [/x/g, "كس"], [/b|p/g, "ب"], [/c|k/g, "ك"], [/d/g, "د"], [/f|v/g, "ف"],
  [/g|j/g, "ج"], [/h/g, "ه"], [/l/g, "ل"], [/m/g, "م"], [/n/g, "ن"],
  [/q/g, "ق"], [/r/g, "ر"], [/s/g, "س"], [/t/g, "ت"], [/z/g, "ز"],
];

const transliterate = (w: string) =>
  TRANSLIT.reduce((s, [rx, ar]) => s.replace(rx, ar), w);

function latinToArabic(input: string): string {
  let s = input
    .replace(/\b(Al|El)([A-Z][a-z])/g, "$1 $2")
    .normalize("NFKD")
    .replace(/[\u0300-\u036f'’`]/g, "")
    .toLowerCase()
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9\u0621-\u064a]+/g, " ")
    .trim();

  /* نحمي العبارات المعروفة كي لا تُقسَّم */
  for (const [rx, ar] of PHRASES) {
    s = s.replace(rx, ar.replace(/ /g, "_"));
  }

  const heads: string[] = [];
  const out: string[] = [];
  let article = false;
  let and = false;
  const push = (w: string) => {
    let v = w;
    if (article && !/^ال/.test(v)) v = `ال${v.replace(/^أ/, "أ")}`;
    if (and) v = `و${v}`;
    article = false;
    and = false;
    out.push(v);
  };

  const tokens = s.split(/\s+/).filter(Boolean);
  const isLodging = /hotel|suites|resort|residence/.test(s);
  tokens.forEach((t, i) => {
    if (t === "the" || t === "of" || t === "by" || t === "in") return;
    if (/^(al|el|an|as|ar)$/.test(t) && i < tokens.length - 1) {
      article = true;
      return;
    }
    if (t === "and") {
      and = out.length > 0 || heads.length > 0;
      return;
    }
    /* Palace في اسم فندق علامة تجارية، وفي غيره قصر فعلي */
    const head = t === "palace" && !isLodging ? "قصر" : HEADS[t];
    if (head) {
      heads.push(and && heads.length > 0 ? `و${head}` : head);
      and = false;
      article = false;
      return;
    }
    if (/^[0-9]+$/.test(t) || hasArabic(t)) {
      push(t);
      return;
    }
    push(WORDS[t] ?? transliterate(t));
  });

  return [...heads, ...out].join(" ").replace(/_/g, " ").trim();
}

const nameCache = new Map<string, string>();

function arabizeName(raw: string): string {
  const cached = nameCache.get(raw);
  if (cached !== undefined) return cached;
  let res = raw;
  if (hasLatin(raw)) {
    if (hasArabic(raw)) {
      const parts = raw
        .split(/[|/()\[\]،,]|\s[-–—]\s/)
        .map((p) => p.trim())
        .filter(Boolean);
      const pure = parts.filter((p) => hasArabic(p) && !hasLatin(p));
      res =
        pure.length > 0
          ? pure.join(" - ")
          : raw.replace(/[A-Za-z\u00C0-\u024F'’&\s-]*[A-Za-z\u00C0-\u024F]/g, (m) => {
              const lead = /^\s/.test(m) ? " " : "";
              return lead + latinToArabic(m);
            });
    } else {
      res = latinToArabic(raw) || raw;
    }
  }
  nameCache.set(raw, res);
  return res;
}

const originalName = (it: Item): string =>
  typeof it.name === "string" ? it.name.trim() : "";

function arName(it: Item | null | undefined, fallback = "غير محدد"): string {
  if (!it) return fallback;
  const api = pickString(it, FIELDS.nameAr) ?? pickString(it.names, ["ar"]);
  if (api) return api;
  const raw = originalName(it);
  return raw ? arabizeName(raw) : fallback;
}

/*
  للعرض: الاسم بلغته الأصلية كما جاء من النظام، وبجانبه الترجمة العربية
  إن كانت مختلفة عنه. الاسم العربي الأصلي يُعرض وحده.
*/
function nameParts(
  it: Item | null | undefined,
  fallback = tr("غير محدد", "Unnamed")
): { original: string; translation: string | null } {
  if (!it) return { original: fallback, translation: null };
  const raw = originalName(it);
  /* في الواجهة الإنجليزية يُعرض الاسم الأصلي فقط */
  if (LANG === "en") {
    const en = pickString(it, ["name_en", "english_name"]);
    return { original: en ?? (raw || fallback), translation: null };
  }
  const ar = arName(it, "");
  if (!raw) return { original: ar || fallback, translation: null };
  const same = !hasLatin(raw) || !ar || normText(raw) === normText(ar);
  return { original: raw, translation: same ? null : ar };
}

/* النسخة النصية (للرسائل والميزانية والوصف الصوتي) */
function nameText(
  it: Item | null | undefined,
  fallback = tr("غير محدد", "Unnamed")
) {
  const n = nameParts(it, fallback);
  return n.translation ? `${n.original} (${n.translation})` : n.original;
}

function cityName(city: string) {
  const madinah = /^(al[ -]?)?(madinah?|medina)|المدينه|المدينة/i.test(city.trim());
  if (LANG === "en") return madinah ? "Madinah" : city.trim();
  return madinah ? "المدينة المنورة" : arabizeName(city.trim());
}

const TIME_WORDS: Record<string, string> = {
  morning: "الصباح", breakfast: "الفطور", noon: "الظهر", lunch: "الغداء",
  afternoon: "العصر", evening: "المساء", dinner: "العشاء", night: "الليل",
};

const timeText = (v: unknown) => {
  if (!hasVal(v)) return "--";
  const s = String(v).trim();
  if (LANG === "en") return s;
  return (
    TIME_WORDS[s.toLowerCase()] ??
    s.replace(/\s*a\.?m\.?/i, " ص").replace(/\s*p\.?m\.?/i, " م")
  );
};

/* ==============================================================
   هوية المكان ومنع التكرار
   ============================================================== */

const GENERIC = new Set([
  "مطعم", "مطاعم", "مقهي", "مطبخ", "مطابخ", "كافيه", "فندق", "فنادق",
  "restaurant", "cafe", "hotel",
]);

const canonCache = new Map<string, string>();

/* الاسم بعد تعريبه وتوحيده وحذف «مطعم» و«ال» */
function canonName(it: Item): string {
  const name = arName(it, "");
  const cached = canonCache.get(name);
  if (cached !== undefined) return cached;
  const words = normText(name)
    .split(" ")
    .filter((w) => w && !GENERIC.has(w))
    .map((w) => (w.length > 4 ? w.replace(/^ال/, "") : w));
  const res = words.join(" ");
  canonCache.set(name, res);
  return res;
}

/* هيكل صوتي للمقارنة بين الكتابة العربية والإنجليزية لنفس الاسم */
const skeleton = (canon: string) =>
  canon
    .replace(/ه(?= |$)/g, "")
    .replace(/[\sاويعء]/g, "")
    .replace(/ط/g, "ت")
    .replace(/ص|ث/g, "س")
    .replace(/ض|ذ/g, "د")
    .replace(/ظ/g, "ز")
    .replace(/ق/g, "ك")
    .replace(/ح/g, "ه");

function editDistance(a: string, b: string) {
  let prev = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    const cur = [i];
    for (let j = 1; j <= b.length; j++) {
      cur[j] = Math.min(
        prev[j] + 1,
        cur[j - 1] + 1,
        prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)
      );
    }
    prev = cur;
  }
  return prev[b.length];
}

function uniqueId(it: Item): { field: string; value: string } | null {
  for (const field of FIELDS.uniqueId) {
    const v = it[field];
    /* الحقل id قد يكون مجرد رقم ترتيب، لذلك لا نثق به إلا إذا كان مميزًا */
    if (field === "id") {
      if (typeof v === "number" && v > 9999) return { field, value: String(v) };
      if (typeof v === "string" && v.length >= 6) return { field, value: v };
    } else if (hasVal(v) && typeof v !== "object") {
      return { field, value: String(v) };
    }
  }
  return null;
}

/* هل العنصران هما المكان نفسه فعليًا؟ */
function sameVenue(a: Item, b: Item): boolean {
  const ia = uniqueId(a);
  const ib = uniqueId(b);
  const comparable = !!ia && !!ib && ia.field === ib.field;
  if (comparable && ia.value === ib.value) return true;

  const na = canonName(a);
  const nb = canonName(b);
  if (!na || !nb) return false;

  const ca = getCoords(a);
  const cb = getCoords(b);
  const km = ca && cb ? directKm(ca, cb) : null;
  const aa = normText(a.address);
  const ab = normText(b.address);
  const sameAddress = !!aa && aa === ab;

  if (na === nb) {
    /* الاسم نفسه في موقعين متباعدين = فرعان مختلفان */
    if (km !== null) return km <= 0.3;
    return !(comparable && aa && ab && !sameAddress);
  }

  const near = km !== null ? km <= 0.15 : sameAddress;
  if (!near && (km !== null || comparable)) return false;

  const sa = skeleton(na);
  const sb = skeleton(nb);
  const crossScript =
    hasArabic(originalName(a)) !== hasArabic(originalName(b));
  if (sa === sb && sa.length >= (near ? 2 : 3) && (near || crossScript)) {
    return true;
  }
  const dist = editDistance(na, nb);
  const longest = Math.max(na.length, nb.length);
  if (near) return 1 - dist / longest >= 0.75;
  return dist <= 1 && Math.min(na.length, nb.length) >= 6;
}

const sameBrand = (a: Item, b: Item) => {
  const n = canonName(a);
  return !!n && n === canonName(b);
};

/* يكمل الحقول الناقصة من نسخة أخرى للمكان نفسه دون استبدال الموجود */
function fillMissing(base: Item, extra: Item): Item {
  const out: Item = { ...base };
  for (const [k, v] of Object.entries(extra)) {
    if (!hasVal(out[k]) && hasVal(v)) out[k] = v;
  }
  return out;
}

function dedupeVenues(list: Item[]): Item[] {
  const out: Item[] = [];
  for (const it of list) {
    const i = out.findIndex((x) => sameVenue(x, it));
    if (i === -1) out.push(it);
    else out[i] = fillMissing(out[i], it);
  }
  return out;
}

const venueKey = (group: Group, it: Item) => {
  const id = uniqueId(it);
  return `${group}|${id ? id.value : canonName(it)}`;
};

/* ==============================================================
   تصنيف الأماكن والمطاعم
   ============================================================== */

function itemText(it: Item) {
  const list = [it.name, it.category, it.type, it.subcategory, it.kind];
  if (Array.isArray(it.types)) list.push(...it.types);
  return normText(
    list.filter((v) => typeof v === "string").join(" ").replace(/_/g, " ")
  );
}

const RX = {
  museum: /museum|متحف|exhibition|gallery|معرض/,
  religious:
    /mosque|masjid|مسجد|مساجد|place of worship|religious|ديني|\bbaqi\b|البقيع|cemetery|مقبره|qiblat|القبلتين/,
  experience:
    /\btours?\b|experience|workshop|adventure|safari|balloon|تجربه|جوله|ورشه|مغامر|سفاري|منطاد/,
  fun: /amusement|theme park|water park|\bzoo\b|aquarium|trampoline|bowling|cinema|movie theater|karting|entertainment|ملاهي|العاب|حيوان|ترفيه|سينما/,
  farm: /\bfarms?\b|مزرعه|مزارع|بستان/,
  open: /\bpark\b|garden|\bmount(ain)?\b|jabal|valley|\bwadi\b|square|walkway|promenade|avenue|market|sou[qk]|\bmall\b|shopping|حديقه|حدايق|منتزه|جبل|وادي|ساحه|ميدان|ممشي|جاده|سوق|مول/,
  leisure:
    /\bpark\b|garden|market|sou[qk]|\bmall\b|shopping|promenade|walkway|حديقه|حدايق|منتزه|سوق|مول|ممشي/,
  food: /restaurant|\bcafe\b|dining|\bfood\b|\bmeal\b|مطعم|مقهي/,
};

const isMeal = (it: Item) => RX.food.test(normText(it.category));

function placeKind(it: Item): Kind {
  const t = itemText(it);
  if (RX.museum.test(t)) return "landmark";
  if (RX.religious.test(t)) return "religious";
  if (
    RX.experience.test(t) ||
    RX.fun.test(t) ||
    RX.farm.test(t) ||
    RX.leisure.test(t)
  ) {
    return "activity";
  }
  return "landmark";
}

const CUISINES: [RegExp, string][] = [
  [/burger|برجر/, "برجر"],
  [/pizza|italian|بيتزا|ايطالي/, "إيطالي"],
  [/seafood|fish|اسماك|بحري/, "مأكولات بحرية"],
  [/indian|pakistani|هندي|باكستاني/, "هندي وباكستاني"],
  [/turkish|تركي/, "تركي"],
  [/yemeni|mandi|يمني|مندي/, "يمني ومندي"],
  [/lebanese|syrian|levant|shawarma|شامي|لبناني|سوري|شاورما/, "شامي"],
  [/saudi|kabsa|bukhari|traditional|سعودي|كبسه|بخاري|شعبي/, "سعودي وشعبي"],
  [/asian|chinese|japanese|sushi|اسيوي|صيني|سوشي/, "آسيوي"],
  [/steak|grill|kebab|kabab|bbq|barbecue|مشاوي|مشويات|ستيك|كباب/, "مشويات"],
  [/chicken|broast|fast food|دجاج|بروست|بيك|وجبات سريعه/, "دجاج ووجبات سريعة"],
  [/cafe|coffee|bakery|dessert|مقهي|قهوه|كوفي|مخبز|حلويات/, "مقهى وحلويات"],
];

function cuisineOf(it: Item): string | null {
  const raw = FIELDS.cuisine
    .flatMap((k) => (Array.isArray(it[k]) ? it[k] : [it[k]]))
    .filter((v): v is string => typeof v === "string");
  const text = normText(raw.join(" ").replace(/_/g, " "));
  const byField = CUISINES.find(([rx]) => rx.test(text));
  if (byField) return byField[1];
  const byName = CUISINES.find(([rx]) =>
    rx.test(normText(`${originalName(it)} ${arName(it, "")}`))
  );
  if (byName) return byName[1];
  const arabicRaw = pickString(it, ["cuisine", "cuisine_type", "food_type"]);
  return arabicRaw && hasArabic(arabicRaw) ? arabicRaw : null;
}

/* ==============================================================
   قراءة الأسعار — الناقص يبقى null ولا يتحول إلى صفر
   ============================================================== */

type Price = {
  value: number | null;
  level: number | null;
  exact: boolean;
  free: boolean;
};

function parsePrice(v: unknown): Price | null {
  if (isObj(v)) {
    const n = v.amount ?? v.value;
    if (n === undefined || typeof n === "object") return null;
    return parsePrice(v.currency ? `${n} ${v.currency}` : n);
  }
  const make = (p: Partial<Price>): Price => ({
    value: null,
    level: null,
    exact: false,
    free: false,
    ...p,
  });
  /* الصفر الرقمي قد يعني «غير معروف» فلا نعتبره سعرًا ولا مجانًا */
  if (typeof v === "number") {
    return Number.isFinite(v) && v > 0 ? make({ value: v, exact: true }) : null;
  }
  if (typeof v !== "string") return null;

  const s = toLatinDigits(v)
    .toLowerCase()
    .replace(/(\d)[,٬](?=\d{3})/g, "$1")
    .replace(/٫/g, ".")
    .trim();
  if (!s) return null;
  if (/not free|غير مجان|ليس مجان/.test(s)) return null;
  if (/^(price_level_)?free\b|free (entry|admission|entrance)|مجان/.test(s)) {
    return make({ value: 0, exact: true, free: true });
  }

  const nums = (s.match(/\d+(\.\d+)?/g) ?? []).map(Number);
  if (nums.length === 0) {
    const symbols = s.match(/^[$﷼]+/);
    if (symbols) return make({ level: Math.min(4, symbols[0].length) });
    if (/inexpensive|cheap|اقتصادي|رخيص/.test(s)) return make({ level: 1 });
    if (/moderate|متوسط/.test(s)) return make({ level: 2 });
    if (/very.?expensive|luxury|فاخر/.test(s)) return make({ level: 4 });
    if (/expensive|غالي|مرتفع/.test(s)) return make({ level: 3 });
    return null;
  }
  if (/€|eur|£|gbp|aed|درهم|egp|جنيه|kwd|دينار/.test(s)) return null;

  const isUsd = /\$|usd|دولار/.test(s);
  const isRange =
    nums.length >= 2 && /\d\s*\D{0,6}(-|–|—|to|إلى|الى)\D{0,6}\d/.test(s);
  const base = isRange ? (nums[0] + nums[1]) / 2 : nums[0];
  if (base <= 0) return null;
  return make({
    value: isUsd ? base * ASSUME.usdToSar : base,
    exact:
      !isUsd &&
      !isRange &&
      !/~|≈|\+|تقريب|حوالي|يبدا|يبدأ|approx|about|from|starting/.test(s),
  });
}

function firstPrice(it: Item, fields: string[]): Price | null {
  for (const f of fields) {
    const p = parsePrice(it[f]);
    if (p) return p;
  }
  return null;
}

type Cost = { amount: number | null; basis: Basis; note: string };

const isLevelNumber = (n: number | null) =>
  n !== null && Number.isInteger(n) && n >= 1 && n <= 4;

/* سعر الوجبة للفرد */
function mealPrice(it: Item): Cost {
  const p = firstPrice(it, FIELDS.mealPrice);
  const level = p?.level ?? (isLevelNumber(p?.value ?? null) ? p!.value : null);
  if (level !== null && level !== undefined) {
    return {
      amount: ASSUME.mealByLevel[level],
      basis: "estimated",
      note: tr("تقدير حسب مستوى الأسعار", "Estimated from price level"),
    };
  }
  if (p && p.value !== null && p.value > 0) {
    return p.exact
      ? { amount: p.value, basis: "confirmed", note: tr("سعر من بيانات النظام", "Price from system data") }
      : { amount: p.value, basis: "estimated", note: tr("سعر تقريبي من النظام", "Approximate price from system") };
  }
  return { amount: null, basis: "unknown", note: tr("السعر غير متوفر", "Price not available") };
}

/* رسوم المكان للفرد مع تصنيفه */
function ticketPrice(it: Item): Cost & { fee: FeeClass } {
  const t = itemText(it);
  const bookable =
    RX.experience.test(t) ||
    RX.fun.test(t) ||
    it.booking_required === true ||
    it.requires_booking === true;
  const paid: FeeClass = bookable ? "booking" : "fee";

  if (it.is_free === true) {
    return { fee: "free", amount: 0, basis: "confirmed", note: tr("مجاني حسب بيانات النظام", "Free according to system data") };
  }
  const p = firstPrice(it, FIELDS.ticketPrice);
  if (p?.free) {
    return { fee: "free", amount: 0, basis: "confirmed", note: tr("مجاني حسب بيانات النظام", "Free according to system data") };
  }
  if (p && p.value !== null && !isLevelNumber(p.value)) {
    return {
      fee: paid,
      amount: p.value,
      basis: p.exact ? "confirmed" : "estimated",
      note: p.exact ? tr("سعر من بيانات النظام", "Price from system data") : tr("سعر تقريبي من النظام", "Approximate price from system"),
    };
  }
  const guess = (fee: FeeClass, amount: number, note: string) =>
    ({ fee, amount, basis: "estimated", note }) as const;

  if (RX.museum.test(t)) {
    return guess("fee", ASSUME.museumTicket, tr("تقدير لتذكرة متحف", "Estimated museum ticket"));
  }
  if (RX.fun.test(t)) {
    return guess("booking", ASSUME.funTicket, tr("تقدير لمكان ترفيهي", "Estimated entertainment ticket"));
  }
  if (RX.experience.test(t)) {
    return guess("booking", ASSUME.experienceTicket, tr("تقدير لتجربة أو جولة", "Estimated tour or experience"));
  }
  if (it.booking_required === true || it.requires_booking === true) {
    return { fee: "booking", amount: null, basis: "unknown", note: tr("السعر غير متوفر", "Price not available") };
  }
  if (RX.farm.test(t)) {
    return { fee: "unknown", amount: null, basis: "unknown", note: tr("لا معلومات كافية عن الرسوم", "Not enough fee information") };
  }
  if (RX.religious.test(t)) {
    return guess("free", 0, tr("زيارته مجانية عادةً", "Usually free to visit"));
  }
  if (RX.open.test(t)) {
    return guess("free", 0, tr("مكان مفتوح، مجاني عادةً", "Open area, usually free"));
  }
  return { fee: "unknown", amount: null, basis: "unknown", note: tr("لا معلومات كافية عن الرسوم", "Not enough fee information") };
}

const feeLabel = (t: Cost & { fee: FeeClass }) =>
  t.fee === "free" && t.basis === "estimated"
    ? tr("مجاني عادةً", "Usually free")
    : FEE_META[t.fee].label;

/* نص قصير للسعر يظهر في البطاقات */
function priceText(group: Group, it: Item, ppn?: number | null) {
  if (group === "hotel") {
    return ppn ? tr(`${fmt(ppn)} ريال / ليلة`, `SAR ${fmt(ppn)} / night`) : null;
  }
  const c = group === "restaurant" ? mealPrice(it) : ticketPrice(it);
  if (c.amount === null) return null;
  if (c.amount === 0) {
    return c.basis === "confirmed" ? tr("مجاني", "Free") : tr("مجاني عادةً", "Usually free");
  }
  const approx = c.basis === "estimated" ? "≈ " : "";
  return tr(
    `${approx}${fmt(c.amount)} ريال للفرد`,
    `${approx}SAR ${fmt(c.amount)} per person`
  );
}

/* ==============================================================
   نموذج الرحلة: قراءة الاستجابة مرة واحدة في مكان واحد
   ============================================================== */

const objList = (v: unknown): Item[] => (Array.isArray(v) ? v.filter(isObj) : []);

function readMode(...sources: unknown[]): TransportMode | null {
  for (const s of sources) {
    const raw = isObj(s) ? pickString(s, FIELDS.transportMode) : s;
    if (typeof raw !== "string") continue;
    const t = normText(raw);
    if (/taxi|uber|careem|ride|اجره|تاكسي/.test(t)) return "taxi";
    if (/\bbus\b|حافل|باص/.test(t)) return "bus";
    if (/walk|foot|مشي/.test(t)) return "walk";
    if (/\bcar\b|rental|driv|سياره/.test(t)) return "car";
  }
  return null;
}

function readTrip(trip: Item | undefined, ctx: TripContext): TripModel | null {
  if (!isObj(trip)) return null;
  const b: Item = isObj(trip.budget) ? trip.budget : {};
  const hotels = objList(trip.hotels);
  const schedule: Record<string, unknown> = isObj(trip.schedule?.schedule)
    ? trip.schedule.schedule
    : {};
  const days = Math.max(1, Math.round(Number(trip.days) || ctx.days || 1));
  const positive = (v: unknown) => {
    const n = num(v);
    return n !== null && n > 0 ? n : null;
  };
  /* الفندق الذي حسب عليه الـ Backend (بالاسم إن وُجد، وإلا الأول) */
  const named = isObj(b.hotel) && originalName(b.hotel) ? b.hotel : null;
  const byName = named
    ? hotels.findIndex((h) => originalName(h) === originalName(named))
    : -1;

  return {
    city: String(trip.city ?? ctx.city),
    days,
    schedule,
    hasSchedule: Object.values(schedule).some(
      (d) => Array.isArray(d) && d.length > 0
    ),
    hotels,
    restaurants: dedupeVenues(objList(trip.restaurants)),
    places: dedupeVenues(objList(trip.places)),
    baseHotelIdx: byName >= 0 ? byName : 0,
    nights: num(b.nights) ?? Math.max(days - 1, 0),
    mode: readMode(
      b.transportation,
      trip.transportation,
      trip.transport,
      trip.transport_mode
    ),
    backend: {
      limit: positive(b.budget),
      hotelCost: positive(b.hotel?.cost),
      hotelPpn: positive(b.hotel?.price_per_night),
      food: positive(b.food?.cost),
      activities: positive(b.activities?.cost),
      transport: positive(b.transportation?.cost),
    },
  };
}

function hotelRate(m: TripModel, i: number): { ppn: number | null; exact: boolean } {
  if (i === m.baseHotelIdx && m.backend.hotelPpn !== null) {
    return { ppn: m.backend.hotelPpn, exact: true };
  }
  const p = m.hotels[i] ? firstPrice(m.hotels[i], FIELDS.hotelPrice) : null;
  return p && p.value && !isLevelNumber(p.value)
    ? { ppn: p.value, exact: p.exact }
    : { ppn: null, exact: false };
}

/* ==============================================================
   الترتيب والتوصية
   ============================================================== */

const clamp01 = (n: number) => Math.max(0, Math.min(1, n));
const ratingScore = (it: Item) => {
  const r = ratingOf(it);
  return r === null ? 0.35 : clamp01(r / (r > 5 ? 10 : 5));
};
const distanceScore = (it: Item, anchor: Coords | null) => {
  const c = getCoords(it);
  return c && anchor ? Math.exp(-directKm(c, anchor) / 4) : 0.35;
};

/* ترتيب المطاعم: تقييم + قرب، مع خصم لتكرار النوع أو العلامة */
function rankRestaurants(
  list: Item[],
  anchor: Coords | null,
  already: Item[] = []
): Item[] {
  const pool = list.map((item) => ({
    item,
    cuisine: cuisineOf(item),
    score:
      0.55 * ratingScore(item) +
      0.35 * distanceScore(item, anchor) +
      0.1 * (mealPrice(item).amount !== null ? 1 : 0),
  }));
  const picked: { item: Item; cuisine: string | null }[] = already.map(
    (item) => ({ item, cuisine: cuisineOf(item) })
  );
  const out: Item[] = [];
  while (pool.length > 0) {
    let best = 0;
    let bestScore = -Infinity;
    pool.forEach((c, i) => {
      const sameType = c.cuisine
        ? picked.filter((p) => p.cuisine === c.cuisine).length
        : 0;
      const brand = picked.some((p) => sameBrand(p.item, c.item)) ? 0.4 : 0;
      const s = c.score - Math.min(0.3, sameType * 0.1) - brand;
      if (s > bestScore) {
        bestScore = s;
        best = i;
      }
    });
    const [c] = pool.splice(best, 1);
    picked.push(c);
    out.push(c.item);
  }
  return out;
}

const HOTEL_WEIGHTS: Record<HotelPriority, [number, number, number]> = {
  /* [التقييم، السعر، الموقع] */
  balanced: [0.35, 0.35, 0.3],
  price: [0.2, 0.6, 0.2],
  rating: [0.6, 0.2, 0.2],
  location: [0.2, 0.2, 0.6],
};

function rankHotels(
  m: TripModel,
  anchor: Coords | null,
  limit: number | null,
  priority: HotelPriority
): number[] {
  const [wr, wp, wl] = HOTEL_WEIGHTS[priority];
  /* المستهدف: ألا تتجاوز الإقامة نصف الميزانية تقريبًا */
  const target = limit !== null ? (limit * 0.5) / Math.max(1, m.nights) : null;
  const unique = m.hotels
    .map((_, i) => i)
    .filter((i) => !m.hotels.slice(0, i).some((h) => sameVenue(h, m.hotels[i])));
  const score = (i: number) => {
    const { ppn } = hotelRate(m, i);
    const price =
      ppn === null || target === null ? 0.3 : clamp01(1.25 - (0.5 * ppn) / target);
    return (
      wr * ratingScore(m.hotels[i]) +
      wp * price +
      wl * distanceScore(m.hotels[i], anchor)
    );
  };
  const scores = new Map(unique.map((i) => [i, score(i)]));
  return unique.sort((a, b) => scores.get(b)! - scores.get(a)!);
}

/* ==============================================================
   الجدول الفعلي: بيانات الـ Backend + اختيارات المستخدم + منع التكرار
   ============================================================== */

function resolveStops(
  m: TripModel,
  overrides: Record<string, Item>
): Stop[] {
  /* يكمل بيانات المحطة (إحداثيات، سعر...) من قوائم النتائج */
  const enrich = (it: Item) => {
    const pool = isMeal(it) ? m.restaurants : m.places;
    const match = pool.find((p) => sameVenue(p, it));
    return match ? fillMissing(it, match) : it;
  };

  const stops: Stop[] = [];
  for (let day = 1; day <= m.days; day++) {
    const arr = m.schedule[`Day ${day}`];
    if (!Array.isArray(arr)) continue;
    arr.forEach((raw: unknown, i: number) => {
      const slot = `Day ${day}:${i}`;
      const original: Item = isObj(raw) ? raw : {};
      const chosen = overrides[slot];
      const base = chosen ?? original;
      const group = isMeal(base) ? "restaurant" : "place";
      const item = enrich(base);
      stops.push({
        slot,
        day,
        group,
        kind: group === "restaurant" ? "restaurant" : placeKind(item),
        key: venueKey(group, item),
        item,
        original,
        status: chosen ? "user" : "original",
      });
    });
  }

  /*
    التكرار يُحدد من الجدول الأصلي نفسه، فلا يتغير بديل وجبة
    لمجرد أن المستخدم غيّر وجبة أخرى.
  */
  const meals = stops.filter((s) => s.group === "restaurant");
  const clash = (list: Item[], it: Item) =>
    list.some((x) => sameVenue(x, it) || sameBrand(x, it));
  const chosen = meals.filter((s) => s.status === "user").map((s) => s.item);
  const firsts: Item[] = [];
  const repeated: Stop[] = [];
  for (const s of meals) {
    const it = s.status === "user" ? s.original : s.item;
    if (!originalName(it) || (s.status === "user" && !isMeal(it))) continue;
    const again = clash(firsts, it);
    if (!again) firsts.push(it);
    if (s.status !== "user" && (again || clash(chosen, it))) repeated.push(s);
  }

  for (const s of repeated) {
    const free = m.restaurants.filter(
      (c) => originalName(c) && !clash(firsts, c) && !clash(chosen, c)
    );
    if (free.length > 0) {
      const anchor = centerOf(
        objList(m.schedule[`Day ${s.day}`]).map((it) =>
          getCoords(enrich(it))
        )
      );
      const best = rankRestaurants(free, anchor, firsts)[0];
      s.item = { ...best, time: s.original.time, category: "restaurant" };
      s.key = venueKey("restaurant", s.item);
      s.status = "auto";
      firsts.push(best);
    } else if (
      meals.some(
        (o) =>
          o !== s &&
          o.day === s.day &&
          o.status !== "empty" &&
          sameVenue(o.item, s.item)
      )
    ) {
      /* لا بديل، والمطعم نفسه موجود في اليوم نفسه: لا نكرره */
      s.item = { time: s.original.time, category: "restaurant" };
      s.key = `empty|${s.slot}`;
      s.status = "empty";
    }
  }
  return stops;
}

/* ==============================================================
   التنقل
   ============================================================== */

function rideCost(km: number, mode: TransportMode, travelers: number) {
  if (mode === "walk") return 0;
  /* لا توجد تعرفة موثوقة للحافلة ضمن بيانات المشروع */
  if (mode === "bus") return null;
  if (mode === "car") return km * ASSUME.carPerKm;
  const cars = Math.ceil(travelers / ASSUME.taxiSeats);
  return cars * Math.max(ASSUME.taxiMin, ASSUME.taxiBase + ASSUME.taxiPerKm * km);
}

function computeTransport(
  m: TripModel,
  stops: Stop[],
  hotel: Item | null,
  ctx: TripContext
): TransportSummary {
  const mode: TransportMode = m.mode ?? ctx.transport;
  const days: DayTransport[] = [];

  for (let day = 1; day <= m.days; day++) {
    const visits = stops.filter((s) => s.day === day && s.status !== "empty");
    if (visits.length === 0) continue;
    const nodes: { key: string; at: Coords | null }[] = visits.map((s) => ({
      key: s.key,
      at: getCoords(s.item),
    }));
    /* اليوم يبدأ من الفندق المختار وينتهي إليه */
    if (hotel) {
      const home = { key: venueKey("hotel", hotel), at: getCoords(hotel) };
      nodes.unshift(home);
      nodes.push(home);
    }
    const d: DayTransport = { day, km: 0, rides: 0, walks: 0, skipped: 0, cost: 0 };
    let known = false;
    for (let i = 1; i < nodes.length; i++) {
      const a = nodes[i - 1];
      const b = nodes[i];
      if (a.key === b.key) continue; /* نفس المكان: لا تنقل */
      if (!a.at || !b.at) {
        d.skipped++;
        continue;
      }
      const km = directKm(a.at, b.at) * ASSUME.roadFactor;
      known = true;
      d.km += km;
      if (km <= ASSUME.walkKm) {
        d.walks++;
        continue;
      }
      d.rides++;
      const c = rideCost(km, mode, ctx.travelers);
      d.cost = c === null || d.cost === null ? null : d.cost + c;
    }
    if (!known) d.cost = null;
    else if (d.cost !== null) d.cost = Math.round(d.cost);
    days.push(d);
  }

  const priced = days.filter((d) => d.cost !== null);
  const sum = (f: (d: DayTransport) => number) =>
    days.reduce((s, d) => s + f(d), 0);
  return {
    mode,
    modeFromData: m.mode !== null,
    days,
    km: sum((d) => d.km),
    rides: sum((d) => d.rides),
    walks: sum((d) => d.walks),
    skipped: sum((d) => d.skipped),
    cost: priced.length > 0 ? priced.reduce((s, d) => s + d.cost!, 0) : null,
  };
}

/* ==============================================================
   الدالة المركزية للميزانية — كل أرقام الواجهة تأتي من هنا فقط
   ============================================================== */

function computeBudget(
  m: TripModel,
  ctx: TripContext,
  hotelIdx: number,
  stops: Stop[],
  transport: TransportSummary
): Budget {
  const people = ctx.travelers;
  const perHead = people > 1 ? ` × ${people}` : "";

  /* ---------- الإقامة ---------- */
  const hotelItems: CostItem[] = [];
  const hotel = m.hotels[hotelIdx] ?? null;
  if (hotel) {
    const { ppn, exact } = hotelRate(m, hotelIdx);
    const useBackend =
      hotelIdx === m.baseHotelIdx && m.backend.hotelCost !== null;
    const amount = useBackend
      ? m.backend.hotelCost
      : m.nights === 0
        ? 0
        : ppn !== null
          ? ppn * m.nights
          : null;
    hotelItems.push({
      label: nameText(hotel),
      amount,
      basis: amount === null ? "unknown" : useBackend || exact ? "confirmed" : "estimated",
      note:
        amount === null
          ? tr("سعر الليلة غير متوفر", "Nightly price not available")
          : m.nights === 0
            ? tr("رحلة بلا مبيت", "No overnight stay")
            : ppn !== null
              ? tr(
                  `${fmt(ppn)} ريال × ${m.nights} (عدد الليالي)، غرفة واحدة`,
                  `SAR ${fmt(ppn)} × ${m.nights} nights, one room`
                )
              : tr(`${nightsText(m.nights)}، غرفة واحدة`, `${nightsText(m.nights)}, one room`),
    });
  } else if (m.nights > 0) {
    hotelItems.push({
      label: tr("الإقامة", "Accommodation"),
      amount: null,
      basis: "unknown",
      note: tr("لا يوجد فندق في النتيجة", "No hotel in the results"),
    });
  }

  /*
    إذا أعاد الـ Backend إجماليًا للبند، نستخدم متوسطه للمحطات الأصلية التي بلا
    سعر فقط. المحطة المستبدلة لا ترث سعرًا قديمًا.
  */
  const averageOf = (group: "restaurant" | "place", cost: number | null) => {
    let count = 0;
    for (let d = 1; d <= m.days; d++) {
      count += objList(m.schedule[`Day ${d}`]).filter(
        (it) => (isMeal(it) ? "restaurant" : "place") === group
      ).length;
    }
    return cost !== null && count > 0 ? cost / count : null;
  };

  const visitItems = (
    group: "restaurant" | "place",
    backendCost: number | null,
    price: (it: Item) => Cost
  ): CostItem[] => {
    const list = stops.filter((s) => s.group === group);
    if (list.length === 0) {
      if (m.hasSchedule) return [];
      return [
        backendCost !== null
          ? {
              label: tr("إجمالي من النظام", "System total"),
              amount: backendCost * people,
              basis: "estimated",
              note: tr(`تقدير النظام للفرد${perHead}`, `System estimate per person${perHead}`),
            }
          : {
              label: tr("لا توجد محطات في الجدول", "No stops in the schedule"),
              amount: null,
              basis: "unknown",
              note: tr("غير متوفر", "Not available"),
            },
      ];
    }
    const average = averageOf(group, backendCost);
    return list.map((s) => {
      const label = `${tr("اليوم", "Day")} ${s.day}: ${
        s.status === "empty" ? tr("وجبة لم تُحدد", "Meal not set") : nameText(s.item)
      }`;
      let c = price(s.item);
      if (c.amount === null && s.status === "original" && average !== null) {
        c = {
          amount: average,
          basis: "estimated",
          note: tr("متوسط من إجمالي النظام", "Average of the system total"),
        };
      }
      return {
        label,
        amount: c.amount === null ? null : c.amount * people,
        basis: c.basis,
        note: c.amount ? `${c.note}: ${fmt(c.amount)}${perHead}` : c.note,
      };
    });
  };

  const foodItems = visitItems("restaurant", m.backend.food, mealPrice);
  const activityItems = visitItems("place", m.backend.activities, ticketPrice);

  /* ---------- التنقل ---------- */
  const transportItems: CostItem[] = [];
  const untouched =
    hotelIdx === m.baseHotelIdx && !stops.some((s) => s.status === "user");
  if (transport.cost !== null) {
    transport.days.forEach((d) => {
      if (d.cost !== null) {
        transportItems.push({
          label: `${tr("اليوم", "Day")} ${d.day}`,
          amount: d.cost,
          basis: "estimated",
          note: tr(`${kmText(d.km)} تقريبًا`, `about ${kmText(d.km)}`),
        });
      }
    });
    if (transport.skipped > 0) {
      transportItems.push({
        label: tr(
          `تنقلات بلا إحداثيات (${transport.skipped})`,
          `Trips without coordinates (${transport.skipped})`
        ),
        amount: null,
        basis: "unknown",
        note: tr("غير محتسبة", "Not counted"),
      });
    }
  } else if (m.backend.transport !== null && untouched) {
    transportItems.push({
      label: tr("تقدير النظام", "System estimate"),
      amount: m.backend.transport,
      basis: "estimated",
      note: tr("لا إحداثيات كافية لحسابه حسب المسافة", "Not enough coordinates to calculate by distance"),
    });
  } else if (transport.days.length > 0 || !m.hasSchedule) {
    transportItems.push({
      label: tr("التنقل", "Transport"),
      amount: null,
      basis: "unknown",
      note:
        transport.mode === "bus"
          ? tr("تعرفة الحافلة غير متوفرة", "Bus fare not available")
          : tr("لا إحداثيات كافية", "Not enough coordinates"),
    });
  }

  const line = (
    key: BudgetLine["key"],
    label: string,
    icon: IconName,
    color: string,
    items: CostItem[]
  ): BudgetLine => {
    const sum = (b: Basis) =>
      items.reduce((s, i) => s + (i.basis === b ? (i.amount ?? 0) : 0), 0);
    const unknown = items.filter((i) => i.amount === null).length;
    return {
      key,
      label,
      icon,
      color,
      items,
      confirmed: sum("confirmed"),
      estimated: sum("estimated"),
      unknown,
      total:
        items.length > 0 && unknown === items.length
          ? null
          : sum("confirmed") + sum("estimated"),
    };
  };

  const lines = [
    line("hotel", tr("الإقامة", "Accommodation"), "hotel", KIND_META.hotel.color, hotelItems),
    line("food", tr("المطاعم", "Restaurants"), "restaurant", KIND_META.restaurant.color, foodItems),
    line("activities", tr("الأنشطة والمعالم", "Activities & sights"), "landmark", KIND_META.activity.color, activityItems),
    line("transport", tr("التنقل", "Transport"), "car", "#8A9A5B", transportItems),
  ];
  const total = lines.every((l) => l.total === null)
    ? null
    : lines.reduce((s, l) => s + (l.total ?? 0), 0);
  const limit = ctx.budget > 0 ? ctx.budget : m.backend.limit;

  return {
    lines,
    confirmed: lines.reduce((s, l) => s + l.confirmed, 0),
    estimated: lines.reduce((s, l) => s + l.estimated, 0),
    unknown: lines.reduce((s, l) => s + l.unknown, 0),
    total,
    limit,
    remaining: limit !== null && total !== null ? limit - total : null,
  };
}

/* كل ما تعرضه الواجهة يُشتق من هذه الدالة: نفس المدخلات = نفس النتيجة */
function buildPlan(
  m: TripModel,
  ctx: TripContext,
  hotelIdx: number,
  overrides: Record<string, Item>
): Plan {
  const idx = Math.max(0, Math.min(hotelIdx, m.hotels.length - 1));
  const hotel = m.hotels[idx] ?? null;
  const allStops = resolveStops(m, overrides);
  const stops: Record<number, Stop[]> = {};
  allStops.forEach((s) => (stops[s.day] ??= []).push(s));
  const transport = computeTransport(m, allStops, hotel, ctx);
  return {
    hotel,
    hotelIdx: idx,
    stops,
    allStops,
    transport,
    budget: computeBudget(m, ctx, idx, allStops, transport),
  };
}

/* ==============================================================
   التخزين المحلي — كل العمليات محمية من الأخطاء
   ============================================================== */

function readStore(key: string): unknown {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

function writeStore(key: string, value: unknown): boolean {
  try {
    if (value === null) localStorage.removeItem(key);
    else localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch {
    return false;
  }
}

const cleanCount = (v: unknown, fallback: number) => {
  const n = Math.round(Number(v));
  return Number.isFinite(n) && n >= 1 ? n : fallback;
};

function normalizeSaved(o: unknown): SavedTrip | null {
  if (!isObj(o) || typeof o.id !== "string" || typeof o.savedAt !== "number") {
    return null;
  }
  if (!isObj(o.trip) || typeof o.form?.city !== "string") return null;
  return {
    id: o.id,
    savedAt: o.savedAt,
    rev: typeof o.rev === "number" ? o.rev : 1,
    form: {
      city: o.form.city,
      days: cleanCount(o.form.days, 1),
      budget: Number(o.form.budget) || 0,
      travelers: cleanCount(o.form.travelers, 1),
      transport: o.form.transport === "car" ? "car" : "taxi",
    },
    trip: o.trip,
    hotelIdx: typeof o.hotelIdx === "number" ? o.hotelIdx : 0,
    overrides: isObj(o.overrides) ? o.overrides : {},
  };
}

function readSaved(): SavedTrip[] {
  const v = readStore(STORAGE_KEY);
  return Array.isArray(v)
    ? v.map(normalizeSaved).filter((s): s is SavedTrip => s !== null)
    : [];
}

function readProfile(): Profile | null {
  const o = readStore(PROFILE_KEY);
  if (!isObj(o)) return null;
  const d = DEFAULT_PROFILE;
  return {
    name: typeof o.name === "string" ? o.name.slice(0, 60) : d.name,
    travelers: cleanCount(o.travelers, d.travelers),
    interests: Array.isArray(o.interests)
      ? INTEREST_KINDS.filter((k) => o.interests.includes(k))
      : d.interests,
    hotelPriority:
      PRIORITIES.includes(o.hotelPriority)
        ? (o.hotelPriority as HotelPriority)
        : d.hotelPriority,
    transport: o.transport === "car" ? "car" : "taxi",
    city: typeof o.city === "string" && o.city.trim() ? o.city : d.city,
    days: cleanCount(o.days, d.days),
    budget: cleanCount(o.budget, d.budget),
  };
}

/* ==============================================================
   إسقاط الخريطة (Slippy map بدون أي مكتبة)
   ============================================================== */

const TILE = 256;

const worldX = (lng: number, z: number) =>
  ((lng + 180) / 360) * Math.pow(2, z) * TILE;

const worldY = (lat: number, z: number) => {
  const s = Math.min(
    Math.max(Math.sin((lat * Math.PI) / 180), -0.9999),
    0.9999
  );
  return (
    (0.5 - Math.log((1 + s) / (1 - s)) / (4 * Math.PI)) *
    Math.pow(2, z) *
    TILE
  );
};

type MapView = { z: number; x: number; y: number };

function fitView(pts: Coords[], w: number, h: number): MapView | null {
  if (pts.length === 0 || w <= 0 || h <= 0) return null;
  if (pts.length === 1) {
    return { z: 15, x: worldX(pts[0].lng, 15), y: worldY(pts[0].lat, 15) };
  }
  for (let z = 17; z >= 2; z--) {
    const xs = pts.map((p) => worldX(p.lng, z));
    const ys = pts.map((p) => worldY(p.lat, z));
    const minX = Math.min(...xs);
    const maxX = Math.max(...xs);
    const minY = Math.min(...ys);
    const maxY = Math.max(...ys);
    if (z === 2 || (maxX - minX <= w - 110 && maxY - minY <= h - 130)) {
      return { z, x: (minX + maxX) / 2, y: (minY + maxY) / 2 };
    }
  }
  return null;
}

/* ==============================================================
   مكوّنات صغيرة
   ============================================================== */

const focusRing =
  "focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#0F3D2E]/20";

const btnPrimary = `inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#0F3D2E] px-4 py-2 text-sm font-medium text-white transition hover:bg-[#0B2E22] disabled:cursor-not-allowed disabled:opacity-50 ${focusRing}`;

const btnGhost = `inline-flex items-center justify-center gap-1.5 rounded-xl border border-[#D5DED7] bg-white px-4 py-2 text-sm font-medium text-[#14201A] transition hover:border-[#0F3D2E] disabled:cursor-not-allowed disabled:opacity-50 ${focusRing}`;

const btnSmall = `inline-flex items-center justify-center gap-1.5 rounded-lg border border-[#D5DED7] bg-white px-3 py-1.5 text-xs font-medium text-[#14201A] transition hover:border-[#0F3D2E] ${focusRing}`;

const btnOnDark =
  "inline-flex items-center gap-1.5 rounded-xl bg-white/15 px-4 py-2 text-sm font-medium transition hover:bg-white/25 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-white/30";

const inputClass =
  "w-full rounded-xl border border-[#D5DED7] bg-white px-4 py-3 text-[#14201A] outline-none transition focus:border-[#0F3D2E] focus:ring-4 focus:ring-[#0F3D2E]/10";

const selectClass = `${inputClass} h-[50px]`;

const cardClass = "rounded-3xl border border-[#D5DED7] bg-white";
const mutedNote = "text-xs leading-6 text-[#5D6C62]";
const warnNote =
  "rounded-2xl border border-[#E8D6AE] bg-[#FBF5E6] p-4 text-sm leading-7 text-[#7A5A1C]";

function Chip({ cls, children }: { cls: string; children: ReactNode }) {
  return (
    <span
      className={`inline-flex items-center gap-1 whitespace-nowrap rounded-full px-2.5 py-0.5 text-[11px] font-medium ${cls}`}
    >
      {children}
    </span>
  );
}

function KindBadge({ kind }: { kind: Kind }) {
  const m = KIND_META[kind];
  return (
    <span
      className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-3 py-1 text-xs font-medium"
      style={{ background: m.soft, color: m.color }}
    >
      <Icon name={m.icon} />
      {m.label}
    </span>
  );
}

function Rating({ item }: { item: Item }) {
  const r = ratingOf(item);
  return r !== null ? (
    <span className="inline-flex items-center gap-1 text-[#8A6420]">
      <Icon name="star" />
      {r}
    </span>
  ) : (
    <span className="text-[#6F7D74]">{tr("بدون تقييم", "No rating")}</span>
  );
}

/* الاسم الأصلي وبجانبه الترجمة بخط أخف */
function Name({
  item,
  fallback,
  className = "",
}: {
  item: Item | null | undefined;
  fallback?: string;
  className?: string;
}) {
  const n = nameParts(item, fallback);
  return (
    <span data-testid="item-name" className={className}>
      {/* كل جزء كتلة مستقلة حتى لا تتداخل الكلمات العربية والإنجليزية عند الالتفاف */}
      <bdi className="inline-block">{n.original}</bdi>
      {n.translation && (
        <span className="ms-1.5 inline-block text-[0.85em] font-normal text-[#5D6C62]">
          · <bdi>{n.translation}</bdi>
        </span>
      )}
    </span>
  );
}

function SafeImage({
  src,
  alt,
  kind,
  className,
}: {
  src: string | null;
  alt: string;
  kind: Kind;
  className: string;
}) {
  const [failedSrc, setFailedSrc] = useState<string | null>(null);

  if (!src || failedSrc === src) {
    return (
      <div
        aria-hidden="true"
        className={`${className} grid place-items-center`}
        style={{
          background: KIND_META[kind].soft,
          color: KIND_META[kind].color,
        }}
      >
        <Icon name={KIND_META[kind].icon} className="h-9 w-9" />
      </div>
    );
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt={alt}
      loading="lazy"
      decoding="async"
      referrerPolicy="no-referrer"
      onError={() => setFailedSrc(src)}
      className={`${className} object-cover`}
    />
  );
}

/* الحقول الإضافية المعروفة فقط، بأسماء عربية */
const DETAIL_LABELS: Record<string, [string, string]> = {
  phone: ["الهاتف", "Phone"],
  phone_number: ["الهاتف", "Phone"],
  opening_hours: ["ساعات العمل", "Opening hours"],
  hours: ["ساعات العمل", "Opening hours"],
  duration: ["المدة", "Duration"],
  reviews: ["عدد التقييمات", "Reviews"],
  reviews_count: ["عدد التقييمات", "Reviews"],
  user_ratings_total: ["عدد التقييمات", "Reviews"],
  review_count: ["عدد التقييمات", "Reviews"],
  stars: ["عدد النجوم", "Stars"],
  amenities: ["المرافق", "Amenities"],
  distance: ["المسافة", "Distance"],
};

function ItemDetails({ item, priceNote }: { item: Item; priceNote?: string }) {
  const link = pickUrl(item, FIELDS.link);
  const rows: [string, string][] = [];
  if (priceNote) rows.push([tr("السعر", "Price"), priceNote]);
  for (const [k, [ar, en]] of Object.entries(DETAIL_LABELS)) {
    const label = tr(ar, en);
    if (rows.some((row) => row[0] === label)) continue;
    const v = item[k];
    const text = Array.isArray(v)
      ? v.filter((x) => typeof x === "string").join(tr("، ", ", "))
      : typeof v === "string" || typeof v === "number"
        ? String(v)
        : "";
    if (text) rows.push([label, text.slice(0, 200)]);
  }
  const description = pickString(item, FIELDS.description);

  return (
    <div className="mt-3 space-y-2 rounded-xl bg-[#F2F5F1] p-3 text-xs leading-6">
      {description && <p dir="auto">{description}</p>}
      {rows.length > 0 && (
        <dl className="space-y-1">
          {rows.map(([label, v]) => (
            <div key={label} className="flex gap-2">
              <dt className="shrink-0 text-[#5D6C62]">{label}:</dt>
              <dd dir="auto" className="min-w-0 break-words text-[#14201A]">
                {v}
              </dd>
            </div>
          ))}
        </dl>
      )}
      {link && (
        <a
          href={link}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 font-semibold text-[#0F3D2E] underline"
        >
          {tr("فتح الرابط", "Open link")} <Icon name="external" className="h-3.5 w-3.5" />
        </a>
      )}
      {!description && rows.length === 0 && !link && (
        <p className="text-[#5D6C62]">{tr("لا توجد تفاصيل إضافية في بيانات هذا الخيار.", "No extra details in this option's data.")}</p>
      )}
    </div>
  );
}

function OptionCard({
  group,
  kind,
  item,
  price,
  priceNote,
  meta,
  badge,
  selected,
  expanded,
  onToggle,
  children,
}: {
  group: Group;
  kind: Kind;
  item: Item;
  price: string | null;
  priceNote?: string;
  meta?: ReactNode;
  badge?: string;
  selected?: boolean;
  expanded: boolean;
  onToggle: () => void;
  children?: ReactNode;
}) {
  const name = nameText(item);
  const description = pickString(item, FIELDS.description);
  const cuisine = group === "restaurant" ? cuisineOf(item) : null;

  return (
    <article
      data-testid={`card-${group}`}
      className={`flex flex-col overflow-hidden rounded-2xl border bg-white transition hover:shadow-lg hover:shadow-[#0F3D2E]/5 ${
        selected
          ? "border-[#0F3D2E] ring-2 ring-[#0F3D2E]/15"
          : "border-[#D5DED7]"
      }`}
    >
      <div className="relative">
        <SafeImage
          src={pickUrl(item, FIELDS.image)}
          alt={name}
          kind={kind}
          className="h-36 w-full"
        />
        {badge && (
          <span className="absolute start-3 top-3 inline-flex items-center gap-1 rounded-full bg-white/95 px-3 py-1 text-xs font-semibold text-[#0F3D2E] shadow">
            <Icon name="check" className="h-3.5 w-3.5" />
            {badge}
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col p-4">
        <div className="flex items-start justify-between gap-2">
          <h4 className="min-w-0 font-semibold leading-7">
            <Name item={item} />
          </h4>
          {cuisine && <Chip cls="mt-1 bg-[#F7EDDA] text-[#7A5A1C]">{cuisine}</Chip>}
        </div>

        <p className="mt-1 flex gap-1 text-sm text-[#5D6C62]">
          <Icon name="pin" className="mt-1 h-4 w-4" />
          <span dir="auto" className="min-w-0 break-words">
            {hasVal(item.address) ? String(item.address) : tr("العنوان غير متوفر", "Address not available")}
          </span>
        </p>

        {description && !expanded && (
          <p dir="auto" className="mt-2 line-clamp-2 text-sm leading-6 text-[#3B4A41]">
            {description}
          </p>
        )}

        <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm">
          <Rating item={item} />
          {price ? (
            <span className="font-semibold text-[#0F3D2E]">{price}</span>
          ) : (
            <span className="text-[#6F7D74]">{tr("السعر غير متوفر", "Price not available")}</span>
          )}
        </div>

        {meta && <div className="mt-2 space-y-1 text-xs leading-6 text-[#5D6C62]">{meta}</div>}

        {expanded && <ItemDetails item={item} priceNote={priceNote} />}

        <div className="mt-auto flex flex-wrap gap-2 pt-4">
          {children}
          <button type="button" onClick={onToggle} className={btnSmall}>
            {expanded ? tr("إخفاء التفاصيل", "Hide details") : tr("عرض التفاصيل", "Show details")}
          </button>
        </div>
      </div>
    </article>
  );
}

/* ==============================================================
   الخريطة التفاعلية
   ============================================================== */

function TripMap({
  points,
  linePoints,
  selectedKey,
  focusId,
  onSelect,
}: {
  points: MapPoint[];
  linePoints: Coords[];
  selectedKey: string | null;
  /* يزيد مع كل ضغطة «على الخريطة» لإعادة التركيز على الموقع */
  focusId: number;
  onSelect: (k: string | null) => void;
}) {
  const boxRef = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState({ w: 0, h: 0 });
  const [moved, setMoved] = useState<{ sig: string; view: MapView } | null>(null);
  const [seenFocus, setSeenFocus] = useState(0);
  const drag = useRef<{
    sx: number;
    sy: number;
    vx: number;
    vy: number;
    moved: boolean;
  } | null>(null);

  useEffect(() => {
    const el = boxRef.current;
    if (!el) return;
    const update = () => setSize({ w: el.clientWidth, h: el.clientHeight });
    if (typeof ResizeObserver === "undefined") {
      const t = setTimeout(update, 0);
      return () => clearTimeout(t);
    }
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  /* تغيّر المواقع المعروضة يعيد ضبط الخريطة تلقائيًا */
  const sig = points.map((p) => p.key).join("§");
  const view =
    moved && moved.sig === sig ? moved.view : fitView(points, size.w, size.h);
  const setView = (v: MapView) => setMoved({ sig, view: v });

  if (focusId !== seenFocus) {
    setSeenFocus(focusId);
    const p = points.find((x) => x.key === selectedKey);
    if (p) {
      const z = Math.max(view?.z ?? 14, 14);
      setMoved({ sig, view: { z, x: worldX(p.lng, z), y: worldY(p.lat, z) } });
    }
  }

  const zoomBy = (d: number) => {
    if (!view) return;
    const z = Math.min(18, Math.max(2, view.z + d));
    const f = Math.pow(2, z - view.z);
    setView({ z, x: view.x * f, y: view.y * f });
  };

  const onPointerDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (!view) return;
    drag.current = {
      sx: e.clientX,
      sy: e.clientY,
      vx: view.x,
      vy: view.y,
      moved: false,
    };
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const onPointerMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    if (!d || !view) return;
    const dx = e.clientX - d.sx;
    const dy = e.clientY - d.sy;
    if (Math.abs(dx) + Math.abs(dy) > 4) d.moved = true;
    if (d.moved) setView({ z: view.z, x: d.vx - dx, y: d.vy - dy });
  };

  const onPointerUp = () => {
    const d = drag.current;
    drag.current = null;
    if (d && !d.moved) onSelect(null);
  };

  const tiles: ReactNode[] = [];
  const markers: ReactNode[] = [];
  let line: ReactNode = null;

  if (view && size.w > 0) {
    const left = view.x - size.w / 2;
    const top = view.y - size.h / 2;
    const n = Math.pow(2, view.z);
    const tx1 = Math.floor((left + size.w) / TILE);
    const ty1 = Math.min(n - 1, Math.floor((top + size.h) / TILE));

    for (let ty = Math.max(0, Math.floor(top / TILE)); ty <= ty1; ty++) {
      for (let tx = Math.floor(left / TILE); tx <= tx1; tx++) {
        const wx = ((tx % n) + n) % n;
        tiles.push(
          // eslint-disable-next-line @next/next/no-img-element
          <img
            key={`${view.z}/${tx}/${ty}`}
            src={`https://tile.openstreetmap.org/${view.z}/${wx}/${ty}.png`}
            alt=""
            draggable={false}
            decoding="async"
            onLoad={(e) => (e.currentTarget.style.opacity = "1")}
            onError={(e) => (e.currentTarget.style.opacity = "0")}
            className="pointer-events-none absolute max-w-none select-none"
            style={{
              left: tx * TILE - left,
              top: ty * TILE - top,
              width: TILE,
              height: TILE,
            }}
          />
        );
      }
    }

    points.forEach((p) => {
      const px = worldX(p.lng, view.z) - left;
      const py = worldY(p.lat, view.z) - top;
      if (px < -40 || py < -40 || px > size.w + 40 || py > size.h + 40) return;
      const meta = KIND_META[p.kind];
      const active = p.key === selectedKey;
      const big = active || p.isSelectedHotel;
      markers.push(
        <button
          key={p.key}
          type="button"
          data-kind={p.kind}
          aria-label={`${meta.label}: ${nameText(p.item)}`}
          onPointerDown={(e) => e.stopPropagation()}
          onClick={(e) => {
            e.stopPropagation();
            onSelect(p.key);
          }}
          className="absolute rounded-full focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#0F3D2E]/40"
          style={{
            left: px,
            top: py,
            transform: "translate(-50%,-50%)",
            zIndex: active ? 30 : p.isSelectedHotel ? 20 : p.isAlternative ? 5 : 10,
            opacity: p.isAlternative && !active ? 0.65 : 1,
          }}
        >
          <span
            className={`grid place-items-center rounded-full border-2 border-white text-white shadow-lg ${
              big
                ? "h-11 w-11 ring-4 ring-white/70"
                : p.isAlternative
                  ? "h-7 w-7"
                  : "h-9 w-9"
            }`}
            style={{ background: meta.color }}
          >
            <Icon
              name={meta.icon}
              className={big ? "h-6 w-6" : p.isAlternative ? "h-4 w-4" : "h-5 w-5"}
            />
          </span>
        </button>
      );
    });

    if (linePoints.length >= 2) {
      line = (
        <svg
          className="pointer-events-none absolute inset-0"
          width={size.w}
          height={size.h}
          aria-hidden="true"
        >
          <polyline
            points={linePoints
              .map(
                (p) =>
                  `${worldX(p.lng, view.z) - left},${worldY(p.lat, view.z) - top}`
              )
              .join(" ")}
            fill="none"
            stroke="#0F3D2E"
            strokeWidth={3}
            strokeDasharray="8 7"
            strokeLinecap="round"
            strokeLinejoin="round"
            opacity={0.75}
          />
        </svg>
      );
    }
  }

  const sel = points.find((p) => p.key === selectedKey) ?? null;
  const ctrl = `grid h-9 w-9 place-items-center rounded-lg bg-white shadow hover:bg-[#F2F5F1] ${focusRing}`;

  return (
    <div
      ref={boxRef}
      dir="ltr"
      role="application"
      aria-label={tr("خريطة تفاعلية للرحلة", "Interactive trip map")}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={() => {
        drag.current = null;
      }}
      className="relative isolate h-[380px] w-full cursor-grab touch-none select-none overflow-hidden rounded-2xl bg-[#DDE6DF] active:cursor-grabbing md:h-[500px]"
    >
      {tiles}
      {line}
      {markers}

      <div
        className="absolute left-3 top-3 z-40 flex flex-col gap-2"
        onPointerDown={(e) => e.stopPropagation()}
        onPointerUp={(e) => e.stopPropagation()}
      >
        <button type="button" aria-label={tr("تكبير", "Zoom in")} onClick={() => zoomBy(1)} className={ctrl}>
          <Icon name="plus" className="h-5 w-5" />
        </button>
        <button type="button" aria-label={tr("تصغير", "Zoom out")} onClick={() => zoomBy(-1)} className={ctrl}>
          <Icon name="minus" className="h-5 w-5" />
        </button>
        <button
          type="button"
          aria-label={tr("ضبط الخريطة على كل المواقع", "Fit map to all places")}
          onClick={() => setMoved(null)}
          className={ctrl}
        >
          <Icon name="fit" className="h-5 w-5" />
        </button>
      </div>

      {sel && (
        <div
          dir={LANG === "ar" ? "rtl" : "ltr"}
          onPointerDown={(e) => e.stopPropagation()}
          className="absolute inset-x-3 bottom-8 z-40 rounded-2xl border border-[#D5DED7] bg-white p-3 shadow-xl sm:inset-x-auto sm:right-3 sm:w-80"
        >
          <div className="flex gap-3">
            <SafeImage
              src={pickUrl(sel.item, FIELDS.image)}
              alt={nameText(sel.item)}
              kind={sel.kind}
              className="h-16 w-16 shrink-0 rounded-xl"
            />
            <div className="min-w-0 flex-1">
              <KindBadge kind={sel.kind} />
              <h4 className="mt-1 truncate text-sm font-semibold">
                <Name item={sel.item} />
              </h4>
              <p className="mt-0.5 text-xs">
                <Rating item={sel.item} />
              </p>
            </div>
            <button
              type="button"
              aria-label={tr("إغلاق", "Close")}
              onClick={() => onSelect(null)}
              className="grid h-7 w-7 shrink-0 place-items-center rounded-full text-[#5D6C62] hover:bg-[#F2F5F1]"
            >
              <Icon name="close" />
            </button>
          </div>
          {hasVal(sel.item.address) && (
            <p dir="auto" className="mt-2 text-xs text-[#5D6C62]">
              {String(sel.item.address)}
            </p>
          )}
          <p className="mt-1 text-xs text-[#4A5A50]">
            {sel.isSelectedHotel
              ? tr("الفندق المختار", "Selected hotel")
              : sel.days.length > 0
                ? tr(
                  `في الجدول: اليوم ${sel.days.join("، ")}`,
                  `In schedule: day ${sel.days.join(", ")}`
                )
                : tr("خيار بديل غير موجود في الجدول", "Alternative, not in the schedule")}
          </p>
        </div>
      )}

      <div className="absolute bottom-1 left-1 z-40 rounded bg-white/85 px-2 py-0.5 text-[10px] text-[#4A5A50]">
        ©{" "}
        <a
          href="https://www.openstreetmap.org/copyright"
          target="_blank"
          rel="noopener noreferrer"
          onPointerDown={(e) => e.stopPropagation()}
          className="underline"
        >
          OpenStreetMap contributors
        </a>
      </div>
    </div>
  );
}

/* ==============================================================
   ملخص الميزانية
   ============================================================== */

function BudgetPanel({ budget, people }: { budget: Budget; people: number }) {
  const { lines, total, limit, remaining, unknown } = budget;
  const over = remaining !== null && remaining < 0;
  const scale = Math.max(limit ?? 0, total ?? 0);

  return (
    <div className={`${cardClass} p-6`} data-testid="budget-panel">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h3 className={`${headFont()} font-bold`}>
            {tr("ملخص الميزانية", "Budget summary")}
          </h3>
          <p className="mt-1 text-xs text-[#5D6C62]">
            {tr("عدد المسافرين", "Travelers")}: {people}
          </p>
        </div>
        <span className="grid h-10 w-10 place-items-center rounded-xl bg-[#E6EEE8] text-[#0F3D2E]">
          <Icon name="wallet" className="h-5 w-5" />
        </span>
      </div>

      <div
        className={`mt-5 rounded-2xl p-5 text-white ${over ? "bg-[#B3261E]" : "bg-[#0F3D2E]"}`}
      >
        <p className="text-sm text-white/80">
          {unknown > 0
            ? tr("إجمالي البنود المعروفة", "Total of known items")
            : tr("الإجمالي المقدّر", "Estimated total")}
        </p>
        <p
          data-testid="budget-total"
          className={`${headFont()} mt-1 text-2xl font-bold`}
        >
          {money(total)}
        </p>
        <div className="mt-3 flex flex-wrap justify-between gap-2 border-t border-white/20 pt-3 text-sm">
          <span>
            {tr("ميزانيتك", "Your budget")}: {money(limit)}
          </span>
          <span data-testid="budget-remaining">
            {remaining === null
              ? tr("المتبقي غير متوفر", "Remaining N/A")
              : over
                ? tr(`تجاوز بـ ${money(-remaining)}`, `Over by ${money(-remaining)}`)
                : tr(`المتبقي ${money(remaining)}`, `Remaining ${money(remaining)}`)}
          </span>
        </div>
        {unknown > 0 && (
          <p className="mt-2 text-xs leading-6 text-white/85">
            {tr(
              `الإجمالي لا يشمل ${plural(unknown, "بندًا واحدًا", "بندين", "بنود", "بندًا")} بلا سعر، فالتكلفة الفعلية قد تكون أعلى.`,
              `The total excludes ${plural(unknown, "", "", "", "", ["item", "items"])} without a price, so the real cost may be higher.`
            )}
          </p>
        )}
      </div>

      {total !== null && total > 0 && (
        <div
          className="mt-4 flex h-3 overflow-hidden rounded-full bg-[#E3E9E5]"
          role="img"
          aria-label={tr("توزيع التكلفة حسب البند", "Cost breakdown by category")}
        >
          {lines
            .filter((l) => (l.total ?? 0) > 0)
            .map((l) => (
              <div
                key={l.key}
                title={`${l.label}: ${money(l.total)}`}
                style={{
                  width: `${((l.total as number) / scale) * 100}%`,
                  background: l.color,
                }}
              />
            ))}
        </div>
      )}

      <div className="mt-5 space-y-2">
        {lines
          .filter((l) => l.items.length > 0)
          .map((l) => (
            <details key={l.key} className="group rounded-2xl bg-[#F7F9F7]">
              <summary
                className={`flex cursor-pointer list-none items-center gap-3 rounded-2xl p-3 [&::-webkit-details-marker]:hidden ${focusRing}`}
              >
                <span
                  className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-white"
                  style={{ color: l.color }}
                >
                  <Icon name={l.icon} className="h-5 w-5" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block font-semibold">{l.label}</span>
                  <span className="mt-0.5 flex flex-wrap gap-1">
                    {l.items.some((i) => i.basis === "confirmed") && (
                      <Chip cls={BASIS_META.confirmed.cls}>
                        {BASIS_META.confirmed.label}
                      </Chip>
                    )}
                    {l.items.some((i) => i.basis === "estimated") && (
                      <Chip cls={BASIS_META.estimated.cls}>
                        {BASIS_META.estimated.label}
                      </Chip>
                    )}
                    {l.unknown > 0 && (
                      <Chip cls={BASIS_META.unknown.cls}>{l.unknown} {tr("بلا سعر", "unpriced")}</Chip>
                    )}
                  </span>
                </span>
                <span
                  data-testid={`budget-${l.key}`}
                  className={`whitespace-nowrap font-bold ${
                    l.total === null ? "text-sm text-[#6F7D74]" : "text-[#0F3D2E]"
                  }`}
                >
                  {money(l.total)}
                </span>
                <Icon
                  name="chevron"
                  className="h-4 w-4 text-[#5D6C62] transition group-open:rotate-180"
                />
              </summary>
              <ul className="space-y-2 border-t border-[#E4EAE5] p-3 text-xs">
                {l.items.map((i, n) => (
                  <li key={n} className="flex items-start justify-between gap-3">
                    <span className="min-w-0">
                      <span className="block font-medium">{i.label}</span>
                      <span className="text-[#5D6C62]">{i.note}</span>
                    </span>
                    <span className="whitespace-nowrap font-semibold">
                      {i.amount === null
                        ? tr("غير متوفر", "N/A")
                        : `${i.basis === "estimated" && i.amount > 0 ? "≈ " : ""}${money(i.amount)}`}
                    </span>
                  </li>
                ))}
              </ul>
            </details>
          ))}
      </div>

      <dl className="mt-4 grid grid-cols-3 gap-2 text-center text-xs">
        {[
          { l: BASIS_META.confirmed.label, v: money(budget.confirmed), c: BASIS_META.confirmed.cls },
          { l: BASIS_META.estimated.label, v: money(budget.estimated), c: BASIS_META.estimated.cls },
          { l: tr("بلا سعر", "Unpriced"), v: String(unknown), c: BASIS_META.unknown.cls },
        ].map((x) => (
          <div key={x.l} className={`rounded-xl p-2 ${x.c}`}>
            <dt>{x.l}</dt>
            <dd className="mt-0.5 font-bold">{x.v}</dd>
          </div>
        ))}
      </dl>

      <p className={`mt-3 ${mutedNote}`}>
        {tr(
          "الإقامة محسوبة لغرفة واحدة، ولا تشمل الميزانية تكلفة الوصول إلى المدينة والمغادرة منها.",
          "Accommodation is for one room. The budget excludes travel to and from the city."
        )}
      </p>
    </div>
  );
}

/* ==============================================================
   مساعد درب طيب (شات بوت)
   يرسل المحادثة إلى /api/chat/ في الـ Backend، وهو الذي يبحث في
   الإنترنت ويرد بلغة المستخدم. لا توجد أي مفاتيح في هذا الملف.
   ============================================================== */

type ChatSource = { title: string; url: string };
type ChatMsg = {
  role: "user" | "assistant";
  content: string;
  sources?: ChatSource[];
};

const CHAT_URL = API_URL.replace(/\/api\/trips\/?$/, "/api/chat/");
const CHAT_HISTORY = 12;

const safeHref = (url: string) => {
  try {
    const u = new URL(url);
    return u.protocol === "https:" || u.protocol === "http:" ? u.href : null;
  } catch {
    return null;
  }
};

const hostOf = (url: string) => {
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return url;
  }
};

/* Markdown مبسّط وآمن: روابط، **عريض**، قوائم، فقرات — بدون HTML خام */
function inlineMd(text: string, keyBase: string): ReactNode[] {
  const out: ReactNode[] = [];
  const rx = /\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)|\*\*([^*]+)\*\*|(https?:\/\/[^\s)]+)/g;
  let last = 0;
  let m: RegExpExecArray | null;
  let i = 0;
  while ((m = rx.exec(text)) !== null) {
    if (m.index > last) out.push(text.slice(last, m.index));
    const key = `${keyBase}-${i++}`;
    if (m[3]) {
      out.push(<strong key={key}>{m[3]}</strong>);
    } else {
      const href = safeHref(m[2] ?? m[4]);
      const label = m[1] ?? hostOf(m[4]);
      out.push(
        href ? (
          <a
            key={key}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-[#0F3D2E] underline decoration-[#0F3D2E]/30 underline-offset-2"
          >
            {label}
          </a>
        ) : (
          label
        )
      );
    }
    last = m.index + m[0].length;
  }
  if (last < text.length) out.push(text.slice(last));
  return out;
}

function RichText({ text }: { text: string }) {
  const blocks: ReactNode[] = [];
  let list: { ordered: boolean; items: string[] } | null = null;
  const flush = () => {
    if (!list) return;
    const Tag = list.ordered ? "ol" : "ul";
    const n = blocks.length;
    blocks.push(
      <Tag
        key={`l${n}`}
        className={`space-y-1 ps-5 ${list.ordered ? "list-decimal" : "list-disc"}`}
      >
        {list.items.map((it, j) => (
          <li key={j}>{inlineMd(it, `l${n}-${j}`)}</li>
        ))}
      </Tag>
    );
    list = null;
  };
  text.split("\n").forEach((raw, n) => {
    const line = raw.trim().replace(/^#{1,6}\s+/, "");
    const bullet = line.match(/^[-*•]\s+(.*)$/);
    const numbered = line.match(/^\d+[.)]\s+(.*)$/);
    if (bullet || numbered) {
      const ordered = !!numbered;
      if (list && list.ordered !== ordered) flush();
      list ??= { ordered, items: [] };
      list.items.push((bullet ?? numbered)![1]);
      return;
    }
    flush();
    if (line) blocks.push(<p key={`p${n}`}>{inlineMd(line, `p${n}`)}</p>);
  });
  flush();
  return <div className="space-y-2">{blocks}</div>;
}

function ChatBot({
  lang,
  tripContext,
  onOpenChange,
}: {
  lang: Lang;
  tripContext: string | null;
  onOpenChange?: (open: boolean) => void;
}) {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMsg[]>([]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const abortRef = useRef<AbortController | null>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  const toggle = (v: boolean) => {
    setOpen(v);
    onOpenChange?.(v);
  };

  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, busy, error]);

  useEffect(() => {
    if (open) inputRef.current?.focus();
  }, [open]);

  useEffect(() => () => abortRef.current?.abort(), []);

  const suggestions = [
    tr("ما أفضل وقت لزيارة جبل أحد؟", "When is the best time to visit Mount Uhud?"),
    tr("مطاعم شعبية قريبة من المسجد النبوي", "Local restaurants near the Prophet's Mosque"),
    tr("تجارب مميزة لا تفوتني في المدينة", "Unique experiences I shouldn't miss in Madinah"),
    tr("كيف أحجز موعد زيارة الروضة الشريفة؟", "How do I book a visit to the Rawdah?"),
  ];

  const send = async (text: string, base: ChatMsg[] = messages) => {
    const content = text.trim();
    if (!content || busy) return;
    const next: ChatMsg[] = [...base, { role: "user", content }];
    setMessages(next);
    setInput("");
    setError("");
    setBusy(true);
    const controller = new AbortController();
    abortRef.current = controller;
    try {
      const res = await fetch(CHAT_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: next
            .slice(-CHAT_HISTORY)
            .map(({ role, content }) => ({ role, content })),
          ui_language: lang,
          trip_context: tripContext,
        }),
        signal: controller.signal,
      });
      let data: Item | null = null;
      try {
        data = await res.json();
      } catch {
        data = null;
      }
      if (!res.ok || typeof data?.reply !== "string") {
        throw new Error(
          res.status === 429
            ? tr("المساعد مشغول الآن، حاول بعد قليل.", "The assistant is busy, try again shortly.")
            : res.status === 503
              ? tr(
                  "المساعد غير مفعّل على الخادم (مفتاح OpenAI غير مضبوط).",
                  "The assistant isn't set up on the server (OpenAI key missing)."
                )
              : tr("تعذر الحصول على إجابة. حاول مرة أخرى.", "Couldn't get an answer. Please try again.")
        );
      }
      const sources: ChatSource[] = Array.isArray(data.sources)
        ? data.sources.filter(
            (s: unknown): s is ChatSource =>
              isObj(s) && typeof s.url === "string" && !!safeHref(s.url)
          )
        : [];
      setMessages([...next, { role: "assistant", content: data.reply, sources }]);
    } catch (err) {
      if (err instanceof DOMException && err.name === "AbortError") {
        setMessages(base);
        setInput(content);
      } else {
        setError(
          err instanceof TypeError
            ? tr(
                "تعذر الاتصال بالخادم. تأكد من تشغيل الـ Backend.",
                "Could not reach the server. Make sure the backend is running."
              )
            : (err as Error).message
        );
      }
    } finally {
      abortRef.current = null;
      setBusy(false);
    }
  };

  /* إعادة المحاولة: نحذف آخر سؤال لم يُجب عنه ثم نرسله من جديد */
  const retry = () => {
    const last = messages[messages.length - 1];
    if (last?.role === "user") send(last.content, messages.slice(0, -1));
  };

  return (
    <div className="print:hidden">
      {!open && (
        <button
          type="button"
          onClick={() => toggle(true)}
          className={`fixed bottom-4 right-4 z-40 inline-flex h-14 items-center gap-2 rounded-full bg-[#0F3D2E] pe-5 ps-4 text-sm font-semibold text-white shadow-xl shadow-[#0F3D2E]/25 transition hover:bg-[#0B2E22] ${focusRing}`}
        >
          <Icon name="chat" className="h-6 w-6" />
          {tr("اسأل المساعد", "Ask the assistant")}
        </button>
      )}

      {open && (
        <section
          role="dialog"
          aria-modal="false"
          aria-labelledby="chat-title"
          dir={lang === "ar" ? "rtl" : "ltr"}
          className="fixed inset-x-2 bottom-2 top-2 z-50 flex flex-col overflow-hidden rounded-3xl border border-[#D5DED7] bg-white shadow-2xl sm:inset-x-auto sm:bottom-4 sm:right-4 sm:top-auto sm:h-[620px] sm:max-h-[calc(100vh-2rem)] sm:w-[400px]"
          onKeyDown={(e) => {
            if (e.key === "Escape") toggle(false);
          }}
        >
          <header className="flex items-center gap-3 bg-[#0F3D2E] px-4 py-3 text-white">
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-white/15">
              <Icon name="chat" className="h-5 w-5" />
            </span>
            <div className="min-w-0 flex-1">
              <h2 id="chat-title" className={`${headFont()} text-sm font-bold`}>
                {tr("مساعد درب طيب", "Darb Tayyib assistant")}
              </h2>
              <p className="text-xs text-white/75">
                {tr("اسأل بأي لغة عن المدينة ومنطقتها", "Ask in any language about Madinah and its region")}
              </p>
            </div>
            {messages.length > 0 && (
              <button
                type="button"
                onClick={() => {
                  abortRef.current?.abort();
                  setMessages([]);
                  setError("");
                }}
                aria-label={tr("محادثة جديدة", "New conversation")}
                title={tr("محادثة جديدة", "New conversation")}
                className="grid h-9 w-9 place-items-center rounded-full hover:bg-white/15"
              >
                <Icon name="trash" />
              </button>
            )}
            <button
              type="button"
              onClick={() => toggle(false)}
              aria-label={tr("إغلاق المساعد", "Close assistant")}
              className="grid h-9 w-9 place-items-center rounded-full hover:bg-white/15"
            >
              <Icon name="close" />
            </button>
          </header>

          <div
            ref={listRef}
            role="log"
            aria-live="polite"
            className="flex-1 space-y-3 overflow-y-auto bg-[#F7F9F7] p-4 text-sm leading-7"
          >
            {messages.length === 0 && (
              <div className="space-y-3">
                <div className="rounded-2xl rounded-ss-md bg-white p-3 shadow-sm">
                  {tr(
                    "أهلًا بك! اسألني عن الأماكن والتجارب والمطاعم والتنقل في المدينة المنورة ومنطقتها، وسأبحث لك في الإنترنت وأرفق المصادر.",
                    "Welcome! Ask me about places, experiences, food and getting around in Madinah and its region. I'll search the web and include sources."
                  )}
                </div>
                <div className="flex flex-wrap gap-2">
                  {suggestions.map((s) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => send(s)}
                      className={`rounded-full border border-[#D5DED7] bg-white px-3 py-1.5 text-start text-xs hover:border-[#0F3D2E] ${focusRing}`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {messages.map((m, i) =>
              m.role === "user" ? (
                <div key={i} className="flex justify-end">
                  <p
                    dir="auto"
                    className="max-w-[85%] whitespace-pre-wrap rounded-2xl rounded-se-md bg-[#0F3D2E] px-3 py-2 text-white"
                  >
                    {m.content}
                  </p>
                </div>
              ) : (
                <div key={i} data-testid="chat-answer" className="max-w-[92%]">
                  <div
                    dir="auto"
                    className="rounded-2xl rounded-ss-md bg-white p-3 shadow-sm"
                  >
                    <RichText text={m.content} />
                  </div>
                  {m.sources && m.sources.length > 0 && (
                    <div className="mt-2">
                      <p className="mb-1 text-xs text-[#5D6C62]">
                        {tr("المصادر", "Sources")}
                      </p>
                      <ul className="flex flex-wrap gap-1.5">
                        {m.sources.map((s) => (
                          <li key={s.url}>
                            <a
                              href={safeHref(s.url) ?? undefined}
                              target="_blank"
                              rel="noopener noreferrer"
                              title={s.title}
                              className="inline-flex max-w-[220px] items-center gap-1 rounded-full border border-[#D5DED7] bg-white px-2.5 py-1 text-xs hover:border-[#0F3D2E]"
                            >
                              <span className="truncate">{hostOf(s.url)}</span>
                              <Icon name="external" className="h-3 w-3" />
                            </a>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              )
            )}

            {busy && (
              <div
                role="status"
                className="flex items-center gap-2 rounded-2xl bg-white p-3 text-[#5D6C62] shadow-sm"
              >
                <span
                  aria-hidden="true"
                  className="h-4 w-4 animate-spin rounded-full border-2 border-[#E3E9E5] border-t-[#0F3D2E]"
                />
                {tr("يبحث ويكتب الإجابة...", "Searching and writing the answer...")}
                <button
                  type="button"
                  onClick={() => abortRef.current?.abort()}
                  className="ms-auto text-xs underline"
                >
                  {tr("إيقاف", "Stop")}
                </button>
              </div>
            )}

            {error && (
              <div role="alert" className="rounded-2xl border border-red-200 bg-red-50 p-3 text-red-700">
                <p>{error}</p>
                <button type="button" onClick={retry} className="mt-1 text-xs font-semibold underline">
                  {tr("إعادة المحاولة", "Try again")}
                </button>
              </div>
            )}
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              send(input);
            }}
            className="border-t border-[#E4EAE5] p-3"
          >
            <div className="flex items-end gap-2">
              <label htmlFor="chat-input" className="sr-only">
                {tr("اكتب سؤالك", "Type your question")}
              </label>
              <textarea
                id="chat-input"
                ref={inputRef}
                dir="auto"
                rows={1}
                maxLength={2000}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) {
                    e.preventDefault();
                    send(input);
                  }
                }}
                placeholder={tr("اكتب سؤالك بأي لغة...", "Ask in any language...")}
                className="max-h-32 min-h-11 flex-1 resize-none rounded-2xl border border-[#D5DED7] bg-white px-4 py-2.5 text-sm outline-none focus:border-[#0F3D2E] focus:ring-4 focus:ring-[#0F3D2E]/10"
              />
              <button
                type="submit"
                disabled={busy || !input.trim()}
                aria-label={tr("إرسال", "Send")}
                className={`grid h-11 w-11 shrink-0 place-items-center rounded-full bg-[#0F3D2E] text-white disabled:opacity-40 ${focusRing}`}
              >
                <Icon name="send" className="h-5 w-5 rtl:-scale-x-100" />
              </button>
            </div>
            <p className="mt-2 text-[11px] leading-5 text-[#5D6C62]">
              {tr(
                "الإجابات من الإنترنت بالذكاء الاصطناعي وقد تحتوي أخطاء، فتحقق من المصادر.",
                "Answers come from the web via AI and may contain mistakes. Check the sources."
              )}
            </p>
          </form>
        </section>
      )}
    </div>
  );
}

/* ==============================================================
   الصفحة الرئيسية
   ============================================================== */

export default function Home() {
  /* ---------- اللغة ---------- */
  const [lang, setLang] = useState<Lang>("ar");
  /* كل النصوص التي تُبنى أثناء هذا الرسم تقرأ هذه القيمة */
  applyLang(lang);
  /* ---------- نموذج الإدخال وبيانات المستخدم ---------- */
  const [form, setForm] = useState<Profile>(DEFAULT_PROFILE);
  const [remember, setRemember] = useState(true);
  const [hasStored, setHasStored] = useState(false);
  const storedRef = useRef<Partial<Profile>>({});

  /* ---------- الطلب والنتيجة ---------- */
  const [loading, setLoading] = useState(false);
  const [stage, setStage] = useState(0);
  const [error, setError] = useState("");
  const [result, setResult] = useState<Item | null>(null);
  const [ctx, setCtx] = useState<TripContext>({
    city: DEFAULT_PROFILE.city,
    days: DEFAULT_PROFILE.days,
    budget: DEFAULT_PROFILE.budget,
    travelers: 1,
    transport: "taxi",
  });

  /* ---------- اختيارات المستخدم في الرحلة ---------- */
  const [hotelIdx, setHotelIdx] = useState(0);
  const [overrides, setOverrides] = useState<Record<string, Item>>({});

  /* ---------- حالة الواجهة ---------- */
  const [view, setView] = useState<ViewName>("plan");
  const [openDays, setOpenDays] = useState<number[]>([1]);
  const [expanded, setExpanded] = useState<Record<string, boolean>>({});
  const [swapSlot, setSwapSlot] = useState<string | null>(null);
  const [targetSlot, setTargetSlot] = useState<string | null>(null);
  const [pickFor, setPickFor] = useState<string | null>(null);
  const [hotelsShown, setHotelsShown] = useState(HOTELS_STEP);
  const [mealsShown, setMealsShown] = useState(RESTAURANTS_STEP);
  const [showOtherPlaces, setShowOtherPlaces] = useState(false);
  const [mapKinds, setMapKinds] = useState<Record<Kind, boolean>>({
    hotel: true,
    restaurant: true,
    religious: true,
    landmark: true,
    activity: true,
  });
  const [mapDay, setMapDay] = useState<"all" | number>("all");
  const [showLines, setShowLines] = useState(false);
  const [showAlternatives, setShowAlternatives] = useState(false);
  const [selectedKey, setSelectedKey] = useState<string | null>(null);
  const [focusId, setFocusId] = useState(0);
  const [saved, setSaved] = useState<SavedTrip[]>([]);
  const [notice, setNotice] = useState<{ text: string; ok: boolean } | null>(null);
  const [confirmDelete, setConfirmDelete] = useState<string | null>(null);
  const [chatOpen, setChatOpen] = useState(false);

  const abortRef = useRef<AbortController | null>(null);
  const mapSectionRef = useRef<HTMLElement>(null);
  const mealsSectionRef = useRef<HTMLElement>(null);

  /* ---------- تأثيرات ---------- */

  /* استعادة البيانات بعد التحميل حتى لا يختلف HTML الخادم عن المتصفح */
  useEffect(() => {
    const t = setTimeout(() => {
      const storedLang = readStore(LANG_KEY);
      if (storedLang === "ar" || storedLang === "en") setLang(storedLang);
      setSaved(readSaved());
      const p = readProfile();
      if (p) {
        storedRef.current = p;
        setForm(p);
        setHasStored(true);
      }
    }, 0);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    if (!loading) return;
    const t = setInterval(
      () => setStage((s) => Math.min(s + 1, STAGE_COUNT - 1)),
      3500
    );
    return () => clearInterval(t);
  }, [loading]);

  useEffect(() => {
    if (!notice) return;
    const t = setTimeout(() => setNotice(null), 6000);
    return () => clearTimeout(t);
  }, [notice]);

  const say = (text: string, ok = true) => setNotice({ text, ok });

  /* اتجاه الصفحة ولغتها على مستوى المستند أيضًا (للقارئ الآلي والطباعة) */
  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  }, [lang]);

  const switchLang = (next: Lang) => {
    setLang(next);
    setNotice(null);
    writeStore(LANG_KEY, next);
  };

  /* ==============================
     بيانات المستخدم
  ============================== */

  const persist = (patch: Partial<Profile>) => {
    const next = { ...storedRef.current, ...patch };
    if (writeStore(PROFILE_KEY, next)) {
      storedRef.current = next;
      setHasStored(true);
      return true;
    }
    return false;
  };

  const editForm = (patch: Partial<Profile>) => {
    setForm((f) => ({ ...f, ...patch }));
    if (remember) persist(patch);
  };

  const forgetProfile = (reset: boolean) => {
    if (!writeStore(PROFILE_KEY, null)) {
      say(tr("تعذر حذف البيانات: التخزين المحلي غير متاح.", "Could not delete data: local storage is unavailable."), false);
      return;
    }
    storedRef.current = {};
    setHasStored(false);
    setRemember(false);
    if (reset) setForm(DEFAULT_PROFILE);
    say(tr("حُذفت بياناتك المحفوظة من هذا المتصفح. الرحلات المحفوظة لم تتأثر.", "Your saved details were deleted from this browser. Saved trips were not affected."));
  };

  const toggleRemember = (on: boolean) => {
    if (!on) {
      if (hasStored) forgetProfile(false);
      else setRemember(false);
      return;
    }
    if (persist(form)) {
      setRemember(true);
      say(tr("حُفظت بياناتك في هذا المتصفح.", "Your details were saved in this browser."));
    } else {
      say(tr("تعذر الحفظ: التخزين المحلي غير متاح أو ممتلئ.", "Could not save: local storage is unavailable or full."), false);
    }
  };

  /* ==============================
     طلب إنشاء الرحلة (نفس الـ endpoint والـ payload)
  ============================== */

  const resetTripUi = () => {
    setOpenDays([1]);
    setOverrides({});
    setSwapSlot(null);
    setTargetSlot(null);
    setPickFor(null);
    setExpanded({});
    setHotelsShown(HOTELS_STEP);
    setMealsShown(RESTAURANTS_STEP);
    setShowOtherPlaces(false);
    setMapDay("all");
    setShowLines(false);
    setShowAlternatives(false);
    setSelectedKey(null);
    setMapKinds({
      hotel: true,
      restaurant: true,
      religious: true,
      landmark: true,
      activity: true,
    });
  };

  const createTrip = async () => {
    const { city, days, budget, travelers } = form;
    if (!city.trim()) return setError(tr("أدخل اسم الوجهة.", "Enter a destination."));
    if (!Number.isInteger(days) || days < 1) {
      return setError(tr("عدد الأيام يجب أن يكون رقمًا صحيحًا لا يقل عن 1.", "Days must be a whole number of at least 1."));
    }
    if (!Number.isFinite(budget) || budget <= 0) {
      return setError(tr("أدخل ميزانية صحيحة أكبر من صفر.", "Enter a valid budget greater than zero."));
    }
    if (!Number.isInteger(travelers) || travelers < 1) {
      return setError(tr("عدد المسافرين يجب أن يكون رقمًا صحيحًا لا يقل عن 1.", "Travelers must be a whole number of at least 1."));
    }
    if (remember) persist(form);

    const controller = new AbortController();
    abortRef.current = controller;
    setStage(0);
    setLoading(true);
    setError("");

    try {
      const response = await fetch(API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          user_request: `${city}, ${days} days, budget ${budget} SAR`,
        }),
        signal: controller.signal,
      });

      let data: Item | null = null;
      try {
        data = await response.json();
      } catch {
        data = null;
      }

      if (!response.ok) {
        throw new Error(
          typeof data?.detail === "string" && data.detail
            ? data.detail
            : tr("حدث خطأ في إنشاء الرحلة", "Something went wrong while creating the trip")
        );
      }
      if (!isObj(data) || !isObj(data.data)) {
        throw new Error(tr("استجابة الخادم لا تحتوي على بيانات الرحلة.", "The server response has no trip data."));
      }

      const nextCtx: TripContext = {
        city,
        days,
        budget,
        travelers,
        transport: form.transport,
      };
      resetTripUi();
      setCtx(nextCtx);
      setResult(data);
      setHotelIdx(readTrip(data.data, nextCtx)?.baseHotelIdx ?? 0);
      setView("trip");
      window.scrollTo({ top: 0 });
    } catch (err) {
      if (err instanceof DOMException && err.name === "AbortError") {
        setError(
          tr("تم إلغاء الانتظار من المتصفح. قد يكون الخادم ما زال يعالج الطلب.", "Waiting was cancelled in the browser. The server may still be processing the request.")
        );
      } else if (err instanceof TypeError) {
        setError(
          tr("تعذر الاتصال بالخادم. تأكد من تشغيل الـ Backend ثم حاول مرة أخرى.", "Could not reach the server. Make sure the backend is running, then try again.")
        );
      } else {
        setError((err instanceof Error && err.message) || tr("حدث خطأ غير متوقع.", "An unexpected error occurred."));
      }
    } finally {
      abortRef.current = null;
      setLoading(false);
    }
  };

  /* ==============================
     البيانات المشتقة
  ============================== */

  const trip: Item | undefined = result?.data;
  const model = useMemo(() => readTrip(trip, ctx), [trip, ctx]);
  /* lang ضمن الاعتماديات لأن ملاحظات الميزانية نصوص تتبع اللغة */
  const plan = useMemo(
    () => (model ? buildPlan(model, ctx, hotelIdx, overrides) : null),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [model, ctx, hotelIdx, overrides, lang]
  );

  const usedItems = plan
    ? plan.allStops.filter((s) => s.status !== "empty").map((s) => s.item)
    : [];
  const anchor = centerOf(usedItems.map(getCoords));
  const mealStops = plan
    ? plan.allStops.filter((s) => s.group === "restaurant")
    : [];
  const placeStops = plan ? plan.allStops.filter((s) => s.group === "place") : [];
  const target = mealStops.find((s) => s.slot === targetSlot) ?? null;
  const autoCount = mealStops.filter((s) => s.status === "auto").length;
  const overrideCount = Object.keys(overrides).length;

  /* أفضل الفنادق: المختار أولًا ثم حسب الترتيب */
  const hotelOrder = model
    ? rankHotels(model, anchor, ctx.budget || null, form.hotelPriority)
    : [];

  /* عند اختيار بديل لوجبة محددة نفضّل القريب من محطتي ما قبلها وما بعدها */
  const targetAnchor = (() => {
    if (!plan || !target) return anchor;
    const day = plan.stops[target.day] ?? [];
    const i = day.findIndex((s) => s.slot === target.slot);
    return (
      centerOf([day[i - 1], day[i + 1]].map((s) => (s ? getCoords(s.item) : null))) ??
      anchor
    );
  })();

  const freeRestaurants = model
    ? rankRestaurants(
        model.restaurants.filter(
          (r) =>
            originalName(r) && !mealStops.some((s) => sameVenue(s.item, r))
        ),
        targetAnchor,
        mealStops.filter((s) => s.status !== "empty").map((s) => s.item)
      )
    : [];

  const placeScore = (p: Item) =>
    ratingScore(p) +
    distanceScore(p, anchor) +
    (form.interests.includes(placeKind(p)) ? 0.6 : 0);
  const freePlaces = model
    ? model.places
        .filter(
          (p) => originalName(p) && !placeStops.some((s) => sameVenue(s.item, p))
        )
        .sort((a, b) => placeScore(b) - placeScore(a))
    : [];

  /* ملخص نصي للرحلة يُرسل للمساعد حتى يجيب في سياقها */
  const tripContext = (() => {
    if (!plan || !model) return null;
    const lines = [
      `City: ${model.city}`,
      `Days: ${model.days}`,
      `Travelers: ${ctx.travelers}`,
      plan.hotel ? `Hotel: ${originalName(plan.hotel)}` : "",
      ...Object.entries(plan.stops).map(
        ([d, stops]) =>
          `Day ${d}: ${stops
            .filter((s) => s.status !== "empty")
            .map((s) => `${s.item.time ? `${s.item.time} ` : ""}${originalName(s.item)}`)
            .join("; ")}`
      ),
      plan.budget.limit !== null ? `Budget: ${plan.budget.limit} SAR` : "",
      plan.budget.total !== null ? `Estimated cost: ${Math.round(plan.budget.total)} SAR` : "",
    ];
    return lines.filter(Boolean).join("\n").slice(0, 3500);
  })();

  /* ---------- نقاط الخريطة ---------- */

  const { points, missingCoords } = useMemo(() => {
    const map = new Map<string, MapPoint>();
    const missing = new Set<string>();
    if (!plan || !model) return { points: [] as MapPoint[], missingCoords: 0 };
    const add = (
      group: Group,
      kind: Kind,
      item: Item,
      extra: { day?: number; hotel?: boolean; alt?: boolean }
    ) => {
      if (!originalName(item)) return;
      const key = venueKey(group, item);
      const old = map.get(key);
      if (old) {
        if (extra.day !== undefined && !old.days.includes(extra.day)) {
          old.days.push(extra.day);
        }
        return;
      }
      const c = getCoords(item);
      if (!c) {
        missing.add(key);
        return;
      }
      map.set(key, {
        key,
        kind,
        item,
        ...c,
        days: extra.day !== undefined ? [extra.day] : [],
        isSelectedHotel: !!extra.hotel,
        isAlternative: !!extra.alt,
      });
    };
    if (plan.hotel) add("hotel", "hotel", plan.hotel, { hotel: true });
    plan.allStops.forEach((s) => add(s.group, s.kind, s.item, { day: s.day }));
    if (showAlternatives) {
      model.hotels.forEach((h) => add("hotel", "hotel", h, { alt: true }));
      model.restaurants.forEach((r) =>
        add("restaurant", "restaurant", r, { alt: true })
      );
      model.places.forEach((p) => add("place", placeKind(p), p, { alt: true }));
    }
    return { points: Array.from(map.values()), missingCoords: missing.size };
  }, [plan, model, showAlternatives]);

  const visiblePoints = points.filter(
    (p) =>
      mapKinds[p.kind] &&
      (mapDay === "all" ||
        p.isSelectedHotel ||
        p.isAlternative ||
        p.days.includes(mapDay))
  );

  const linePoints: Coords[] = (() => {
    if (!showLines || mapDay === "all" || !plan) return [];
    const stops = (plan.stops[mapDay] ?? []).map((s) => getCoords(s.item));
    const home = getCoords(plan.hotel);
    return [home, ...stops, home].filter((c): c is Coords => c !== null);
  })();

  const showOnMap = (group: Group, item: Item, kind: Kind) => {
    setMapKinds((m) => ({ ...m, [kind]: true }));
    setMapDay("all");
    setSelectedKey(venueKey(group, item));
    setFocusId((n) => n + 1);
    mapSectionRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  /* ==============================
     إجراءات الاختيار — الميزانية تُعاد من buildPlan مباشرة
  ============================== */

  const totalWith = (h: number, o: Record<string, Item>) =>
    model ? buildPlan(model, ctx, h, o).budget : null;

  const changeText = (next: Budget | null) => {
    const before = plan?.budget.total ?? null;
    if (!next || next.total === null) return tr("الإجمالي غير متوفر.", "Total not available.");
    const diff = before === null ? 0 : Math.round(next.total) - Math.round(before);
    const delta =
      diff === 0
        ? ""
        : ` (${diff > 0 ? tr("زيادة", "up") : tr("توفير", "down")} ${money(Math.abs(diff))})`;
    return tr(`الإجمالي الآن ${money(next.total)}${delta}.`, `Total is now ${money(next.total)}${delta}.`);
  };

  const chooseHotel = (i: number) => {
    if (!model) return;
    setHotelIdx(i);
    say(
      `${tr("تم اختيار", "Selected")} ${nameText(model.hotels[i])}. ${changeText(totalWith(i, overrides))}`
    );
  };

  const chooseStop = (stop: Stop, alt: Item) => {
    const next = {
      ...overrides,
      [stop.slot]: {
        ...alt,
        time: stop.original.time,
        category:
          stop.group === "restaurant"
            ? "restaurant"
            : isMeal(alt)
              ? "place"
              : (alt.category ?? stop.original.category),
      },
    };
    setOverrides(next);
    setSwapSlot(null);
    setTargetSlot(null);
    setPickFor(null);
    say(
      `${tr(`تم وضع ${nameText(alt)} في اليوم ${stop.day}.`, `${nameText(alt)} added to day ${stop.day}.`)} ${changeText(totalWith(hotelIdx, next))}`
    );
  };

  const restoreOriginal = (slot: string) => {
    const next = { ...overrides };
    delete next[slot];
    setOverrides(next);
    say(`${tr("تمت استعادة الخيار الأصلي.", "Original option restored.")} ${changeText(totalWith(hotelIdx, next))}`);
  };

  const go = (v: ViewName) => {
    setView(v);
    setTargetSlot(null);
    setPickFor(null);
    window.scrollTo({ top: 0 });
  };

  const openMealOptions = (slot: string) => {
    setView("options");
    setTargetSlot(slot);
    setPickFor(null);
    setTimeout(
      () => mealsSectionRef.current?.scrollIntoView({ block: "start" }),
      60
    );
  };

  const toggleExpanded = (k: string) =>
    setExpanded((e) => ({ ...e, [k]: !e[k] }));

  const newTrip = () => {
    setResult(null);
    setError("");
    resetTripUi();
    go("plan");
  };

  const printTrip = () => {
    if (!model) return;
    setOpenDays(Array.from({ length: model.days }, (_, i) => i + 1));
    setTimeout(() => window.print(), 100);
  };

  const saveTrip = () => {
    if (!trip || !model) return;
    const same = saved.filter(
      (s) => s.form.city === model.city && s.form.days === model.days
    );
    const entry: SavedTrip = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
      savedAt: Date.now(),
      rev: Math.max(0, ...same.map((s) => s.rev)) + 1,
      form: { ...ctx, city: model.city, days: model.days },
      trip,
      hotelIdx,
      overrides,
    };
    const next = [entry, ...saved];
    if (writeStore(STORAGE_KEY, next)) {
      setSaved(next);
      say(tr("تم حفظ الرحلة في هذا المتصفح.", "Trip saved in this browser."));
    } else {
      say(tr("تعذر الحفظ: التخزين المحلي غير متاح أو ممتلئ.", "Could not save: local storage is unavailable or full."), false);
    }
  };

  const openSaved = (s: SavedTrip) => {
    resetTripUi();
    setResult({ data: s.trip });
    setCtx(s.form);
    setOverrides(s.overrides);
    setHotelIdx(s.hotelIdx);
    setError("");
    go("trip");
  };

  const deleteSaved = (id: string) => {
    const next = saved.filter((s) => s.id !== id);
    if (writeStore(STORAGE_KEY, next)) {
      setSaved(next);
      say(tr("حُذفت الرحلة.", "Trip deleted."));
    } else {
      say(tr("تعذر حذف الرحلة: التخزين المحلي غير متاح.", "Could not delete the trip: local storage is unavailable."), false);
    }
    setConfirmDelete(null);
  };

  /* ==============================
     أجزاء عرض متكررة
  ============================== */

  const navBtn = (v: ViewName, label: string, disabled = false) => (
    <button
      type="button"
      aria-current={view === v ? "page" : undefined}
      disabled={disabled}
      onClick={() => go(v)}
      className={`whitespace-nowrap rounded-full px-2.5 py-2 text-[13px] font-medium transition sm:px-3.5 sm:text-sm disabled:cursor-not-allowed disabled:opacity-40 ${focusRing} ${
        view === v
          ? "bg-[#0F3D2E] text-white"
          : "text-[#33443A] hover:bg-white"
      }`}
    >
      {label}
    </button>
  );

  const stepper = (
    value: number,
    onChange: (n: number) => void,
    dark = false
  ) => {
    const cls = `grid h-8 w-8 place-items-center rounded-lg disabled:opacity-40 ${
      dark ? "bg-white/15 hover:bg-white/25" : "bg-[#E6EEE8] hover:bg-[#D5E2D9]"
    }`;
    return (
      <span className="inline-flex items-center gap-2">
        <button
          type="button"
          aria-label={tr("زيادة عدد المسافرين", "More travelers")}
          onClick={() => onChange(value + 1)}
          className={cls}
        >
          <Icon name="plus" />
        </button>
        <span className="min-w-6 text-center font-semibold" aria-live="polite">
          {value}
        </span>
        <button
          type="button"
          aria-label={tr("تقليل عدد المسافرين", "Fewer travelers")}
          disabled={value <= 1}
          onClick={() => onChange(value - 1)}
          className={cls}
        >
          <Icon name="minus" />
        </button>
      </span>
    );
  };

  const distanceLine = (item: Item, from: Coords | null, label: string) => {
    const c = getCoords(item);
    return c && from ? (
      <p>
        ≈ {kmText(directKm(c, from))}{" "}
        {tr(`عن ${label} (مسافة مباشرة)`, `from ${label} (straight line)`)}
      </p>
    ) : null;
  };

  const impactLine = (next: Budget | null) => {
    if (!next || next.total === null || !plan || plan.budget.total === null) {
      return null;
    }
    const diff = Math.round(next.total) - Math.round(plan.budget.total);
    const missing = next.unknown > plan.budget.unknown;
    return (
      <p
        className={
          diff > 0 && !missing
            ? "text-[#9A5B13]"
            : diff < 0 && !missing
              ? "text-[#1A6149]"
              : ""
        }
      >
        {missing
          ? tr("سعره غير متوفر، لذلك لن يدخل في الإجمالي", "No price, so it won't be in the total")
          : diff === 0
            ? tr("لا يغيّر الإجمالي", "No change to the total")
            : diff > 0
              ? tr(`يزيد الإجمالي ${money(diff)}`, `Adds ${money(diff)} to the total`)
              : tr(`يخفّض الإجمالي ${money(-diff)}`, `Saves ${money(-diff)}`)}
      </p>
    );
  };

  const labelCls = "mb-2 block text-sm font-medium text-[#4A5A50]";
  const h3 = `${headFont()} text-xl font-bold`;

  /* ==============================================================
     العرض
     ============================================================== */

  return (
    <main
      dir={lang === "ar" ? "rtl" : "ltr"}
      lang={lang}
      className={`${plex.className} min-h-screen w-full bg-[#F2F5F1] text-[#14201A]`}
    >
      {/* ================= الهيدر ================= */}

      <header className="border-b border-[#D5DED7] bg-white">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-4 gap-y-2 px-4 py-3 sm:px-6">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={LOGO_SRC}
            width={LOGO_W}
            height={LOGO_H}
            alt={tr("درب طيب", "Darb Tayyib")}
            className="h-[88px] w-auto"
          />
          <div className="flex max-w-full flex-wrap items-center gap-2">
          <nav
            aria-label={tr("التنقل الرئيسي", "Main navigation")}
            className="flex max-w-full gap-1 overflow-x-auto rounded-full bg-[#ECF1ED] p-1 print:hidden"
          >
            {navBtn("plan", tr("تخطيط رحلة", "Plan"))}
            {navBtn("trip", tr("رحلتي", "My trip"), !plan)}
            {navBtn("options", tr("الفنادق والمطاعم", "Hotels & restaurants"), !plan)}
            {navBtn("saved", `${tr("المحفوظة", "Saved")}${saved.length > 0 ? ` (${saved.length})` : ""}`)}
          </nav>
          <div
            role="group"
            aria-label={tr("لغة الواجهة", "Interface language")}
            className="flex rounded-full border border-[#D5DED7] p-1 print:hidden"
          >
            {(
              [
                ["ar", "العربية"],
                ["en", "English"],
              ] as [Lang, string][]
            ).map(([code, label]) => (
              <button
                key={code}
                type="button"
                lang={code}
                aria-pressed={lang === code}
                onClick={() => switchLang(code)}
                className={`rounded-full px-3 py-1.5 text-xs font-semibold transition ${focusRing} ${
                  lang === code ? "bg-[#0F3D2E] text-white" : "text-[#33443A] hover:bg-[#ECF1ED]"
                }`}
              >
                {label}
              </button>
            ))}
          </div>
          </div>
        </div>
      </header>

      {/* ================= صفحة التخطيط ================= */}

      {view === "plan" && (
        <>
          <div
            className="bg-[#0F3D2E] text-white"
            style={{ backgroundImage: pattern }}
          >
            <div className="mx-auto max-w-6xl px-4 pb-32 pt-12 sm:px-6">
              <h1
                className={`${headFont()} max-w-2xl text-3xl font-bold leading-[1.6] md:text-5xl md:leading-[1.5]`}
              >
                {tr("رحلتك إلى المدينة المنورة، مرتبة يومًا بيوم", "Your trip to Madinah, planned day by day")}
              </h1>
              <p className="mt-4 max-w-xl text-lg leading-8 text-white/80">
                {form.name.trim() ? `${tr("أهلًا", "Welcome")} ${form.name.trim()}. ` : ""}
                {tr("حدد المدة والميزانية، ثم بدّل الفندق والمطاعم والأماكن كما يناسبك وتابع أثر كل تغيير على ميزانيتك.", "Set the length and budget, then swap the hotel, restaurants and places as you like and watch how each change affects your budget.")}
              </p>
            </div>
          </div>

          <section className="relative z-10 mx-auto -mt-20 max-w-6xl px-4 pb-20 sm:px-6">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (!loading) createTrip();
              }}
              noValidate
              className={`${cardClass} p-5 shadow-xl shadow-[#0F3D2E]/10 md:p-8`}
            >
              <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                <div>
                  <label htmlFor="city" className={labelCls}>
                    {tr("الوجهة", "Destination")}
                  </label>
                  <input
                    id="city"
                    value={form.city}
                    onChange={(e) => editForm({ city: e.target.value })}
                    className={inputClass}
                    placeholder="Madinah"
                  />
                </div>
                <div>
                  <label htmlFor="days" className={labelCls}>
                    {tr("عدد الأيام", "Days")}
                  </label>
                  <input
                    id="days"
                    type="number"
                    min="1"
                    value={form.days || ""}
                    onChange={(e) => editForm({ days: Number(e.target.value) })}
                    className={inputClass}
                  />
                </div>
                <div>
                  <label htmlFor="budget" className={labelCls}>
                    {tr("الميزانية الكلية (ريال)", "Total budget (SAR)")}
                  </label>
                  <input
                    id="budget"
                    type="number"
                    min="1"
                    value={form.budget || ""}
                    onChange={(e) => editForm({ budget: Number(e.target.value) })}
                    className={inputClass}
                    placeholder="1500"
                  />
                </div>
                <div>
                  <label htmlFor="travelers" className={labelCls}>
                    {tr("عدد المسافرين", "Travelers")}
                  </label>
                  <input
                    id="travelers"
                    type="number"
                    min="1"
                    value={form.travelers || ""}
                    onChange={(e) =>
                      editForm({ travelers: Number(e.target.value) })
                    }
                    className={inputClass}
                  />
                </div>
              </div>

              <fieldset className="mt-7 border-t border-[#E4EAE5] pt-6">
                <legend className="sr-only">{tr("بياناتك وتفضيلاتك", "Your details and preferences")}</legend>
                <h2 className={`${headFont()} font-bold`}>
                  {tr("بياناتك وتفضيلاتك (اختياري)", "Your details and preferences (optional)")}
                </h2>
                <p className={`mt-1 ${mutedNote}`}>
                  {tr("تُستخدم لترتيب الخيارات وحساب الميزانية هنا في المتصفح، ولا تُرسل إلى الخادم.", "Used to rank options and calculate the budget here in your browser. Not sent to the server.")}
                </p>

                <div className="mt-4 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                  <div>
                    <label htmlFor="name" className={labelCls}>
                      {tr("الاسم", "Name")}
                    </label>
                    <input
                      id="name"
                      value={form.name}
                      maxLength={60}
                      autoComplete="given-name"
                      onChange={(e) => editForm({ name: e.target.value })}
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label htmlFor="priority" className={labelCls}>
                      {tr("الأولوية عند ترتيب الفنادق", "Hotel ranking priority")}
                    </label>
                    <select
                      id="priority"
                      value={form.hotelPriority}
                      onChange={(e) =>
                        editForm({ hotelPriority: e.target.value as HotelPriority })
                      }
                      className={selectClass}
                    >
                      {PRIORITIES.map((v) => (
                        <option key={v} value={v}>
                          {PRIORITY_LABEL(v)}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label htmlFor="transport" className={labelCls}>
                      {tr("وسيلة التنقل داخل المدينة", "Getting around the city")}
                    </label>
                    <select
                      id="transport"
                      value={form.transport}
                      onChange={(e) =>
                        editForm({
                          transport: e.target.value === "car" ? "car" : "taxi",
                        })
                      }
                      className={selectClass}
                    >
                      <option value="taxi">{MODE_LABEL("taxi")}</option>
                      <option value="car">{tr("سيارة خاصة (وقود فقط)", "Private car (fuel only)")}</option>
                    </select>
                  </div>
                </div>

                <div className="mt-5" role="group" aria-label={tr("اهتماماتك", "Your interests")}>
                  <span className={labelCls}>{tr("ما الذي تفضّل زيارته؟", "What would you like to visit?")}</span>
                  <div className="flex flex-wrap gap-2">
                    {INTEREST_KINDS.map((k) => {
                      const on = form.interests.includes(k);
                      return (
                        <button
                          key={k}
                          type="button"
                          aria-pressed={on}
                          onClick={() =>
                            editForm({
                              interests: on
                                ? form.interests.filter((x) => x !== k)
                                : [...form.interests, k],
                            })
                          }
                          className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm transition ${focusRing} ${
                            on
                              ? "border-transparent text-white"
                              : "border-[#D5DED7] bg-white text-[#4A5A50] hover:border-[#0F3D2E]"
                          }`}
                          style={on ? { background: KIND_META[k].color } : undefined}
                        >
                          <Icon name={KIND_META[k].icon} className="h-5 w-5" />
                          {KIND_META[k].plural}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </fieldset>

              <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-[#E4EAE5] pt-6">
                <div className="flex flex-wrap items-center gap-3 text-sm">
                  <label className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      checked={remember}
                      onChange={(e) => toggleRemember(e.target.checked)}
                      className="h-4 w-4 accent-[#0F3D2E]"
                    />
                    {tr("تذكّر بياناتي على هذا الجهاز", "Remember my details on this device")}
                  </label>
                  {hasStored && (
                    <button
                      type="button"
                      onClick={() => forgetProfile(true)}
                      className={btnSmall}
                    >
                      <Icon name="trash" /> {tr("حذف بياناتي المحفوظة", "Delete my saved details")}
                    </button>
                  )}
                </div>
                <button
                  type="submit"
                  disabled={loading}
                  className="h-[50px] w-full rounded-xl bg-[#8F6420] px-10 font-semibold text-white transition hover:bg-[#7A551A] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#B8893B]/40 disabled:cursor-not-allowed disabled:bg-[#8C978F] sm:w-auto"
                >
                  {loading ? tr("جاري إعداد الرحلة...", "Preparing your trip...") : tr("أنشئ رحلتي", "Create my trip")}
                </button>
              </div>
            </form>

            {error && (
              <div
                role="alert"
                className="mt-5 rounded-2xl border border-red-200 bg-red-50 p-5 text-red-700"
              >
                {error}
              </div>
            )}

            {loading && (
              <div
                role="status"
                aria-live="polite"
                className={`${cardClass} mt-6 p-6 md:p-8`}
              >
                <div className="flex items-center gap-4">
                  <span
                    aria-hidden="true"
                    className="h-8 w-8 animate-spin rounded-full border-4 border-[#E3E9E5] border-t-[#0F3D2E]"
                  />
                  <h3 className={`${headFont()} text-lg font-bold`}>
                    {STAGES()[stage]}...
                  </h3>
                </div>
                <ol className="mt-6 grid gap-2 sm:grid-cols-2">
                  {STAGES().map((s, i) => (
                    <li
                      key={s}
                      className={`flex items-center gap-3 rounded-xl px-4 py-2 text-sm transition ${
                        i < stage
                          ? "bg-[#E6EEE8] text-[#0F3D2E]"
                          : i === stage
                            ? "bg-[#F5EAD3] font-semibold text-[#7A5A1C]"
                            : "bg-[#F7F9F7] text-[#6F7D74]"
                      }`}
                    >
                      {i < stage ? (
                        <Icon name="check" />
                      ) : (
                        <span className="grid h-4 w-4 place-items-center" aria-hidden="true">
                          <span className="h-2 w-2 rounded-full bg-current" />
                        </span>
                      )}
                      {s}
                    </li>
                  ))}
                </ol>
                <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
                  <p className={mutedNote}>
                    {tr("المراحل مؤشر تقريبي؛ الخادم لا يرسل تقدّمًا فعليًا.", "These steps are approximate; the server does not report real progress.")}
                  </p>
                  <button
                    type="button"
                    onClick={() => abortRef.current?.abort()}
                    className={btnGhost}
                  >
                    {tr("إلغاء الانتظار", "Stop waiting")}
                  </button>
                </div>
              </div>
            )}
          </section>
        </>
      )}

      {/* ================= الرحلات المحفوظة ================= */}

      {view === "saved" && (
        <section className="mx-auto max-w-6xl px-4 pb-20 pt-10 sm:px-6">
          <h2 className={`${headFont()} text-3xl font-bold`}>
            {tr("الرحلات المحفوظة", "Saved trips")}
          </h2>
          <p className="mt-2 text-sm text-[#5D6C62]">
            {tr("محفوظة في هذا المتصفح فقط، وتُحذف إذا مسحت بيانات المتصفح.", "Stored in this browser only, and removed if you clear browser data.")}
          </p>

          {saved.length === 0 ? (
            <div className="mt-8 rounded-3xl border border-dashed border-[#C4CFC7] bg-white p-10 text-center text-[#5D6C62]">
              {tr("لا توجد رحلات محفوظة بعد. أنشئ رحلة ثم اضغط «حفظ الرحلة».", "No saved trips yet. Create a trip, then press “Save trip”.")}
            </div>
          ) : (
            <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {saved.map((s) => (
                <li
                  key={s.id}
                  className="rounded-2xl border border-[#D5DED7] bg-white p-5"
                >
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="text-lg font-semibold">{cityName(s.form.city)}</h3>
                    {s.rev > 1 && (
                      <Chip cls="bg-[#F5EAD3] text-[#7A5A1C]">{tr("نسخة", "Version")} {s.rev}</Chip>
                    )}
                  </div>
                  <p className="mt-1 text-sm text-[#4A5A50]">
                    {daysText(s.form.days)} · {peopleText(s.form.travelers)}
                    {s.form.budget > 0 ? ` · ${tr("ميزانية", "budget")} ${money(s.form.budget)}` : ""}
                  </p>
                  <p className="mt-1 text-xs text-[#5D6C62]">
                    {tr("حُفظت في", "Saved")}{" "}
                    {new Date(s.savedAt).toLocaleString(tr("ar-u-ca-gregory-nu-latn", "en-GB"))}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={() => openSaved(s)}
                      className={btnPrimary}
                    >
                      {tr("فتح", "Open")}
                    </button>
                    {confirmDelete === s.id ? (
                      <>
                        <button
                          type="button"
                          onClick={() => deleteSaved(s.id)}
                          className="rounded-xl bg-red-700 px-4 py-2 text-sm font-medium text-white hover:bg-red-800"
                        >
                          {tr("تأكيد الحذف", "Confirm delete")}
                        </button>
                        <button
                          type="button"
                          onClick={() => setConfirmDelete(null)}
                          className={btnGhost}
                        >
                          {tr("تراجع", "Cancel")}
                        </button>
                      </>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setConfirmDelete(s.id)}
                        className={btnGhost}
                      >
                        {tr("حذف", "Delete")}
                      </button>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          )}
        </section>
      )}

      {/* ================= صفحة الرحلة ================= */}

      {view === "trip" && plan && model && (
        <section className="mx-auto max-w-6xl px-4 pb-24 pt-8 sm:px-6">
          {/* ---------- ملخص الرحلة ---------- */}

          <div
            className="rounded-3xl bg-[#0F3D2E] p-6 text-white md:p-8"
            style={{ backgroundImage: pattern }}
          >
            {form.name.trim() && (
              <p className="text-sm text-white/80">
                {tr("خطتك جاهزة يا", "Your plan is ready,")} {form.name.trim()}
              </p>
            )}
            <h2
              className={`${headFont()} text-2xl font-bold leading-[1.6] md:text-3xl`}
            >
              {tr(
                `رحلة ${cityName(model.city)}، ${daysText(model.days)}`,
                `${cityName(model.city)} trip, ${daysText(model.days)}`
              )}
            </h2>

            <dl className="mt-5 grid grid-cols-2 gap-3 lg:grid-cols-4">
              <div className="rounded-2xl bg-white/10 p-4">
                <dt className="text-xs text-white/75">{tr("الإقامة", "Stay")}</dt>
                <dd className="mt-1 text-lg font-semibold">
                  {nightsText(model.nights)}
                </dd>
              </div>
              <div className="rounded-2xl bg-white/10 p-4">
                <dt className="text-xs text-white/75">{tr("عدد المسافرين", "Travelers")}</dt>
                <dd className="mt-1">
                  {stepper(
                    ctx.travelers,
                    (n) => setCtx((c) => ({ ...c, travelers: n })),
                    true
                  )}
                </dd>
              </div>
              <div className="rounded-2xl bg-white/10 p-4">
                <dt className="text-xs text-white/75">{tr("ميزانيتك", "Your budget")}</dt>
                <dd className="mt-1 text-lg font-semibold">
                  {money(plan.budget.limit)}
                </dd>
              </div>
              <div className="rounded-2xl bg-white/10 p-4">
                <dt className="text-xs text-white/75">
                  {plan.budget.unknown > 0
                    ? tr("البنود المعروفة", "Known items")
                    : tr("التكلفة المقدّرة", "Estimated cost")}
                </dt>
                <dd className="mt-1 text-lg font-semibold">
                  {money(plan.budget.total)}
                </dd>
              </div>
            </dl>

            <div className="mt-6 flex flex-wrap gap-2 print:hidden">
              <button
                type="button"
                onClick={saveTrip}
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#D9C096] px-4 py-2 text-sm font-semibold text-[#14201A] transition hover:bg-[#E6D3B0] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-white/40"
              >
                <Icon name="save" /> {tr("حفظ الرحلة", "Save trip")}
              </button>
              <button type="button" onClick={() => go("options")} className={btnOnDark}>
                <Icon name="hotel" /> {tr("خيارات الفنادق والمطاعم", "Hotel & restaurant options")}
              </button>
              <button type="button" onClick={printTrip} className={btnOnDark}>
                <Icon name="print" /> {tr("طباعة أو PDF", "Print or PDF")}
              </button>
              <button type="button" onClick={() => go("plan")} className={btnOnDark}>
                <Icon name="edit" /> {tr("تعديل التفاصيل", "Edit details")}
              </button>
              <button type="button" onClick={newTrip} className={btnOnDark}>
                <Icon name="plus" /> {tr("رحلة جديدة", "New trip")}
              </button>
            </div>
          </div>

          {/* ---------- الخريطة ---------- */}

          <section
            ref={mapSectionRef}
            aria-labelledby="map-title"
            className={`${cardClass} mt-8 scroll-mt-4 p-4 md:p-6`}
          >
            <h3 id="map-title" className={h3}>
              {tr("خريطة الرحلة", "Trip map")}
            </h3>

            {points.length === 0 ? (
              <p className={`mt-4 ${warnNote}`}>
                {tr("لا تحتوي بيانات هذه الرحلة على إحداثيات صالحة، لذلك لا يمكن عرض الخريطة ولا حساب المسافات.", "This trip's data has no valid coordinates, so the map and distances can't be shown.")}
              </p>
            ) : (
              <>
                <div className="mt-4 flex flex-wrap items-center gap-2 print:hidden">
                  {ALL_KINDS.filter((k) => points.some((p) => p.kind === k)).map(
                    (k) => (
                      <button
                        key={k}
                        type="button"
                        aria-pressed={mapKinds[k]}
                        onClick={() => setMapKinds((m) => ({ ...m, [k]: !m[k] }))}
                        className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-sm transition ${focusRing} ${
                          mapKinds[k]
                            ? "border-transparent text-white"
                            : "border-[#D5DED7] bg-white text-[#5D6C62]"
                        }`}
                        style={
                          mapKinds[k] ? { background: KIND_META[k].color } : undefined
                        }
                      >
                        <Icon name={KIND_META[k].icon} />
                        {KIND_META[k].plural} (
                        {points.filter((p) => p.kind === k).length})
                      </button>
                    )
                  )}
                </div>

                <div
                  className="mt-3 flex flex-wrap items-center gap-2 print:hidden"
                  role="group"
                  aria-label={tr("تصفية حسب اليوم", "Filter by day")}
                >
                  {(["all", ...Array.from({ length: model.days }, (_, i) => i + 1)] as (
                    | "all"
                    | number
                  )[]).map((d) => (
                    <button
                      key={d}
                      type="button"
                      aria-pressed={mapDay === d}
                      onClick={() => setMapDay(d)}
                      className={`rounded-full border px-4 py-1.5 text-sm ${focusRing} ${
                        mapDay === d
                          ? "border-[#0F3D2E] bg-[#0F3D2E] text-white"
                          : "border-[#D5DED7] bg-white text-[#4A5A50]"
                      }`}
                    >
                      {d === "all" ? tr("كل الأيام", "All days") : `${tr("اليوم", "Day")} ${d}`}
                    </button>
                  ))}
                  <span className="flex flex-wrap gap-x-5 gap-y-1 text-sm text-[#4A5A50] sm:ms-auto">
                    <label className="flex items-center gap-2">
                      <input
                        type="checkbox"
                        checked={showAlternatives}
                        onChange={(e) => setShowAlternatives(e.target.checked)}
                        className="accent-[#0F3D2E]"
                      />
                      {tr("إظهار البدائل", "Show alternatives")}
                    </label>
                    {mapDay !== "all" && (
                      <label className="flex items-center gap-2">
                        <input
                          type="checkbox"
                          checked={showLines}
                          onChange={(e) => setShowLines(e.target.checked)}
                          className="accent-[#0F3D2E]"
                        />
                        {tr("ترتيب التنقل", "Route order")}
                      </label>
                    )}
                  </span>
                </div>

                <div className="mt-4">
                  <TripMap
                    points={visiblePoints}
                    linePoints={linePoints}
                    selectedKey={selectedKey}
                    focusId={focusId}
                    onSelect={setSelectedKey}
                  />
                </div>

                {(missingCoords > 0 || linePoints.length >= 2) && (
                  <p className={`mt-3 ${mutedNote}`}>
                    {linePoints.length >= 2 &&
                      tr("الخط المتقطع يصل بين المحطات مباشرة، وليس مسار طريق فعليًا. ", "The dashed line connects stops directly; it is not a real road route. ")}
                    {missingCoords > 0 &&
                      tr(`مواقع بلا إحداثيات لا تظهر على الخريطة: ${missingCoords}.`, `Places without coordinates (not on the map): ${missingCoords}.`)}
                  </p>
                )}
              </>
            )}
          </section>

          <div className="mt-8 grid grid-cols-[minmax(0,1fr)] items-start gap-8 lg:grid-cols-[minmax(0,1fr)_360px]">
            {/* ---------- الجدول اليومي ---------- */}

            <div>
              <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                <h3 className={h3}>{tr("الجدول اليومي", "Daily schedule")}</h3>
                {model.days > 1 && model.hasSchedule && (
                  <button
                    type="button"
                    onClick={() =>
                      setOpenDays(
                        openDays.length >= model.days
                          ? []
                          : Array.from({ length: model.days }, (_, i) => i + 1)
                      )
                    }
                    className={`${btnSmall} print:hidden`}
                  >
                    {openDays.length >= model.days ? tr("طي الكل", "Collapse all") : tr("توسيع الكل", "Expand all")}
                  </button>
                )}
              </div>

              {!model.hasSchedule && (
                <p className={warnNote}>
                  {model.places.length > 0
                    ? tr(
                        `لم يُرجع الخادم جدولًا يوميًا، مع أنه وجد أماكن (${model.places.length}). أعد إنشاء الرحلة.`,
                        `The server returned no daily schedule, although it found places (${model.places.length}). Create the trip again.`
                      )
                    : tr("لم يُرجع الخادم جدولًا يوميًا لهذه الرحلة. أعد إنشاء الرحلة.", "The server returned no daily schedule for this trip. Create the trip again.")}
                </p>
              )}

              {autoCount > 0 && (
                <p className={`mb-4 ${warnNote}`}>
                  {tr(
                    `ظهر المطعم نفسه أكثر من مرة في الجدول، فاستبدلنا ${plural(autoCount, "وجبة واحدة", "وجبتين", "وجبات", "وجبة")} بمطاعم أخرى من نتائج رحلتك.`,
                    `The same restaurant appeared more than once, so we replaced ${plural(autoCount, "", "", "", "", ["meal", "meals"])} with other restaurants from your results.`
                  )}
                </p>
              )}

              {model.hasSchedule && (
                <div className="space-y-4">
                  {Array.from({ length: model.days }, (_, i) => i + 1).map((d) => {
                    const items = plan.stops[d] ?? [];
                    const open = openDays.includes(d);
                    const move = plan.transport.days.find((x) => x.day === d);
                    return (
                      <div key={d} className={cardClass}>
                        <button
                          type="button"
                          aria-expanded={open}
                          aria-controls={`day-panel-${d}`}
                          onClick={() =>
                            setOpenDays((o) =>
                              o.includes(d) ? o.filter((x) => x !== d) : [...o, d]
                            )
                          }
                          className={`flex w-full items-center justify-between gap-3 rounded-3xl px-5 py-4 text-start ${focusRing}`}
                        >
                          <span className="flex items-center gap-3">
                            <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-[#0F3D2E] text-sm font-bold text-white">
                              {d}
                            </span>
                            <span>
                              <span className="block font-semibold">
                                {tr("اليوم", "Day")} {d}
                              </span>
                              <span className="text-xs text-[#5D6C62]">
                                {stopsText(items.length)}
                                {move && move.km > 0
                                  ? ` · ≈ ${kmText(move.km)} ${tr("تنقل", "of travel")}`
                                  : ""}
                              </span>
                            </span>
                          </span>
                          <Icon
                            name="chevron"
                            className={`h-5 w-5 transition ${open ? "rotate-180" : ""}`}
                          />
                        </button>

                        {open && (
                          <div
                            id={`day-panel-${d}`}
                            className="border-t border-[#E4EAE5] p-4 sm:p-6"
                          >
                            {items.length === 0 && (
                              <p className="py-4 text-center text-[#5D6C62]">
                                {tr("لا توجد أنشطة مقترحة لهذا اليوم.", "No activities suggested for this day.")}
                              </p>
                            )}
                            <ol className="relative">
                              {items.map((s, i) => {
                                const isMealStop = s.group === "restaurant";
                                const ticket = isMealStop ? null : ticketPrice(s.item);
                                const price = priceText(s.group, s.item);
                                const canSwap = isMealStop
                                  ? freeRestaurants.length > 0
                                  : freePlaces.length > 0;
                                const swapOpen = swapSlot === s.slot;
                                const meta = KIND_META[s.kind];
                                return (
                                  <li
                                    key={s.slot}
                                    data-testid={`stop-${s.group}`}
                                    className="relative flex gap-3 pb-6 last:pb-0 sm:gap-4"
                                  >
                                    {i < items.length - 1 && (
                                      <span
                                        aria-hidden="true"
                                        className="absolute bottom-0 start-[21px] top-11 w-px bg-[#D5DED7]"
                                      />
                                    )}
                                    <span
                                      className="grid h-11 w-11 shrink-0 place-items-center rounded-full"
                                      style={{ background: meta.soft, color: meta.color }}
                                    >
                                      <Icon name={meta.icon} className="h-6 w-6" />
                                    </span>

                                    <div className="min-w-0 flex-1 rounded-2xl border border-[#E4EAE5] bg-[#F8FAF7] p-4">
                                      {hasVal(s.item.time) && (
                                        <p className="text-xs font-semibold text-[#0F3D2E]">
                                          {timeText(s.item.time)}
                                        </p>
                                      )}
                                      {s.status === "empty" ? (
                                        <>
                                          <h4 className="font-semibold">
                                            {tr("وجبة لم تُحدد", "Meal not set")}
                                          </h4>
                                          <p className="mt-1 text-sm leading-6 text-[#5D6C62]">
                                            {tr("اقترح النظام مطعمًا مكررًا في اليوم نفسه، ولا يوجد بديل آخر في النتائج.", "The system suggested a duplicate restaurant on the same day, and there is no other alternative in the results.")}
                                          </p>
                                        </>
                                      ) : (
                                        <>
                                          <div className="flex flex-wrap items-start justify-between gap-2">
                                            <h4
                                              data-testid="stop-name"
                                              className="min-w-0 font-semibold leading-7"
                                            >
                                              <Name item={s.item} />
                                            </h4>
                                            <KindBadge kind={s.kind} />
                                          </div>
                                          {hasVal(s.item.address) && (
                                            <p className="mt-1 flex gap-1 text-sm text-[#5D6C62]">
                                              <Icon name="pin" className="mt-1 h-4 w-4" />
                                              <span dir="auto" className="min-w-0 break-words">
                                                {String(s.item.address)}
                                              </span>
                                            </p>
                                          )}
                                          <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm">
                                            <Rating item={s.item} />
                                            {price && ticket?.fee !== "free" && (
                                              <span className="font-semibold text-[#0F3D2E]">
                                                {price}
                                              </span>
                                            )}
                                            {!price && isMealStop && (
                                              <span className="text-[#6F7D74]">
                                                {tr("السعر غير متوفر", "Price not available")}
                                              </span>
                                            )}
                                            {ticket && (
                                              <Chip cls={FEE_META[ticket.fee].cls}>
                                                {feeLabel(ticket)}
                                              </Chip>
                                            )}
                                          </div>
                                          {s.status !== "original" && (
                                            <p className="mt-2 text-xs text-[#7A5A1C]">
                                              {s.status === "user"
                                                ? tr("اختيارك بدلًا من", "Your choice instead of")
                                                : tr("بديل لمطعم مكرر:", "Replaces a duplicate:")}{" "}
                                              <Name item={s.original} />
                                            </p>
                                          )}
                                          {expanded[s.slot] && (
                                            <ItemDetails
                                              item={s.item}
                                              priceNote={
                                                (ticket ?? mealPrice(s.item)).note
                                              }
                                            />
                                          )}
                                        </>
                                      )}

                                      <div className="mt-3 flex flex-wrap gap-2 print:hidden">
                                        {canSwap && (
                                          <button
                                            type="button"
                                            onClick={() =>
                                              isMealStop
                                                ? openMealOptions(s.slot)
                                                : setSwapSlot(swapOpen ? null : s.slot)
                                            }
                                            className={btnSmall}
                                          >
                                            <Icon name="swap" />
                                            {swapOpen ? tr("إغلاق البدائل", "Close alternatives") : tr("استبدال", "Replace")}
                                          </button>
                                        )}
                                        {s.status !== "empty" && (
                                          <button
                                            type="button"
                                            onClick={() => toggleExpanded(s.slot)}
                                            className={btnSmall}
                                          >
                                            {expanded[s.slot]
                                              ? tr("إخفاء التفاصيل", "Hide details")
                                              : tr("عرض التفاصيل", "Show details")}
                                          </button>
                                        )}
                                        {getCoords(s.item) && (
                                          <button
                                            type="button"
                                            onClick={() =>
                                              showOnMap(s.group, s.item, s.kind)
                                            }
                                            className={btnSmall}
                                          >
                                            <Icon name="pin" /> {tr("على الخريطة", "On map")}
                                          </button>
                                        )}
                                        {s.status === "user" && (
                                          <button
                                            type="button"
                                            onClick={() => restoreOriginal(s.slot)}
                                            className={btnSmall}
                                          >
                                            <Icon name="undo" /> {tr("استعادة الأصلي", "Restore original")}
                                          </button>
                                        )}
                                      </div>

                                      {swapOpen && !isMealStop && (
                                        <ul className="mt-4 space-y-2 rounded-2xl border border-[#D5DED7] bg-white p-3">
                                          {freePlaces.slice(0, 5).map((alt) => {
                                            const k = placeKind(alt);
                                            return (
                                              <li
                                                key={venueKey("place", alt)}
                                                className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-[#F8FAF7] p-3"
                                              >
                                                <span className="flex min-w-0 items-center gap-2">
                                                  <span style={{ color: KIND_META[k].color }}>
                                                    <Icon
                                                      name={KIND_META[k].icon}
                                                      className="h-6 w-6"
                                                    />
                                                  </span>
                                                  <span className="min-w-0">
                                                    <span className="block text-sm font-semibold">
                                                      <Name item={alt} />
                                                    </span>
                                                    <span className="text-xs text-[#5D6C62]">
                                                      {priceText("place", alt) ??
                                                        tr("الرسوم غير معروفة", "Fee unknown")}
                                                    </span>
                                                  </span>
                                                </span>
                                                <button
                                                  type="button"
                                                  onClick={() => chooseStop(s, alt)}
                                                  className={btnPrimary}
                                                >
                                                  {tr("اختيار", "Choose")}
                                                </button>
                                              </li>
                                            );
                                          })}
                                        </ul>
                                      )}
                                    </div>
                                  </li>
                                );
                              })}
                            </ol>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}

              {/* ---------- الأنشطة والمعالم ---------- */}

              {(placeStops.length > 0 || freePlaces.length > 0) && (
                <section className="mt-10" aria-labelledby="places-title">
                  <h3 id="places-title" className={h3}>
                    {tr("الأنشطة والمعالم", "Activities & sights")}
                  </h3>
                  {placeStops.length > 0 && (
                    <ul className={`${cardClass} mt-4 divide-y divide-[#E4EAE5]`}>
                      {placeStops.map((s) => {
                        const t = ticketPrice(s.item);
                        return (
                          <li key={s.slot} className="flex items-center gap-3 p-4">
                            <span style={{ color: KIND_META[s.kind].color }}>
                              <Icon
                                name={KIND_META[s.kind].icon}
                                className="h-7 w-7"
                              />
                            </span>
                            <span className="min-w-0 flex-1">
                              <span className="block font-semibold">
                                <Name item={s.item} />
                              </span>
                              <span className="text-xs text-[#5D6C62]">
                                {tr("اليوم", "Day")} {s.day} · {t.note}
                              </span>
                            </span>
                            <span className="flex flex-col items-end gap-1 text-sm">
                              <Chip cls={FEE_META[t.fee].cls}>
                                {feeLabel(t)}
                              </Chip>
                              {t.amount !== null && t.amount > 0 && (
                                <span className="font-semibold">
                                  {priceText("place", s.item)}
                                </span>
                              )}
                            </span>
                          </li>
                        );
                      })}
                    </ul>
                  )}
                  {freePlaces.length > 0 && (
                    <div className="print:hidden">
                      <button
                        type="button"
                        aria-expanded={showOtherPlaces}
                        onClick={() => setShowOtherPlaces((v) => !v)}
                        className={`${btnGhost} mt-4`}
                      >
                        {showOtherPlaces
                          ? tr("إخفاء الأماكن الأخرى", "Hide other places")
                          : `${tr("أماكن أخرى خارج الجدول", "Other places not in the schedule")} (${freePlaces.length})`}
                      </button>
                      {showOtherPlaces && (
                        <div className="mt-4 grid gap-4 sm:grid-cols-2">
                          {freePlaces.slice(0, 6).map((p) => {
                            const k = venueKey("place", p);
                            const t = ticketPrice(p);
                            return (
                              <OptionCard
                                key={k}
                                group="place"
                                kind={placeKind(p)}
                                item={p}
                                price={priceText("place", p)}
                                priceNote={t.note}
                                meta={
                                  <span className="flex flex-wrap gap-1">
                                    <KindBadge kind={placeKind(p)} />
                                    <Chip cls={FEE_META[t.fee].cls}>
                                      {feeLabel(t)}
                                    </Chip>
                                  </span>
                                }
                                expanded={!!expanded[k]}
                                onToggle={() => toggleExpanded(k)}
                              />
                            );
                          })}
                        </div>
                      )}
                    </div>
                  )}
                </section>
              )}

              {/* ---------- التنقل ---------- */}

              {plan.transport.days.length > 0 && (
                <section className="mt-10" aria-labelledby="move-title">
                  <h3 id="move-title" className={h3}>
                    {tr("التنقل", "Transport")}
                  </h3>
                  <div className={`${cardClass} mt-4 p-5`} data-testid="transport">
                    <dl className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                      {[
                        {
                          l: tr("المسافة التقديرية", "Estimated distance"),
                          v: plan.transport.km > 0 ? `≈ ${kmText(plan.transport.km)}` : tr("غير متوفرة", "N/A"),
                        },
                        {
                          l: tr("تنقلات بالمركبة", "Vehicle trips"),
                          v: plan.transport.km > 0 ? String(plan.transport.rides) : tr("غير متوفر", "N/A"),
                        },
                        {
                          l: tr("مشي قصير", "Short walks"),
                          v: plan.transport.km > 0 ? String(plan.transport.walks) : tr("غير متوفر", "N/A"),
                        },
                        {
                          l: tr("إجمالي التكلفة", "Total cost"),
                          v: money(
                            plan.budget.lines.find((l) => l.key === "transport")!.total
                          ),
                        },
                      ].map((x) => (
                        <div key={x.l} className="rounded-2xl bg-[#F2F5F1] p-3">
                          <dt className="text-xs text-[#5D6C62]">{x.l}</dt>
                          <dd className="mt-1 font-bold text-[#0F3D2E]">{x.v}</dd>
                        </div>
                      ))}
                    </dl>

                    {plan.transport.km > 0 && (
                      <div className="mt-4 overflow-x-auto">
                        <table className="w-full min-w-[380px] text-sm">
                          <thead>
                            <tr className="text-start text-xs text-[#5D6C62]">
                              {[
                                tr("اليوم", "Day"),
                                tr("المسافة", "Distance"),
                                tr("بالمركبة", "By vehicle"),
                                tr("مشي", "Walks"),
                                tr("التكلفة", "Cost"),
                              ].map((t) => (
                                <th key={t} className="pb-2 text-start font-medium">
                                  {t}
                                </th>
                              ))}
                            </tr>
                          </thead>
                          <tbody>
                            {plan.transport.days.map((d) => (
                              <tr key={d.day} className="border-t border-[#E4EAE5]">
                                <td className="py-2 font-semibold">{d.day}</td>
                                <td>{d.km > 0 ? `≈ ${kmText(d.km)}` : "—"}</td>
                                <td>{d.rides}</td>
                                <td>{d.walks}</td>
                                <td>
                                  {d.cost === null ? tr("غير متوفر", "N/A") : `≈ ${money(d.cost)}`}
                                  {d.skipped > 0 && (
                                    <span className="block text-xs text-[#7A5A1C]">
                                      {plural(
                                        d.skipped,
                                        "تنقل واحد غير محتسب",
                                        "تنقلان غير محتسبين",
                                        "تنقلات غير محتسبة",
                                        "تنقلًا غير محتسب",
                                        ["trip not counted", "trips not counted"]
                                      )}
                                    </span>
                                  )}
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    )}

                    <p className={`mt-4 ${mutedNote}`}>
                      <Icon name="info" className="ms-1 h-4 w-4 align-text-bottom" />{" "}
                      {tr(
                        `كل الأرقام تقديرية، وليست مسافات قيادة فعلية: المسافة المباشرة بين المحطات × ${ASSUME.roadFactor}، بدءًا من الفندق وعودة إليه.`,
                        `All figures are estimates, not real driving distances: straight-line distance between stops × ${ASSUME.roadFactor}, starting and ending at the hotel.`
                      )}{" "}
                      {tr("الوسيلة", "Mode")}: {MODE_LABEL(plan.transport.mode)}
                      {plan.transport.modeFromData
                        ? tr(" (من بيانات الرحلة)", " (from trip data)")
                        : ""}
                      .{" "}
                      {plan.transport.mode === "taxi" &&
                        tr(
                          `الأجرة: ${ASSUME.taxiBase} ريال + ${ASSUME.taxiPerKm} ريال لكل كم، بحد أدنى ${ASSUME.taxiMin} ريالات، وسيارة لكل ${ASSUME.taxiSeats} مسافرين. لا تشمل الانتظار. `,
                          `Taxi fare: SAR ${ASSUME.taxiBase} + SAR ${ASSUME.taxiPerKm} per km, minimum SAR ${ASSUME.taxiMin}, one car per ${ASSUME.taxiSeats} travelers. Waiting time not included. `
                        )}
                      {plan.transport.mode === "car" &&
                        tr(
                          `الوقود: ${ASSUME.carPerKm} ريال لكل كم، ولا يشمل الإيجار والمواقف. `,
                          `Fuel: SAR ${ASSUME.carPerKm} per km, excluding rental and parking. `
                        )}
                      {plan.transport.mode !== "walk" &&
                        tr(
                          `المسافات حتى ${ASSUME.walkKm} كم تُعد مشيًا بلا تكلفة.`,
                          `Distances up to ${ASSUME.walkKm} km count as free walks.`
                        )}
                    </p>
                  </div>
                </section>
              )}
            </div>

            {/* ---------- الشريط الجانبي ---------- */}

            <aside className="space-y-6">
              <div className={`${cardClass} p-6`}>
                <h3 className={`${headFont()} font-bold`}>
                  {tr("اختياراتك", "Your choices")}
                </h3>
                {plan.hotel ? (
                  <div className="mt-4 flex gap-3">
                    <SafeImage
                      src={pickUrl(plan.hotel, FIELDS.image)}
                      alt={nameText(plan.hotel)}
                      kind="hotel"
                      className="h-16 w-16 shrink-0 rounded-xl"
                    />
                    <div className="min-w-0">
                      <p data-testid="selected-hotel" className="font-semibold leading-6">
                        <Name item={plan.hotel} />
                      </p>
                      <p className="mt-1 flex flex-wrap items-center gap-x-3 text-sm">
                        <Rating item={plan.hotel} />
                        <span className="font-semibold text-[#0F3D2E]">
                          {priceText(
                            "hotel",
                            plan.hotel,
                            hotelRate(model, plan.hotelIdx).ppn
                          ) ?? tr("سعر الليلة غير متوفر", "Nightly price N/A")}
                        </span>
                      </p>
                    </div>
                  </div>
                ) : (
                  <p className="mt-3 text-sm text-[#5D6C62]">
                    {tr("لا يوجد فندق في نتيجة هذه الرحلة.", "No hotel in this trip's results.")}
                  </p>
                )}
                {mealStops.some((s) => s.status !== "empty") && (
                  <ul className="mt-4 space-y-2 border-t border-[#E4EAE5] pt-4 text-sm">
                    {mealStops
                      .filter((s) => s.status !== "empty")
                      .map((s) => (
                        <li key={s.slot} className="flex gap-2">
                          <span style={{ color: KIND_META.restaurant.color }}>
                            <Icon name="restaurant" />
                          </span>
                          <span className="min-w-0">
                            <Name item={s.item} />{" "}
                            <span className="text-xs text-[#5D6C62]">
                              {tr("اليوم", "Day")} {s.day}
                            </span>
                          </span>
                        </li>
                      ))}
                  </ul>
                )}
                {(model.hotels.length > 1 || model.restaurants.length > 0) && (
                  <button
                    type="button"
                    onClick={() => go("options")}
                    className={`${btnPrimary} mt-5 w-full print:hidden`}
                  >
                    {tr("تغيير الفندق أو المطاعم", "Change hotel or restaurants")}
                  </button>
                )}
              </div>

              <BudgetPanel budget={plan.budget} people={ctx.travelers} />
            </aside>
          </div>
        </section>
      )}

      {/* ================= صفحة خيارات الفنادق والمطاعم ================= */}

      {view === "options" && plan && model && (
        <section className="mx-auto max-w-6xl px-4 pb-28 pt-8 sm:px-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className={`${headFont()} text-2xl font-bold md:text-3xl`}>
                {tr("الفنادق والمطاعم", "Hotels & restaurants")}
              </h2>
              <p className="mt-1 text-sm text-[#5D6C62]">
                {tr(
                  `أفضل ما في نتائج رحلتك إلى ${cityName(model.city)}.`,
                  `The best options from your ${cityName(model.city)} trip results.`
                )}
              </p>
            </div>
            <button type="button" onClick={() => go("trip")} className={btnGhost}>
              {tr("العودة إلى الرحلة", "Back to trip")}
            </button>
          </div>

          <div
            data-testid="options-budget"
            className="sticky top-2 z-30 mt-5 flex flex-wrap items-center justify-between gap-x-6 gap-y-1 rounded-2xl bg-[#0F3D2E] px-5 py-3 text-sm text-white shadow-lg"
          >
            <span>
              {plan.budget.unknown > 0
                ? tr("إجمالي البنود المعروفة: ", "Total of known items: ")
                : tr("الإجمالي المقدّر: ", "Estimated total: ")}
              <strong>{money(plan.budget.total)}</strong>
            </span>
            {plan.budget.remaining !== null && (
              <span
                className={plan.budget.remaining < 0 ? "font-semibold text-[#FFC9C2]" : ""}
              >
                {plan.budget.remaining < 0
                  ? tr("تجاوز الميزانية بـ ", "Over budget by ")
                  : tr("المتبقي: ", "Remaining: ")}
                {money(Math.abs(plan.budget.remaining))}
              </span>
            )}
          </div>

          {/* ---------- الفنادق ---------- */}

          {hotelOrder.length > 0 && (
            <section className="mt-9" aria-labelledby="hotels-title">
              <h3 id="hotels-title" className={h3}>
                {tr("الفنادق", "Hotels")}
              </h3>
              <p className={`mt-1 ${mutedNote}`}>
                {tr(
                  `الترتيب: ${PRIORITY_LABEL(form.hotelPriority)}، حسب التقييم والسعر مقارنة بميزانيتك والقرب من محطات جدولك.`,
                  `Ranking: ${PRIORITY_LABEL(form.hotelPriority)}, by rating, price against your budget, and closeness to your stops.`
                )}
              </p>
              <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {hotelOrder
                  .filter(
                    (i, n) =>
                      n < hotelsShown || sameVenue(model.hotels[i], plan.hotel ?? {})
                  )
                  .map((i) => {
                    const h = model.hotels[i];
                    const sel =
                      i === plan.hotelIdx || sameVenue(h, plan.hotel ?? {});
                    const rate = hotelRate(model, i);
                    return (
                      <OptionCard
                        key={i}
                        group="hotel"
                        kind="hotel"
                        item={h}
                        price={priceText("hotel", h, rate.ppn)}
                        priceNote={
                          rate.ppn === null
                            ? tr("سعر الليلة غير متوفر", "Nightly price not available")
                            : rate.exact
                              ? tr("سعر الليلة من بيانات النظام", "Nightly price from system data")
                              : tr("سعر الليلة تقريبي", "Approximate nightly price")
                        }
                        meta={
                          <>
                            {distanceLine(h, anchor, tr("وسط محطاتك", "the center of your stops"))}
                            {!sel && impactLine(totalWith(i, overrides))}
                          </>
                        }
                        badge={sel ? tr("فندقك المختار", "Your hotel") : undefined}
                        selected={sel}
                        expanded={!!expanded[`hotel:${i}`]}
                        onToggle={() => toggleExpanded(`hotel:${i}`)}
                      >
                        {!sel && (
                          <button
                            type="button"
                            onClick={() => chooseHotel(i)}
                            className={btnPrimary}
                          >
                            {tr("اختيار", "Choose")}
                          </button>
                        )}
                      </OptionCard>
                    );
                  })}
              </div>
              {hotelOrder.length > hotelsShown && (
                <button
                  type="button"
                  onClick={() => setHotelsShown((n) => n + HOTELS_STEP)}
                  className={`${btnGhost} mt-4`}
                >
                  {tr("عرض فنادق أخرى", "Show more hotels")}
                </button>
              )}
            </section>
          )}

          {/* ---------- المطاعم ---------- */}

          {model.restaurants.length > 0 && (
            <section
              ref={mealsSectionRef}
              className="mt-12 scroll-mt-24"
              aria-labelledby="meals-title"
            >
              <h3 id="meals-title" className={h3}>
                {tr("المطاعم", "Restaurants")}
              </h3>
              <p className={`mt-1 ${mutedNote}`}>
                {tr("مرتبة حسب التقييم والقرب مع تنويع الأنواع، وبدون المطاعم الموجودة في جدولك.", "Ranked by rating and distance with a mix of cuisines, excluding restaurants already in your schedule.")}
              </p>

              {target && (
                <div className={`mt-4 flex flex-wrap items-center justify-between gap-3 ${warnNote}`}>
                  <span>
                    {tr("تختار بديلًا لوجبة اليوم", "Choosing a replacement for the meal on day")}{" "}
                    {target.day}
                    {hasVal(target.item.time) ? ` (${timeText(target.item.time)})` : ""}
                    {target.status !== "empty" ? `: ${nameText(target.item)}` : ""}
                  </span>
                  <button
                    type="button"
                    onClick={() => setTargetSlot(null)}
                    className={btnSmall}
                  >
                    {tr("إلغاء", "Cancel")}
                  </button>
                </div>
              )}

              {mealStops.length === 0 && (
                <p className={`mt-4 ${warnNote}`}>
                  {tr("لا توجد وجبات في جدول هذه الرحلة، لذلك لا يمكن إسناد مطعم إلى يوم محدد.", "This trip's schedule has no meals, so a restaurant can't be assigned to a day.")}
                </p>
              )}

              {freeRestaurants.length === 0 ? (
                <p className={`mt-4 ${warnNote}`}>
                  {tr("كل المطاعم التي وجدها النظام موجودة في جدولك بالفعل.", "All restaurants the system found are already in your schedule.")}
                </p>
              ) : (
                <div className="mt-4 grid items-start gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {freeRestaurants.slice(0, mealsShown).map((r) => {
                    const k = venueKey("restaurant", r);
                    return (
                      <OptionCard
                        key={k}
                        group="restaurant"
                        kind="restaurant"
                        item={r}
                        price={priceText("restaurant", r)}
                        priceNote={mealPrice(r).note}
                        meta={
                          <>
                            {distanceLine(
                              r,
                              targetAnchor,
                              target ? tr("المحطات المجاورة", "the neighboring stops") : tr("وسط محطاتك", "the center of your stops")
                            )}
                            {target &&
                              impactLine(
                                totalWith(hotelIdx, {
                                  ...overrides,
                                  [target.slot]: { ...r, category: "restaurant" },
                                })
                              )}
                          </>
                        }
                        expanded={!!expanded[k]}
                        onToggle={() => toggleExpanded(k)}
                      >
                        {mealStops.length > 0 && (
                          <button
                            type="button"
                            aria-expanded={target ? undefined : pickFor === k}
                            onClick={() =>
                              target
                                ? chooseStop(target, r)
                                : setPickFor(pickFor === k ? null : k)
                            }
                            className={btnPrimary}
                          >
                            {tr("اختيار", "Choose")}
                          </button>
                        )}
                        {pickFor === k && !target && (
                          <div className="order-last w-full rounded-xl bg-[#F2F5F1] p-3">
                            <p className="mb-2 text-xs font-semibold">
                              {tr("بدلًا من أي وجبة؟", "Instead of which meal?")}
                            </p>
                            <ul className="space-y-1.5">
                              {mealStops.map((s) => (
                                <li key={s.slot}>
                                  <button
                                    type="button"
                                    onClick={() => chooseStop(s, r)}
                                    className={`w-full rounded-lg border border-[#D5DED7] bg-white px-3 py-2 text-start text-xs hover:border-[#0F3D2E] ${focusRing}`}
                                  >
                                    <strong>
                                      {tr("اليوم", "Day")} {s.day}
                                      {hasVal(s.item.time)
                                        ? `${tr("، ", ", ")}${timeText(s.item.time)}`
                                        : ""}
                                    </strong>{" "}
                                    {s.status === "empty"
                                      ? tr("وجبة لم تُحدد", "Meal not set")
                                      : <Name item={s.item} />}
                                  </button>
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}
                      </OptionCard>
                    );
                  })}
                </div>
              )}
              {freeRestaurants.length > mealsShown && (
                <button
                  type="button"
                  onClick={() => setMealsShown((n) => n + RESTAURANTS_STEP)}
                  className={`${btnGhost} mt-4`}
                >
                  {tr("عرض مطاعم أخرى", "Show more restaurants")}
                </button>
              )}
            </section>
          )}

          {hotelOrder.length === 0 && model.restaurants.length === 0 && (
            <p className={`mt-8 ${warnNote}`}>
              {tr("لم يُرجع الخادم فنادق أو مطاعم لهذه الرحلة.", "The server returned no hotels or restaurants for this trip.")}
            </p>
          )}

          {overrideCount > 0 && (
            <p className={`mt-8 ${mutedNote}`}>
              {tr("اختياراتك تُحفظ مع الرحلة عند الضغط على «حفظ الرحلة» في صفحة الرحلة.", "Your choices are saved with the trip when you press “Save trip” on the trip page.")}
            </p>
          )}
        </section>
      )}

      {/* ================= المساعد ================= */}

      <ChatBot lang={lang} tripContext={tripContext} onOpenChange={setChatOpen} />

      {/* ================= رسائل التأكيد ================= */}

      <div
        role="status"
        aria-live="polite"
        className={`pointer-events-none fixed inset-x-4 z-[60] flex justify-center print:hidden ${
          chatOpen ? "top-4" : "bottom-20 lg:bottom-4"
        }`}
      >
        {notice && (
          <div
            data-testid="notice"
            className={`pointer-events-auto flex max-w-xl items-center gap-3 rounded-2xl px-5 py-3 text-sm leading-6 text-white shadow-2xl ${
              notice.ok ? "bg-[#14201A]" : "bg-[#B3261E]"
            }`}
          >
            <Icon name={notice.ok ? "check" : "info"} className="h-5 w-5" />
            <span>{notice.text}</span>
            {view === "options" && notice.ok && (
              <button
                type="button"
                onClick={() => go("trip")}
                className="whitespace-nowrap font-semibold text-[#D9C096] underline"
              >
                {tr("عرض الرحلة", "View trip")}
              </button>
            )}
            <button
              type="button"
              aria-label={tr("إغلاق الرسالة", "Close message")}
              onClick={() => setNotice(null)}
              className="grid h-7 w-7 shrink-0 place-items-center rounded-full hover:bg-white/15"
            >
              <Icon name="close" />
            </button>
          </div>
        )}
      </div>
    </main>
  );
}
