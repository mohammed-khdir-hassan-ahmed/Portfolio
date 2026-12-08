"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  Clock,
  Eye,
  Globe,
  LogOut,
  Monitor,
  RefreshCw,
  Search,
  Smartphone,
  Tablet,
} from "lucide-react";

interface VisitRecord {
  id: number;
  ip: string;
  country: string;
  city: string;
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

export default function DashboardPage() {
  const router = useRouter();
  const [data, setData] = React.useState<DashboardData | null>(null);
  const [loading, setLoading] = React.useState(true);
  const [refreshing, setRefreshing] = React.useState(false);
  const [error, setError] = React.useState("");
  const [query, setQuery] = React.useState("");

  const loadData = React.useCallback(
    async (isRefresh = false) => {
      if (isRefresh) setRefreshing(true);
      else setLoading(true);
      setError("");

      try {
        const res = await fetch("/api/visits", { cache: "no-store" });
        if (res.status === 401) {
          router.replace("/login");
          return;
        }
        if (!res.ok) throw new Error("Failed to load visits");
        const json = (await res.json()) as DashboardData;
        setData(json);
      } catch {
        setError("Could not load visitor analytics from Neon database.");
      } finally {
        setLoading(false);
        setRefreshing(false);
      }
    },
    [router]
  );

  React.useEffect(() => {
    loadData(false);
  }, [loadData]);

  async function handleLogout() {
    await fetch("/api/auth/logout", { method: "POST" });
    router.replace("/login");
  }

  const filteredVisits = React.useMemo(() => {
    if (!data?.visits) return [];
    const q = query.trim().toLowerCase();
    if (!q) return data.visits;
    return data.visits.filter((v) =>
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
  }, [data, query]);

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
            <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
              Portfolio Visitor Dashboard
            </h1>
            <p className="text-xs text-muted-foreground sm:text-sm">
              Live visitor logs connected to Neon PostgreSQL
            </p>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => loadData(true)}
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
              {(data?.dbCount ?? 0).toLocaleString("en-US")} logged in DB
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
              Phones & handhelds
            </p>
          </div>

          <div className="rounded-2xl border border-border/80 bg-card/80 p-4 sm:p-5">
            <div className="flex items-center justify-between text-xs text-muted-foreground">
              <span>Desktop / Tablet</span>
              <Monitor className="size-4 text-amber-500" />
            </div>
            <p className="mt-2 font-mono text-2xl font-bold tabular-nums sm:text-3xl">
              {((data?.desktopCount ?? 0) + (data?.tabletCount ?? 0)).toLocaleString("en-US")}
            </p>
            <p className="mt-1 text-[11px] text-muted-foreground">
              {data?.desktopCount ?? 0} desktop · {data?.tabletCount ?? 0} tablet
            </p>
          </div>
        </div>

        {/* Visitor Table */}
        <div className="overflow-hidden rounded-3xl border border-border/80 bg-card/80 shadow-sm">
          <div className="flex flex-col gap-3 border-b border-border/70 p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5">
            <div>
              <h2 className="text-base font-semibold">Visitor Log Table</h2>
              <p className="text-xs text-muted-foreground">
                Showing {filteredVisits.length.toLocaleString("en-US")} of{" "}
                {(data?.visits.length ?? 0).toLocaleString("en-US")} latest visits
              </p>
            </div>

            <div className="relative w-full sm:w-72">
              <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search IP, city, OS, device..."
                className="h-9 w-full rounded-xl border border-border bg-background/80 pr-3 pl-9 text-xs outline-none focus:border-violet-500"
              />
            </div>
          </div>

          {/* Mobile Card List */}
          <div className="divide-y divide-border/60 md:hidden">
            {filteredVisits.length === 0 ? (
              <div className="px-4 py-10 text-center text-sm text-muted-foreground">
                No visitor records found yet.
              </div>
            ) : (
              filteredVisits.map((visit) => (
                <div key={visit.id} className="space-y-2 p-4 text-xs">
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
                    <span className="font-mono text-[11px] text-muted-foreground">
                      #{visit.id}
                    </span>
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
              ))
            )}
          </div>

          {/* Desktop Table */}
          <div className="hidden overflow-x-auto md:block">
            <table className="w-full min-w-[820px] text-left text-xs">
              <thead className="border-b border-border/70 bg-muted/40 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                <tr>
                  <th className="px-4 py-3">#</th>
                  <th className="px-4 py-3">Time</th>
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
                      No visitor records found yet.
                    </td>
                  </tr>
                ) : (
                  filteredVisits.map((visit) => (
                    <tr
                      key={visit.id}
                      className="transition-colors hover:bg-muted/30"
                    >
                      <td className="px-4 py-3 font-mono text-muted-foreground">
                        #{visit.id}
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
                      <td className="px-4 py-3 font-medium">{visit.browser}</td>
                      <td className="px-4 py-3 font-semibold text-foreground">
                        {visit.device_model || "Unknown"}
                      </td>
                      <td className="px-4 py-3">
                        <span className="inline-flex items-center gap-1.5">
                          <Globe className="size-3 text-emerald-500" />
                          {visit.city !== "Unknown"
                            ? `${visit.city}, ${visit.country}`
                            : visit.country}
                        </span>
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
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </main>
  );
}
