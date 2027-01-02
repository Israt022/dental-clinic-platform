"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  Bell,
  CalendarCheck,
  CalendarClock,
  CalendarPlus,
  CalendarX2,
  CheckCheck,
  ClipboardList,
  Loader2,
  UserCheck,
} from "lucide-react";
import { supabase } from "@/lib/supabase";
import {
  getNotifications,
  getUnreadNotificationCount,
  markAllNotificationsRead,
  markNotificationRead,
  type NotificationRecord,
} from "@/services/notifications";

function formatRelativeTime(iso: string) {
  const diffMs = Date.now() - new Date(iso).getTime();
  const mins = Math.floor(diffMs / 60_000);
  if (mins < 1) return "Just now";
  if (mins < 60) return `${mins}m ago`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs}h ago`;
  const days = Math.floor(hrs / 24);
  return `${days}d ago`;
}

function renderTypeIcon(type: string) {
  switch (type) {
    case "APPOINTMENT_CANCELLED":
      return <CalendarX2 className="h-4 w-4 text-crimson" />;
    case "PATIENT_CHECKED_IN":
      return <UserCheck className="h-4 w-4 text-emerald-600" />;
    case "TREATMENT_PLAN_RESPONSE":
      return <ClipboardList className="h-4 w-4 text-teal" />;
    case "SCHEDULE_UPDATE":
      return <CalendarClock className="h-4 w-4 text-amber-600" />;
    case "NEW_FOLLOW_UP_APPOINTMENT":
      return <CalendarPlus className="h-4 w-4 text-teal" />;
    default:
      if (type.includes("TREATMENT")) {
        return <ClipboardList className="h-4 w-4 text-teal" />;
      }
      return <CalendarCheck className="h-4 w-4 text-teal" />;
  }
}

export function NotificationBell() {
  const router = useRouter();
  const pathname = usePathname();
  const wrapperRef = useRef<HTMLDivElement | null>(null);

  const [open, setOpen] = useState(false);
  const [unreadCount, setUnreadCount] = useState(0);
  const [items, setItems] = useState<NotificationRecord[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const isDoctorRoute = pathname.startsWith("/doctor");

  const loadUnreadCount = useCallback(async () => {
    try {
      const count = await getUnreadNotificationCount();
      setUnreadCount(count);
    } catch {
      // Silently ignore when unauthenticated
    }
  }, []);

  const loadList = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await getNotifications({ page: 1, limit: 8 });
      setItems(res.notifications);
      setUnreadCount(res.unreadCount);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Unable to load notifications.",
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadUnreadCount();
  }, [loadUnreadCount]);

  // Realtime updates for newly inserted notifications
  useEffect(() => {
    const channel = supabase
      .channel("dashboard-notifications-bell")
      .on(
        "postgres_changes",
        { event: "INSERT", schema: "public", table: "notifications" },
        () => {
          void loadUnreadCount();
          if (open) void loadList();
        },
      )
      .subscribe();

    return () => {
      void supabase.removeChannel(channel);
    };
  }, [loadUnreadCount, loadList, open]);

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", handleOutside);
    document.addEventListener("keydown", handleEsc);
    return () => {
      document.removeEventListener("mousedown", handleOutside);
      document.removeEventListener("keydown", handleEsc);
    };
  }, []);

  const handleToggle = () => {
    const next = !open;
    setOpen(next);
    if (next) void loadList();
  };

  const handleClickItem = async (item: NotificationRecord) => {
    if (!item.isRead) {
      try {
        await markNotificationRead(item.id);
        setItems((prev) =>
          prev.map((n) => (n.id === item.id ? { ...n, isRead: true } : n)),
        );
        setUnreadCount((c) => Math.max(0, c - 1));
      } catch {
        // Still allow navigation
      }
    }
    setOpen(false);
    if (item.actionUrl) {
      router.push(item.actionUrl);
    }
  };

  const handleMarkAllRead = async () => {
    try {
      await markAllNotificationsRead();
      setItems((prev) => prev.map((n) => ({ ...n, isRead: true })));
      setUnreadCount(0);
    } catch {
      // ignore
    }
  };

  return (
    <div ref={wrapperRef} className="relative">
      <button
        type="button"
        onClick={handleToggle}
        aria-label="Notifications"
        aria-expanded={open}
        className="relative flex min-h-10 min-w-10 items-center justify-center rounded-xl border border-border-clinical text-navy-muted transition-colors hover:bg-ice hover:text-navy focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal"
      >
        <Bell className="size-[18px]" aria-hidden />
        {unreadCount > 0 && (
          <span className="absolute right-2 top-2 size-2 rounded-full bg-crimson ring-2 ring-canvas" />
        )}
      </button>

      {open && (
        <div className="absolute right-0 z-50 mt-2 w-80 max-w-[calc(100vw-2rem)] overflow-hidden rounded-2xl border border-border-clinical bg-white shadow-xl sm:w-96">
          <div className="flex items-center justify-between border-b border-border-clinical px-4 py-3">
            <div className="flex items-center gap-2">
              <h3 className="text-sm font-bold text-navy">Notifications</h3>
              {unreadCount > 0 && (
                <span className="rounded-full bg-mint px-2 py-0.5 text-[10px] font-bold text-teal tabular-nums">
                  {unreadCount} new
                </span>
              )}
            </div>
            {unreadCount > 0 && (
              <button
                type="button"
                onClick={() => void handleMarkAllRead()}
                className="inline-flex items-center gap-1 text-[11px] font-semibold text-teal hover:underline"
              >
                <CheckCheck className="h-3.5 w-3.5" />
                Mark all read
              </button>
            )}
          </div>

          <div className="max-h-80 overflow-y-auto">
            {loading ? (
              <div className="flex items-center justify-center py-8 text-navy-muted">
                <Loader2 className="h-5 w-5 animate-spin text-teal" />
              </div>
            ) : error ? (
              <div className="p-4 text-center text-xs text-rose-600">
                <p>{error}</p>
                <button
                  type="button"
                  onClick={() => void loadList()}
                  className="mt-2 font-semibold text-teal hover:underline"
                >
                  Retry
                </button>
              </div>
            ) : items.length === 0 ? (
              <p className="p-6 text-center text-xs text-navy-muted">
                No notifications yet.
              </p>
            ) : (
              <ul className="divide-y divide-border-clinical">
                {items.map((item) => (
                  <li key={item.id}>
                    <button
                      type="button"
                      onClick={() => void handleClickItem(item)}
                      className={`flex w-full items-start gap-3 px-4 py-3 text-left transition hover:bg-ice ${
                        !item.isRead ? "bg-mint/40" : "bg-white"
                      }`}
                    >
                      <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-ice">
                        {renderTypeIcon(item.type)}
                      </span>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-2">
                          <p className="truncate text-xs font-bold text-navy">
                            {item.title}
                          </p>
                          {!item.isRead && (
                            <span className="size-2 shrink-0 rounded-full bg-crimson" />
                          )}
                        </div>
                        <p className="mt-0.5 line-clamp-2 text-[11px] text-navy-muted">
                          {item.message}
                        </p>
                        <p className="mt-1 text-[10px] text-slate-400">
                          {formatRelativeTime(item.createdAt)}
                        </p>
                      </div>
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>

          {isDoctorRoute && (
            <div className="border-t border-border-clinical bg-ice/50 px-4 py-2.5 text-center">
              <Link
                href="/doctor/notifications"
                onClick={() => setOpen(false)}
                className="text-xs font-semibold text-teal hover:underline"
              >
                View all notifications
              </Link>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
