"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  Bell,
  BellRing,
  CheckCheck,
  Clock,
  Eye,
  Globe,
  LogOut,
  MapPin,
  Monitor,
  RefreshCw,
  Search,
  Smartphone,
  Sparkles,
  Tablet,
  X,
} from "lucide-react";

interface VisitRecord {
  id: number;
  ip: string;
  country: string;
  city: string;
  latitude?: string;
  longitude?: string;
  device_type: string;
  device_model: string;
  os: string;
  browser: string;
  user_agent: string;
  referrer: string;
  screen: string;
  language: string;
  path: string;
  visited_at: string;
}

interface DashboardData {
  total: number;
  dbCount: number;
  todayCount: number;
  mobileCount: number;
  desktopCount: number;
  tabletCount: number;
  visits: VisitRecord[];
}

interface GroupedVisit extends VisitRecord {
  visitCount: number;
}

const LAST_SEEN_KEY = "portfolio_dashboard_last_seen_id";

function getGoogleMapsUrl(visit: VisitRecord): string | null {
  if (visit.latitude && visit.longitude) {
    return `https://www.google.com/maps?q=${encodeURIComponent(
      `${visit.latitude},${visit.longitude}`
    )}`;
  }
  if (visit.city && visit.city !== "Unknown") {
    const q =
      visit.country && visit.country !== "Unknown"
        ? `${visit.city}, ${visit.country}`
        : visit.city;
    return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`;
  }
  if (visit.country && visit.country !== "Unknown") {
    return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
      visit.country
    )}`;
  }
  return null;
}

export default function DashboardPage() {
  const router = useRouter();
  const [data, setData] = React.useState<DashboardData | null>(null);
  const [loading, setLoading] = React.useState(true);
  const [refreshing, setRefreshing] = React.useState(false);
  const [error, setError] = React.useState("");
  const [query, setQuery] = React.useState("");
  const [filterMode, setFilterMode] = React.useState<"all" | "new">("all");
  const [lastSeenId, setLastSeenId] = React.useState<number>(0);
  const [toastVisit, setToastVisit] = React.useState<VisitRecord | null>(null);
  const [notifPermission, setNotifPermission] = React.useState<string>("default");
  const prevTopIdRef = React.useRef<number | null>(null);

  React.useEffect(() => {
    try {
      const saved = Number(window.localStorage.getItem(LAST_SEEN_KEY) || "0");
      if (saved > 0) setLastSeenId(saved);
    } catch {}
    if (typeof window !== "undefined" && "Notification" in window) {
      setNotifPermission(Notification.permission);
    }
  }, []);

  const triggerNewVisitAlert = React.useCallback((visit: VisitRecord) => {
    setToastVisit(visit);
    if (
      typeof window !== "undefined" &&
      "Notification" in window &&
      Notification.permission === "granted"
    ) {
      try {
        new Notification("New Portfolio Visitor!", {
          body: `${visit.device_model || visit.device_type} · ${
            visit.city !== "Unknown" ? `${visit.city}, ${visit.country}` : visit.country
          }`,
        });
      } catch {}
    }
  }, []);

  const loadData = React.useCallback(
    async (mode: "initial" | "manual" | "poll" = "initial") => {
      if (mode === "manual") setRefreshing(true);
      else if (mode === "initial") setLoading(true);

      try {
        const res = await fetch("/api/visits", { cache: "no-store" });
        if (res.status === 401) {
          router.replace("/login");
          return;
        }
        if (!res.ok) throw new Error("Failed to load visits");
        const json = (await res.json()) as DashboardData;
        setError("");
        setData(json);

        const newest = json.visits[0];
        if (newest) {
          if (
            prevTopIdRef.current !== null &&
            newest.id > prevTopIdRef.current
          ) {
            triggerNewVisitAlert(newest);
          }
          prevTopIdRef.current = newest.id;
        }
      } catch {
        if (mode !== "poll") {
          setError("Could not load visitor analytics from Neon database.");
        }
      } finally {
        if (mode === "initial") setLoading(false);
        if (mode === "manual") setRefreshing(false);
      }
    },
    [router, triggerNewVisitAlert]
  );

  React.useEffect(() => {
    loadData("initial");
    const interval = setInterval(() => {
      loadData("poll");
    }, 10000);
    return () => clearInterval(interval);
  }, [loadData]);

  async function enableBrowserNotifications() {
    if (typeof window === "undefined" || !("Notification" in window)) return;
    const perm = await Notification.requestPermission();
    setNotifPermission(perm);
  }

  function markAllAsSeen() {
    const topId = data?.visits[0]?.id ?? 0;
    if (topId > 0) {
      setLastSeenId(topId);
      try {
        window.localStorage.setItem(LAST_SEEN_KEY, String(topId));
      } catch {}
    }
    setToastVisit(null);
  }

  async function handleLogout() {
    await fetch("/api/auth/logout", { method: "POST" });
    router.replace("/login");
  }

  const groupedVisits = React.useMemo<GroupedVisit[]>(() => {
    if (!data?.visits) return [];
    const map = new Map<string, GroupedVisit>();
    for (const v of data.visits) {
      // Normalize legacy slash-separated iPhone names into clean single name
      const cleanModel = (v.device_model || "Unknown").split(" / ")[0].trim();
      const key = `${v.ip}|${cleanModel}|${v.os}|${v.browser}`;
      const existing = map.get(key);
      if (existing) {
        existing.visitCount += 1;
        if (v.id > existing.id) {
          existing.id = v.id;
          existing.visited_at = v.visited_at;
        }
      } else {
        map.set(key, {
          ...v,
          device_model: cleanModel,
          visitCount: 1,
        });
      }
    }
    return Array.from(map.values()).sort((a, b) => b.id - a.id);
  }, [data]);

  const newVisitsCount = React.useMemo(() => {
    return groupedVisits.filter((v) => v.id > lastSeenId).length;
  }, [groupedVisits, lastSeenId]);

  const filteredVisits = React.useMemo(() => {
    let list = groupedVisits;
    if (filterMode === "new") {
      list = list.filter((v) => v.id > lastSeenId);
    }
    const q = query.trim().toLowerCase();
    if (!q) return list;
    return list.filter((v) =>
      [
        v.ip,
        v.country,
        v.city,
        v.device_type,
        v.device_model,
        v.os,
        v.browser,
        v.referrer,
        v.language,
        v.screen,
      ]
        .join(" ")
        .toLowerCase()
        .includes(q)
    );
  }, [groupedVisits, query, filterMode, lastSeenId]);

  if (loading) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-background text-foreground">
        <div className="flex items-center gap-3 text-sm text-muted-foreground">
          <RefreshCw className="size-4 animate-spin" />
          Loading portfolio analytics...
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-background px-4 py-8 text-foreground sm:px-6 lg:px-8">
      {/* Live New Visit Toast Notification */}
      {toastVisit && (
        <div className="fixed top-4 right-4 z-50 w-[calc(100vw-2rem)] max-w-sm rounded-2xl border border-emerald-500/40 bg-card/95 p-4 shadow-2xl backdrop-blur-xl">
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-start gap-3">
              <div className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-emerald-500/15 text-emerald-500">
                <BellRing className="size-4 animate-bounce" />
              </div>
              <div className="space-y-0.5 text-xs">
                <p className="font-semibold text-emerald-600 dark:text-emerald-400">
                  سەردانکەری نوێ هات!
                </p>
                <p className="font-semibold text-foreground">
                  {toastVisit.device_model || toastVisit.device_type}
                </p>
                <p className="text-muted-foreground">
                  {toastVisit.city !== "Unknown"
                    ? `${toastVisit.city}, ${toastVisit.country}`
                    : toastVisit.country}{" "}
                  · {toastVisit.browser}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setToastVisit(null)}
              aria-label="Dismiss notification"
              className="text-muted-foreground hover:text-foreground"
            >
              <X className="size-4" />
            </button>
          </div>
        </div>
      )}

      <div className="mx-auto max-w-7xl space-y-6">
        {/* Header */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <Link
              href="/"
              className="mb-2 inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              <ArrowLeft className="size-3.5" />
              Back to Portfolio
            </Link>
            <div className="flex flex-wrap items-center gap-2.5">
              <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
                Portfolio Visitor Dashboard
              </h1>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 text-[11px] font-medium text-emerald-600 dark:text-emerald-400">
                <span className="size-1.5 rounded-full bg-emerald-500 animate-pulse" />
                Live
              </span>
            </div>
            <p className="text-xs text-muted-foreground sm:text-sm">
              Live visitor logs connected to Neon PostgreSQL
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {notifPermission !== "granted" && (
              <button
                type="button"
                onClick={enableBrowserNotifications}
                className="inline-flex h-10 items-center gap-2 rounded-xl border border-violet-500/30 bg-violet-500/10 px-3.5 text-xs font-medium text-violet-600 transition-colors hover:bg-violet-500/20 dark:text-violet-400"
              >
                <Bell className="size-3.5" />
                Enable Alerts
              </button>
            )}
            {newVisitsCount > 0 && (
              <button
                type="button"
                onClick={markAllAsSeen}
                className="inline-flex h-10 items-center gap-2 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-3.5 text-xs font-medium text-emerald-600 transition-colors hover:bg-emerald-500/20 dark:text-emerald-400"
              >
                <CheckCheck className="size-3.5" />
                Mark {newVisitsCount} Seen
              </button>
            )}
            <button
              type="button"
              onClick={() => loadData("manual")}
              disabled={refreshing}
              className="inline-flex h-10 items-center gap-2 rounded-xl border border-border bg-card px-4 text-xs font-medium transition-colors hover:bg-accent disabled:opacity-60"
            >
              <RefreshCw
                className={`size-3.5 ${refreshing ? "animate-spin" : ""}`}
              />
              Refresh
            </button>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex h-10 items-center gap-2 rounded-xl border border-destructive/30 bg-destructive/10 px-4 text-xs font-medium text-destructive transition-colors hover:bg-destructive/20"
            >
              <LogOut className="size-3.5" />
              Logout
            </button>
          </div>
        </div>

        {error && (
          <div className="rounded-2xl border border-destructive/30 bg-destructive/10 p-4 text-sm text-destructive">
            {error}
          </div>
        )}

        {/* Summary Cards */}
        <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          <div className="rounded-2xl border border-border/80 bg-card/80 p-4 sm:p-5">
            <div className="flex items-center justify-between text-xs text-muted-foreground">
              <span>Total Views</span>
              <Eye className="size-4 text-emerald-500" />
            </div>
            <p className="mt-2 font-mono text-2xl font-bold tabular-nums sm:text-3xl">
              {(data?.total ?? 0).toLocaleString("en-US")}
            </p>
            <p className="mt-1 text-[11px] text-muted-foreground">
              {newVisitsCount > 0 ? `${newVisitsCount} new unseen` : "All caught up"}
            </p>
          </div>

          <div className="rounded-2xl border border-border/80 bg-card/80 p-4 sm:p-5">
            <div className="flex items-center justify-between text-xs text-muted-foreground">
              <span>Last 24 Hours</span>
              <Clock className="size-4 text-violet-500" />
            </div>
            <p className="mt-2 font-mono text-2xl font-bold tabular-nums sm:text-3xl">
              {(data?.todayCount ?? 0).toLocaleString("en-US")}
            </p>
            <p className="mt-1 text-[11px] text-muted-foreground">
              Recent visits
            </p>
          </div>

          <div className="rounded-2xl border border-border/80 bg-card/80 p-4 sm:p-5">
            <div className="flex items-center justify-between text-xs text-muted-foreground">
              <span>Mobile Visitors</span>
              <Smartphone className="size-4 text-sky-500" />
            </div>
            <p className="mt-2 font-mono text-2xl font-bold tabular-nums sm:text-3xl">
              {(data?.mobileCount ?? 0).toLocaleString("en-US")}
            </p>
            <p className="mt-1 text-[11px] text-muted-foreground">
              Phones &amp; handhelds
            </p>
          </div>

          <div className="rounded-2xl border border-border/80 bg-card/80 p-4 sm:p-5">
            <div className="flex items-center justify-between text-xs text-muted-foreground">
              <span>Desktop / Tablet</span>
              <Monitor className="size-4 text-amber-500" />
            </div>
            <p className="mt-2 font-mono text-2xl font-bold tabular-nums sm:text-3xl">
              {(
                (data?.desktopCount ?? 0) + (data?.tabletCount ?? 0)
              ).toLocaleString("en-US")}
            </p>
            <p className="mt-1 text-[11px] text-muted-foreground">
              {data?.desktopCount ?? 0} desktop · {data?.tabletCount ?? 0} tablet
            </p>
          </div>
        </div>

        {/* Visitor Table */}
        <div className="overflow-hidden rounded-3xl border border-border/80 bg-card/80 shadow-sm">
          <div className="flex flex-col gap-3 border-b border-border/70 p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5">
            <div className="flex flex-wrap items-center gap-3">
              <div>
                <h2 className="text-base font-semibold">Visitor Log Table</h2>
                <p className="text-xs text-muted-foreground">
                  Showing {filteredVisits.length.toLocaleString("en-US")} unique devices (
                  {(data?.visits.length ?? 0).toLocaleString("en-US")} total visits)
                </p>
              </div>

              <div className="inline-flex rounded-xl border border-border bg-secondary/50 p-0.5 text-xs">
                <button
                  type="button"
                  onClick={() => setFilterMode("all")}
                  className={`rounded-lg px-3 py-1 font-medium transition-colors ${
                    filterMode === "all"
                      ? "bg-background text-foreground shadow-sm"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  All ({groupedVisits.length})
                </button>
                <button
                  type="button"
                  onClick={() => setFilterMode("new")}
                  className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1 font-medium transition-colors ${
                    filterMode === "new"
                      ? "bg-emerald-500 text-white shadow-sm"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  <Sparkles className="size-3" />
                  New ({newVisitsCount})
                </button>
              </div>
            </div>

            <div className="relative w-full sm:w-72">
              <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search phone, IP, city, OS..."
                className="h-9 w-full rounded-xl border border-border bg-background/80 pr-3 pl-9 text-xs outline-none focus:border-violet-500"
              />
            </div>
          </div>

          {/* Mobile Card List */}
          <div className="divide-y divide-border/60 md:hidden">
            {filteredVisits.length === 0 ? (
              <div className="px-4 py-10 text-center text-sm text-muted-foreground">
                No visitor records found.
              </div>
            ) : (
              filteredVisits.map((visit) => {
                const isNew = visit.id > lastSeenId;
                return (
                  <div
                    key={visit.id}
                    className={`space-y-2 p-4 text-xs ${
                      isNew ? "bg-emerald-500/5" : ""
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 font-semibold text-foreground">
                        {visit.device_type === "Mobile" ? (
                          <Smartphone className="size-3.5 text-sky-500" />
                        ) : visit.device_type === "Tablet" ? (
                          <Tablet className="size-3.5 text-violet-500" />
                        ) : (
                          <Monitor className="size-3.5 text-amber-500" />
                        )}
                        {visit.device_model || "Unknown"}
                      </span>
                      <div className="flex items-center gap-1.5">
                        <span className="rounded-full border border-violet-500/30 bg-violet-500/10 px-2 py-0.5 font-mono text-[10px] font-bold text-violet-600 dark:text-violet-400">
                          {visit.visitCount}×
                        </span>
                        {isNew && (
                          <span className="rounded-full bg-emerald-500 px-2 py-0.5 text-[10px] font-bold text-white">
                            NEW
                          </span>
                        )}
                      </div>
                    </div>
                    <div className="flex flex-wrap items-center gap-2 text-[11px] text-muted-foreground">
                      <span className="rounded-full border border-border bg-background px-2 py-0.5">
                        {visit.device_type} · {visit.os} · {visit.browser}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Globe className="size-3 text-emerald-500" />
                        {visit.city !== "Unknown"
                          ? `${visit.city}, ${visit.country}`
                          : visit.country}
                      </span>
                      {getGoogleMapsUrl(visit) && (
                        <a
                          href={getGoogleMapsUrl(visit)!}
                          target="_blank"
                          rel="noreferrer noopener"
                          className="inline-flex items-center gap-1 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2 py-0.5 font-medium text-emerald-600 transition-colors hover:bg-emerald-500/20 dark:text-emerald-400"
                        >
                          <MapPin className="size-3" />
                          Google Maps
                        </a>
                      )}
                    </div>
                    <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] text-muted-foreground">
                      <span>{visit.ip}</span>
                      <span>
                        {new Date(visit.visited_at).toLocaleString("en-US", {
                          month: "short",
                          day: "2-digit",
                          hour: "2-digit",
                          minute: "2-digit",
                        })}
                      </span>
                    </div>
                  </div>
                );
              })
            )}
          </div>

          {/* Desktop Table */}
          <div className="hidden overflow-x-auto md:block">
            <table className="w-full min-w-[860px] text-left text-xs">
              <thead className="border-b border-border/70 bg-muted/40 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                <tr>
                  <th className="px-4 py-3">Visits</th>
                  <th className="px-4 py-3">Last Seen</th>
                  <th className="px-4 py-3">Device Model</th>
                  <th className="px-4 py-3">Device &amp; OS</th>
                  <th className="px-4 py-3">Browser</th>
                  <th className="px-4 py-3">Location</th>
                  <th className="px-4 py-3">IP Address</th>
                  <th className="px-4 py-3">Screen / Lang</th>
                  <th className="px-4 py-3">Referrer</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border/60">
                {filteredVisits.length === 0 ? (
                  <tr>
                    <td
                      colSpan={9}
                      className="px-4 py-10 text-center text-sm text-muted-foreground"
                    >
                      No visitor records found.
                    </td>
                  </tr>
                ) : (
                  filteredVisits.map((visit) => {
                    const isNew = visit.id > lastSeenId;
                    return (
                      <tr
                        key={visit.id}
                        className={`transition-colors hover:bg-muted/30 ${
                          isNew ? "bg-emerald-500/5" : ""
                        }`}
                      >
                        <td className="px-4 py-3 font-mono">
                          <div className="flex items-center gap-1.5">
                            <span className="rounded-full border border-violet-500/30 bg-violet-500/10 px-2 py-0.5 text-[11px] font-bold text-violet-600 dark:text-violet-400">
                              {visit.visitCount}×
                            </span>
                            {isNew && (
                              <span className="rounded-full bg-emerald-500 px-1.5 py-0.5 text-[9px] font-bold text-white">
                                NEW
                              </span>
                            )}
                          </div>
                        </td>
                        <td className="px-4 py-3 whitespace-nowrap font-mono">
                          {new Date(visit.visited_at).toLocaleString("en-US", {
                            month: "short",
                            day: "2-digit",
                            hour: "2-digit",
                            minute: "2-digit",
                            second: "2-digit",
                          })}
                        </td>
                        <td className="px-4 py-3 font-semibold text-foreground">
                          {visit.device_model || "Unknown"}
                        </td>
                        <td className="px-4 py-3">
                          <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-background px-2.5 py-0.5 font-medium">
                            {visit.device_type === "Mobile" ? (
                              <Smartphone className="size-3 text-sky-500" />
                            ) : visit.device_type === "Tablet" ? (
                              <Tablet className="size-3 text-violet-500" />
                            ) : (
                              <Monitor className="size-3 text-amber-500" />
                            )}
                            {visit.device_type} · {visit.os}
                          </span>
                        </td>
                        <td className="px-4 py-3 font-medium">
                          {visit.browser}
                        </td>
                        <td className="px-4 py-3">
                          <div className="flex items-center gap-2">
                            <span className="inline-flex items-center gap-1.5">
                              <Globe className="size-3 text-emerald-500" />
                              {visit.city !== "Unknown"
                                ? `${visit.city}, ${visit.country}`
                                : visit.country}
                            </span>
                            {getGoogleMapsUrl(visit) && (
                              <a
                                href={getGoogleMapsUrl(visit)!}
                                target="_blank"
                                rel="noreferrer noopener"
                                title="Open approximate location in Google Maps"
                                className="inline-flex items-center gap-1 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2 py-0.5 text-[10px] font-semibold text-emerald-600 transition-colors hover:bg-emerald-500/20 dark:text-emerald-400"
                              >
                                <MapPin className="size-3" />
                                Map
                              </a>
                            )}
                          </div>
                        </td>
                        <td className="px-4 py-3 font-mono text-muted-foreground">
                          {visit.ip}
                        </td>
                        <td className="px-4 py-3 font-mono text-muted-foreground">
                          {visit.screen} · {visit.language}
                        </td>
                        <td
                          className="max-w-[180px] truncate px-4 py-3 text-muted-foreground"
                          title={visit.referrer}
                        >
                          {visit.referrer}
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </main>
  );
}
