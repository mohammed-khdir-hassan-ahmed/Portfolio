import { NextRequest, NextResponse } from "next/server";
import { BASE_VIEWS, ensureVisitsTable, VisitRecord } from "@/lib/db";
import { isAuthenticated } from "@/lib/auth";

function parseUserAgent(ua: string) {
  const lower = ua.toLowerCase();

  let deviceType = "Desktop";
  if (/ipad|tablet|playbook|silk/i.test(ua) || (/android/i.test(ua) && !/mobile/i.test(ua))) {
    deviceType = "Tablet";
  } else if (/mobile|iphone|ipod|android|blackberry|iemobile|opera mini/i.test(ua)) {
    deviceType = "Mobile";
  }

  let os = "Unknown";
  if (/iphone|ipad|ipod/i.test(ua)) os = "iOS";
  else if (/android/i.test(ua)) os = "Android";
  else if (/windows nt/i.test(ua)) os = "Windows";
  else if (/mac os x|macintosh/i.test(ua)) os = "macOS";
  else if (/linux/i.test(ua)) os = "Linux";

  let browser = "Unknown";
  if (/edg\//i.test(ua)) browser = "Edge";
  else if (/opr\/|opera/i.test(ua)) browser = "Opera";
  else if (/samsungbrowser/i.test(ua)) browser = "Samsung Internet";
  else if (/chrome|crios/i.test(ua) && !/edg/i.test(ua)) browser = "Chrome";
  else if (/firefox|fxios/i.test(ua)) browser = "Firefox";
  else if (/safari/i.test(ua) && !/chrome|crios/i.test(ua)) browser = "Safari";
  else if (lower.includes("bot") || lower.includes("crawler")) browser = "Bot";

  let deviceModel = "Unknown";
  if (/iphone/i.test(ua)) {
    const iosMatch = ua.match(/OS (\d+_\d+)/i);
    deviceModel = iosMatch
      ? `iPhone (iOS ${iosMatch[1].replace("_", ".")})`
      : "iPhone";
  } else if (/ipad/i.test(ua)) {
    deviceModel = "iPad";
  } else if (/android/i.test(ua)) {
    const androidModelMatch = ua.match(/Android [^;]+;\s*([^;)]+?)(?:\s+Build\/|\))/i);
    const rawModel = androidModelMatch?.[1]?.trim();
    if (rawModel && rawModel !== "K" && rawModel.toLowerCase() !== "wv") {
      if (/^SM-/i.test(rawModel)) deviceModel = `Samsung ${rawModel}`;
      else if (/redmi|poco|mi\s/i.test(rawModel)) deviceModel = `Xiaomi ${rawModel}`;
      else if (/pixel/i.test(rawModel)) deviceModel = `Google ${rawModel}`;
      else if (/huawei|els-|vog-|ane-|mar-/i.test(rawModel)) deviceModel = `Huawei ${rawModel}`;
      else if (/cph|oppo/i.test(rawModel)) deviceModel = `OPPO ${rawModel}`;
      else if (/vivo|v2\d{3}/i.test(rawModel)) deviceModel = `Vivo ${rawModel}`;
      else if (/oneplus|le2\d{3}|ne2\d{3}/i.test(rawModel)) deviceModel = `OnePlus ${rawModel}`;
      else if (/rmx|realme/i.test(rawModel)) deviceModel = `Realme ${rawModel}`;
      else deviceModel = rawModel;
    } else {
      deviceModel = "Android Phone";
    }
  } else if (/macintosh|mac os x/i.test(ua)) {
    deviceModel = "Mac / MacBook";
  } else if (/windows nt/i.test(ua)) {
    deviceModel = "Windows PC";
  } else if (/linux/i.test(ua)) {
    deviceModel = "Linux PC";
  }

  return { deviceType, deviceModel, os, browser };
}

export async function POST(request: NextRequest) {
  try {
    const sql = await ensureVisitsTable();

    let body: {
      screen?: string;
      language?: string;
      referrer?: string;
      path?: string;
      deviceModel?: string;
    } = {};
    try {
      body = (await request.json()) as typeof body;
    } catch {
      // Optional JSON body
    }

    const forwarded = request.headers.get("x-forwarded-for");
    const ip =
      (forwarded ? forwarded.split(",")[0]?.trim() : null) ||
      request.headers.get("x-real-ip") ||
      "Unknown";

    const country = decodeURIComponent(
      request.headers.get("x-vercel-ip-country") || "Unknown"
    );
    const city = decodeURIComponent(
      request.headers.get("x-vercel-ip-city") || "Unknown"
    );
    const latitude = (request.headers.get("x-vercel-ip-latitude") || "").trim();
    const longitude = (request.headers.get("x-vercel-ip-longitude") || "").trim();
    const userAgent = request.headers.get("user-agent") || "";
    const { deviceType, deviceModel: parsedModel, os, browser } = parseUserAgent(userAgent);
    const chModel = request.headers
      .get("sec-ch-ua-model")
      ?.replace(/^"|"$/g, "")
      .trim();
    const clientModel = body.deviceModel?.trim() || chModel;
    const deviceModel =
      clientModel && clientModel !== "Unknown"
        ? clientModel.slice(0, 80)
        : parsedModel;

    const referrer =
      body.referrer?.trim() ||
      request.headers.get("referer") ||
      "Direct";
    const screen = body.screen?.slice(0, 40) || "Unknown";
    const language =
      body.language?.slice(0, 40) ||
      request.headers.get("accept-language")?.split(",")[0] ||
      "Unknown";
    const path = body.path?.slice(0, 120) || "/";

    const inserted = await sql`
      INSERT INTO portfolio_visits (
        ip, country, city, latitude, longitude, device_type, device_model, os, browser,
        user_agent, referrer, screen, language, path
      )
      VALUES (
        ${ip}, ${country}, ${city}, ${latitude}, ${longitude}, ${deviceType}, ${deviceModel}, ${os}, ${browser},
        ${userAgent.slice(0, 300)}, ${referrer.slice(0, 200)}, ${screen}, ${language}, ${path}
      )
      RETURNING id
    `;

    const visitId = Number(inserted[0]?.id ?? 0);
    const rows = await sql`SELECT COUNT(*)::int AS total FROM portfolio_visits`;
    const dbCount = Number(rows[0]?.total ?? 0);

    return NextResponse.json({
      ok: true,
      id: visitId,
      count: BASE_VIEWS + dbCount,
    });
  } catch (error) {
    console.error("POST /api/visits error:", error);
    return NextResponse.json(
      { ok: false, error: "Failed to record visit" },
      { status: 500 }
    );
  }
}

export async function PATCH(request: NextRequest) {
  try {
    const body = (await request.json()) as {
      id?: number;
      latitude?: number;
      longitude?: number;
    };

    const id = Number(body.id);
    const lat = Number(body.latitude);
    const lng = Number(body.longitude);

    if (
      !Number.isInteger(id) ||
      id <= 0 ||
      !Number.isFinite(lat) ||
      !Number.isFinite(lng) ||
      lat < -90 ||
      lat > 90 ||
      lng < -180 ||
      lng > 180
    ) {
      return NextResponse.json({ ok: false }, { status: 400 });
    }

    const sql = await ensureVisitsTable();
    await sql`
      UPDATE portfolio_visits
      SET latitude = ${lat.toFixed(6)}, longitude = ${lng.toFixed(6)}
      WHERE id = ${id}
    `;

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ ok: false }, { status: 500 });
  }
}

export async function GET() {
  const authed = await isAuthenticated();
  if (!authed) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const sql = await ensureVisitsTable();

    const [statsRow] = await sql`
      SELECT
        COUNT(*)::int AS db_count,
        COUNT(*) FILTER (WHERE visited_at >= NOW() - INTERVAL '24 hours')::int AS today_count,
        COUNT(*) FILTER (WHERE device_type = 'Mobile')::int AS mobile_count,
        COUNT(*) FILTER (WHERE device_type = 'Desktop')::int AS desktop_count,
        COUNT(*) FILTER (WHERE device_type = 'Tablet')::int AS tablet_count
      FROM portfolio_visits
    `;

    const visits = (await sql`
      SELECT
        id, ip, country, city, latitude, longitude, device_type, device_model, os, browser,
        user_agent, referrer, screen, language, path, visited_at
      FROM portfolio_visits
      ORDER BY visited_at DESC
      LIMIT 200
    `) as VisitRecord[];

    const dbCount = Number(statsRow?.db_count ?? 0);

    return NextResponse.json({
      total: BASE_VIEWS + dbCount,
      dbCount,
      todayCount: Number(statsRow?.today_count ?? 0),
      mobileCount: Number(statsRow?.mobile_count ?? 0),
      desktopCount: Number(statsRow?.desktop_count ?? 0),
      tabletCount: Number(statsRow?.tablet_count ?? 0),
      visits,
    });
  } catch (error) {
    console.error("GET /api/visits error:", error);
    return NextResponse.json(
      { error: "Failed to load visits" },
      { status: 500 }
    );
  }
}
