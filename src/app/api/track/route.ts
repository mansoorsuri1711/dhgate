import { NextRequest, NextResponse } from "next/server";

export const runtime = "nodejs";

type TrackBody = {
  tracking_number?: string;
  carrier_code?: string;
  carrier_name?: string;
};

type TrackEvent = {
  date?: string;
  status?: string;
  location?: string;
  description?: string;
};

type Normalized = {
  carrier: string;
  status: string;
  events: TrackEvent[];
  origin: string;
  destination: string;
  latest_summary: string;
  days_in_transit: string;
  sync_time: string;
};

/** Short in-memory cache (mirrors WP “results are cached automatically”) */
const cache = new Map<string, { expires: number; data: Normalized }>();
const CACHE_TTL_MS = 10 * 60 * 1000;

function badRequest(message: string, status = 400) {
  return NextResponse.json({ success: false, message, data: { message } }, { status });
}

function cacheGet(key: string): Normalized | null {
  const hit = cache.get(key);
  if (!hit) return null;
  if (Date.now() > hit.expires) {
    cache.delete(key);
    return null;
  }
  return hit.data;
}

function cacheSet(key: string, data: Normalized) {
  cache.set(key, { expires: Date.now() + CACHE_TTL_MS, data });
}

/** Prefer results that include real scan events (not just an empty shell). */
function hasUsefulTracking(data: Normalized | null): data is Normalized {
  if (!data) return false;
  if (data.events.length > 0) return true;
  const status = (data.status || "").toLowerCase();
  if (!status) return false;
  if (status.includes("no tracking") || status.includes("not found") || status === "unknown") {
    return false;
  }
  return Boolean(data.latest_summary || data.origin || data.destination);
}

/**
 * Cainiao Global Express — free, no API key.
 * https://global.cainiao.com/global/detail.json?mailNos=…&lang=en-US&language=en-US
 */
async function trackViaCainiao(
  trackingNumber: string,
  carrierCode: string
): Promise<Normalized | null> {
  const url = new URL("https://global.cainiao.com/global/detail.json");
  url.searchParams.set("mailNos", trackingNumber);
  url.searchParams.set("lang", "en-US");
  url.searchParams.set("language", "en-US");

  const res = await fetch(url.toString(), {
    headers: {
      Accept: "application/json, text/plain, */*",
      "User-Agent":
        "Mozilla/5.0 (compatible; DHgateTracking/1.0; +https://dhgatetracking.org)",
      Referer: "https://global.cainiao.com/",
    },
    cache: "no-store",
  });

  if (!res.ok) return null;
  const json = await res.json();
  if (!json?.success || !Array.isArray(json.module) || !json.module[0]) return null;

  const mod = json.module[0] as {
    mailNo?: string;
    originCountry?: string;
    destCountry?: string;
    status?: string;
    statusDesc?: string;
    noTrackingDataDesc?: string;
    mailNoSource?: string;
    daysNumberOfCurrentStatus?: number | string;
    detailList?: Array<Record<string, unknown>>;
  };

  const events: TrackEvent[] = (mod.detailList || []).map((e) => {
    const date = String(e.timeStr || e.time || e.gmtCreate || e.date || "");
    const description = String(e.desc || e.standerdDesc || e.statusDesc || e.stDesc || e.description || "");
    const status = String(e.statusDesc || e.stName || e.status || description);
    const location = String(e.areaName || e.cityName || e.location || e.address || "");
    return { date, status, location, description: description || status };
  });

  const status =
    mod.statusDesc ||
    events[0]?.status ||
    mod.noTrackingDataDesc ||
    (mod.status === "SELLER_PREPARING" ? "Awaiting seller dispatch" : "") ||
    (events.length ? "In Transit" : "No tracking updates yet");

  const latest = events[0]?.description || mod.statusDesc || mod.noTrackingDataDesc || "";

  const days =
    mod.daysNumberOfCurrentStatus != null && mod.daysNumberOfCurrentStatus !== ""
      ? `${mod.daysNumberOfCurrentStatus} days`
      : "";

  return {
    carrier: carrierCode || "Cainiao",
    status,
    events,
    origin: mod.originCountry || "",
    destination: mod.destCountry || "",
    latest_summary: latest,
    days_in_transit: days,
    sync_time: new Date().toISOString(),
  };
}

async function trackViaWordpressProxy(
  trackingNumber: string,
  carrierCode: string
): Promise<Normalized | null> {
  const proxy = process.env.TRACKING_WP_AJAX_URL;
  const nonce = process.env.TRACKING_WP_NONCE;
  if (!proxy) return null;

  const body = new URLSearchParams({
    action: "aet_track_package",
    tracking_number: trackingNumber,
    carrier_code: carrierCode,
  });
  if (nonce) body.set("nonce", nonce);

  const res = await fetch(proxy, {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body,
    cache: "no-store",
  });
  if (!res.ok) return null;
  const json = await res.json();
  if (!json?.success || !json?.data) return null;
  return {
    carrier: json.data.carrier || "Unknown",
    status: json.data.status || "Unknown",
    events: Array.isArray(json.data.events) ? json.data.events : [],
    origin: json.data.origin || "",
    destination: json.data.destination || "",
    latest_summary: json.data.latest_summary || "",
    days_in_transit: json.data.days_in_transit || "",
    sync_time: json.data.sync_time || new Date().toISOString(),
  };
}

async function trackVia17Track(
  trackingNumber: string,
  carrierCode: string
): Promise<Normalized | null> {
  const key = process.env.TRACKING_API_KEY;
  if (!key) return null;

  // 17TRACK uses numeric carrier IDs; 0 = auto-detect when we only have a slug.
  const payload = [{ number: trackingNumber, carrier: 0 }];

  await fetch("https://api.17track.net/track/v2.2/register", {
    method: "POST",
    headers: { "Content-Type": "application/json", "17token": key },
    body: JSON.stringify(payload),
    cache: "no-store",
  });

  const res = await fetch("https://api.17track.net/track/v2.2/gettrackinfo", {
    method: "POST",
    headers: { "Content-Type": "application/json", "17token": key },
    body: JSON.stringify(payload),
    cache: "no-store",
  });

  if (!res.ok) return null;
  const json = await res.json();
  const track = json?.data?.accepted?.[0]?.track;
  if (!track) return null;

  const events = (track.z0 ? [track.z0, ...(track.z1 || [])] : track.z1 || []).map(
    (e: { a?: string; c?: string; z?: string; d?: string }) => ({
      date: e.a || e.d || "",
      status: e.z || "",
      location: e.c || "",
      description: e.z || "",
    })
  );

  const statusMap: Record<number, string> = {
    0: "Not Found",
    10: "In Transit",
    20: "Expired",
    30: "Ready for Pickup",
    35: "Undelivered",
    40: "Delivered",
    50: "Alert",
  };

  return {
    carrier: track.w1 || track.w2 || carrierCode || "Unknown",
    status: statusMap[track.e as number] || track.z0?.z || "In Transit",
    events,
    origin: track.b || "",
    destination: track.c || "",
    latest_summary: track.z0?.z || "",
    days_in_transit: track.f ? `${track.f} days` : "",
    sync_time: new Date().toISOString(),
  };
}

/** TrackingMore realtime — uses string courier_code when Choose Carrier is set. */
async function trackViaTrackingMore(
  trackingNumber: string,
  carrierCode: string
): Promise<Normalized | null> {
  const key = process.env.TRACKINGMORE_API_KEY;
  if (!key) return null;

  const res = await fetch("https://api.trackingmore.com/v4/trackings/realtime", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Tracking-Api-Key": key,
    },
    body: JSON.stringify({
      tracking_number: trackingNumber,
      courier_code: carrierCode || undefined,
    }),
    cache: "no-store",
  });

  if (!res.ok) return null;
  const json = await res.json();
  const data = json?.data;
  if (!data) return null;

  const events = (data.origin_info?.trackinfo || data.destination_info?.trackinfo || []).map(
    (e: {
      checkpoint_date?: string;
      tracking_detail?: string;
      location?: string;
      checkpoint_delivery_status?: string;
    }) => ({
      date: e.checkpoint_date || "",
      status: e.checkpoint_delivery_status || e.tracking_detail || "",
      location: e.location || "",
      description: e.tracking_detail || "",
    })
  );

  return {
    carrier: data.courier_code || carrierCode || "Unknown",
    status: data.delivery_status || "Unknown",
    events,
    origin: data.origin || "",
    destination: data.destination || "",
    latest_summary: events[0]?.description || "",
    days_in_transit: "",
    sync_time: new Date().toISOString(),
  };
}

/**
 * Track123 free tier (~50 shipments/mo) — accepts courierCode string.
 * Docs: https://docs.track123.com/reference/request
 */
async function trackViaTrack123(
  trackingNumber: string,
  carrierCode: string
): Promise<Normalized | null> {
  const key = process.env.TRACK123_API_KEY;
  if (!key) return null;

  const headers = {
    "Content-Type": "application/json",
    Accept: "application/json",
    "Track123-Api-Secret": key,
  };

  const importPayload = carrierCode
    ? [{ trackNo: trackingNumber, courierCode: carrierCode }]
    : [{ trackNo: trackingNumber }];

  await fetch("https://api.track123.com/gateway/open-api/tk/v2/track/import", {
    method: "POST",
    headers,
    body: JSON.stringify(importPayload),
    cache: "no-store",
  });

  const res = await fetch("https://api.track123.com/gateway/open-api/tk/v2/track/query", {
    method: "POST",
    headers,
    body: JSON.stringify({ trackNos: [trackingNumber] }),
    cache: "no-store",
  });

  if (!res.ok) return null;
  const json = await res.json();

  const rows = Array.isArray(json?.data)
    ? json.data
    : Array.isArray(json?.data?.list)
      ? json.data.list
      : Array.isArray(json?.data?.data)
        ? json.data.data
        : [];

  const row = rows.find(
    (r: { trackNo?: string; trackingNumber?: string }) =>
      (r.trackNo || r.trackingNumber || "") === trackingNumber
  ) || rows[0];

  if (!row) return null;

  const rawEvents =
    row.trackingDetails ||
    row.trackDetails ||
    row.details ||
    row.events ||
    row.trackInfo ||
    [];

  const events: TrackEvent[] = (Array.isArray(rawEvents) ? rawEvents : []).map(
    (e: Record<string, unknown>) => {
      const date = String(e.eventTime || e.time || e.date || e.checkpoint_date || "");
      const description = String(
        e.eventDetail || e.description || e.trackingDetail || e.detail || e.status || ""
      );
      const location = String(e.location || e.address || e.city || "");
      return {
        date,
        status: description,
        location,
        description,
      };
    }
  );

  return {
    carrier: String(row.courierCode || row.courierName || carrierCode || "Unknown"),
    status: String(row.transitStatus || row.status || events[0]?.status || "Unknown"),
    events,
    origin: String(row.originCountry || row.origin || ""),
    destination: String(row.destinationCountry || row.destination || ""),
    latest_summary: events[0]?.description || String(row.lastEvent || ""),
    days_in_transit: "",
    sync_time: new Date().toISOString(),
  };
}

/** Carrier-aware providers that honor Choose Carrier (need free-tier API keys). */
async function trackViaCarrierAware(
  trackingNumber: string,
  carrierCode: string
): Promise<Normalized | null> {
  return (
    (await trackViaTrackingMore(trackingNumber, carrierCode)) ||
    (await trackViaTrack123(trackingNumber, carrierCode))
  );
}

async function resolveTracking(
  provider: string,
  trackingNumber: string,
  carrierCode: string
): Promise<Normalized | null> {
  if (provider === "cainiao") {
    const cainiao = await trackViaCainiao(trackingNumber, carrierCode);
    if (hasUsefulTracking(cainiao)) return cainiao;
    // If a carrier was chosen and a free-quota key exists, try those next.
    if (carrierCode) {
      const aware = await trackViaCarrierAware(trackingNumber, carrierCode);
      if (hasUsefulTracking(aware)) return aware;
    }
    return (
      cainiao ||
      (await trackViaCarrierAware(trackingNumber, carrierCode)) ||
      (await trackVia17Track(trackingNumber, carrierCode))
    );
  }

  if (provider === "wordpress") {
    return trackViaWordpressProxy(trackingNumber, carrierCode);
  }

  if (provider === "17track") {
    return trackVia17Track(trackingNumber, carrierCode);
  }

  if (provider === "trackingmore") {
    return trackViaTrackingMore(trackingNumber, carrierCode);
  }

  if (provider === "track123") {
    return trackViaTrack123(trackingNumber, carrierCode);
  }

  // auto (default): carrier-aware first when selected, then free Cainiao, then key fallbacks
  if (carrierCode) {
    const aware = await trackViaCarrierAware(trackingNumber, carrierCode);
    if (hasUsefulTracking(aware)) return aware;
  }

  const cainiao = await trackViaCainiao(trackingNumber, carrierCode);
  if (hasUsefulTracking(cainiao)) return cainiao;

  return (
    (await trackViaCarrierAware(trackingNumber, carrierCode)) ||
    (await trackVia17Track(trackingNumber, carrierCode)) ||
    (await trackViaWordpressProxy(trackingNumber, carrierCode)) ||
    cainiao
  );
}

export async function POST(req: NextRequest) {
  let body: TrackBody;
  try {
    body = await req.json();
  } catch {
    return badRequest("Invalid JSON body");
  }

  const trackingNumber = (body.tracking_number || "").trim();
  const carrierCode = (body.carrier_code || "").trim();
  const carrierName = (body.carrier_name || "").trim();

  if (!trackingNumber) return badRequest("Please enter a tracking number");
  if (!/^[A-Za-z0-9]{8,40}$/.test(trackingNumber)) {
    return badRequest("Please enter a valid tracking number");
  }

  const cacheKey = `${trackingNumber}|${carrierCode}`.toLowerCase();
  const cached = cacheGet(cacheKey);
  if (cached) {
    const data = carrierName ? { ...cached, carrier: carrierName } : cached;
    return NextResponse.json({ success: true, data, cached: true });
  }

  const provider = (process.env.TRACKING_PROVIDER || "auto").toLowerCase();

  try {
    let data = await resolveTracking(provider, trackingNumber, carrierCode);

    if (!data) {
      return NextResponse.json(
        {
          success: false,
          message: "Unable to track package. Try again later.",
          data: { message: "Unable to track package. Try again later." },
        },
        { status: 502 }
      );
    }

    if (carrierName) {
      data = { ...data, carrier: carrierName };
    }

    cacheSet(cacheKey, data);
    return NextResponse.json({ success: true, data });
  } catch (err) {
    console.error("Track API error:", err);
    return NextResponse.json(
      { success: false, message: "Unable to track package", data: { message: "Unable to track package" } },
      { status: 502 }
    );
  }
}
