"use client";

import React, { useCallback, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import {
  Bell,
  CalendarCheck,
  CalendarClock,
  CalendarPlus,
  CalendarX2,
  CheckCheck,
  ClipboardList,
  RefreshCw,
  UserCheck,
} from "lucide-react";
import {
  getNotifications,
  markAllNotificationsRead,
  markNotificationRead,
  type NotificationRecord,
} from "@/services/notifications";
import { PaginationBar } from "@/components/shared/PaginationBar";

const LIMIT = 15;

function renderNotificationIcon(type: string) {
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

export default function DoctorNotificationsPage() {
  const router = useRouter();
  const [items, setItems] = useState<NotificationRecord[]>([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await getNotifications({ page, limit: LIMIT });
      setItems(res.notifications);
      setUnreadCount(res.unreadCount);
      setTotal(res.meta.total);
      setTotalPages(res.meta.totalPages);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Failed to load notifications.",
      );
    } finally {
      setLoading(false);
    }
  }, [page]);

  useEffect(() => {
    void load();
  }, [load]);

  const handleMarkAllRead = async () => {
    try {
      await markAllNotificationsRead();
      toast.success("All notifications marked as read.");
      await load();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Update failed.");
    }
  };

  const handleOpen = async (item: NotificationRecord) => {
    if (!item.isRead) {
      await markNotificationRead(item.id).catch(() => {});
      setItems((prev) =>
        prev.map((n) => (n.id === item.id ? { ...n, isRead: true } : n)),
      );
      setUnreadCount((c) => Math.max(0, c - 1));
    }
    if (item.actionUrl) router.push(item.actionUrl);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="flex size-10 items-center justify-center rounded-xl bg-teal/10 text-teal">
            <Bell className="size-5" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-navy">Notifications</h1>
            <p className="text-xs text-navy-muted">
              {unreadCount} unread notification{unreadCount === 1 ? "" : "s"}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {unreadCount > 0 && (
            <button
              type="button"
              onClick={() => void handleMarkAllRead()}
              className="inline-flex items-center gap-1.5 rounded-xl bg-teal px-3.5 py-2 text-xs font-semibold text-white hover:bg-teal-hover"
            >
              <CheckCheck className="h-3.5 w-3.5" />
              Mark all read
            </button>
          )}
          <button
            type="button"
            onClick={() => void load()}
            className="inline-flex items-center gap-1.5 rounded-xl border border-border-clinical bg-white px-3.5 py-2 text-xs font-semibold text-navy hover:bg-ice"
          >
            <RefreshCw className="h-3.5 w-3.5" />
            Refresh
          </button>
        </div>
      </div>

      {error && (
        <div className="rounded-xl border border-rose-200 bg-rose-50 p-4 text-xs text-rose-700">
          {error}
        </div>
      )}

      {loading ? (
        <div className="space-y-2.5">
          {[1, 2, 3, 4].map((i) => (
            <div
              key={i}
              className="h-20 animate-pulse rounded-2xl border border-border-clinical bg-white"
            />
          ))}
        </div>
      ) : items.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-border-clinical bg-white p-10 text-center text-sm text-navy-muted">
          No notifications yet.
        </div>
      ) : (
        <>
          <div className="space-y-2.5">
            {items.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => void handleOpen(item)}
                className={`flex w-full items-start gap-3.5 rounded-2xl border p-4 text-left transition hover:border-teal/50 ${
                  !item.isRead
                    ? "border-teal/30 bg-mint/40"
                    : "border-border-clinical bg-white"
                }`}
              >
                <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-ice">
                  {renderNotificationIcon(item.type)}
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-sm font-bold text-navy">{item.title}</p>
                    {!item.isRead && (
                      <span className="size-2 shrink-0 rounded-full bg-crimson" />
                    )}
                  </div>
                  <p className="mt-1 text-xs text-navy-muted">{item.message}</p>
                  <p className="mt-1.5 text-[11px] text-slate-400">
                    {new Date(item.createdAt).toLocaleString()}
                  </p>
                </div>
              </button>
            ))}
          </div>

          <PaginationBar
            page={page}
            totalPages={totalPages}
            total={total}
            limit={LIMIT}
            onPageChange={setPage}
          />
        </>
      )}
    </div>
  );
}
