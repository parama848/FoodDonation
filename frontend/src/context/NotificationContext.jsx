import { createContext, useCallback, useContext, useEffect, useState } from "react";
import toast from "react-hot-toast";
import { notificationService } from "../services/notificationService";
import { getSocket } from "../services/socketService";
import { useAuth } from "./AuthContext";

const NotificationContext = createContext(null);

export function NotificationProvider({ children }) {
  const { user } = useAuth();
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(false);

  const refresh = useCallback(async () => {
    if (!user) return;
    setLoading(true);
    try {
      const data = await notificationService.list();
      setItems(Array.isArray(data) ? data : data?.notifications || []);
    } catch {
      /* ignore */
    } finally {
      setLoading(false);
    }
  }, [user]);

  useEffect(() => {
    if (user) refresh();
  }, [user, refresh]);

  useEffect(() => {
    const s = getSocket();
    if (!s || !user) return;
    const handler = (payload) => {
      const n = payload?.notification || payload;
      if (n?.title) toast(n.title, { icon: "🔔" });
      setItems((prev) => [{ ...n, _id: n._id || Date.now().toString(), isRead: false }, ...prev]);
    };
    const events = [
      "notification",
      "new-donation",
      "new-request",
      "request-accepted",
      "request-rejected",
    ];
    events.forEach((e) => s.on(e, handler));
    return () => events.forEach((e) => s.off(e, handler));
  }, [user]);

  const markRead = useCallback(async (id) => {
    setItems((prev) => prev.map((n) => ((n._id || n.id) === id ? { ...n, isRead: true } : n)));
    try {
      await notificationService.markRead(id);
    } catch {
      /* ignore */
    }
  }, []);

  const remove = useCallback(async (id) => {
    setItems((prev) => prev.filter((n) => (n._id || n.id) !== id));
    try {
      await notificationService.remove(id);
    } catch {
      /* ignore */
    }
  }, []);

  const unread = items.filter((n) => !n.isRead).length;

  return (
    <NotificationContext.Provider
      value={{ items, loading, unread, refresh, markRead, remove }}
    >
      {children}
    </NotificationContext.Provider>
  );
}

export const useNotifications = () => {
  const ctx = useContext(NotificationContext);
  if (!ctx) throw new Error("useNotifications must be used within NotificationProvider");
  return ctx;
};