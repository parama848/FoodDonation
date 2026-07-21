import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Search, Send, X, MapPin, Users, Clock, Utensils, Phone } from "lucide-react";
import toast from "react-hot-toast";

import { donationService } from "../../services/donationService";
import { requestService } from "../../services/requestService";

import Skeleton from "../../components/common/Skeleton";
import EmptyState from "../../components/common/EmptyState";
import StatusBadge from "../../components/donation/StatusBadge";

import { formatDate } from "../../utils/formatters";
import useDebounce from "../../hooks/useDebounce";
import { FOOD_TYPES } from "../../utils/constants";

export default function NearbyDonations() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  const [query, setQuery] = useState("");
  const [type, setType] = useState("all");

  const [selected, setSelected] = useState(null);

  const [message, setMessage] = useState("");
  const [sending, setSending] = useState(false);

  // NEW
  const [requestedIds, setRequestedIds] = useState([]);

  const q = useDebounce(query, 200);

  useEffect(() => {
    const loadDonations = async (showLoader = false) => {
      if (showLoader) {
        setLoading(true);
      }

      try {
        let data;

        try {
          data = await donationService.nearby();
        } catch {
          data = await donationService.listPublic();
        }

        setItems(Array.isArray(data) ? data : data?.donations || []);
      } catch (error) {
        console.error(error);

        if (showLoader) {
          toast.error("Failed to load nearby donations");
        }
      } finally {
        if (showLoader) {
          setLoading(false);
        }
      }
    };

    loadDonations(true);

    const interval = setInterval(() => {
      loadDonations(false);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  const filtered = useMemo(() => {
    return items.filter(
      (d) =>
        (type === "all" || d.foodType === type) &&
        (!q ||
          (d.foodName || "").toLowerCase().includes(q.toLowerCase()) ||
          (d.address || "").toLowerCase().includes(q.toLowerCase())),
    );
  }, [items, q, type]);

  const sendRequest = async () => {
    if (!selected) return;

    setSending(true);

    try {
      const donationId = selected._id || selected.id;

      await requestService.create({
        donationId,
        message,
      });

      toast.success("Request sent");

      setRequestedIds((prev) => [...prev, donationId]);

      setItems((prev) =>
        prev.map((item) =>
          (item._id || item.id) === donationId
            ? {
                ...item,
                status: "requested",
              }
            : item,
        ),
      );

      setSelected(null);
      setMessage("");
    } catch (err) {
      toast.error(err?.response?.data?.message || err?.displayMessage || "Failed to send request");
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="space-y-5">
      <div>
        <h2 className="text-xl font-semibold">Nearby donations</h2>

        <p className="text-sm text-[#6B7280] dark:text-[#94A3B8]">
          Fresh food from donors close to you.
        </p>
      </div>

      <div className="flex flex-col gap-2 sm:flex-row">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#94A3B8]" />

          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by food or area..."
            className="w-full rounded-lg border border-[#E5E7EB] bg-white py-2 pl-9 pr-3 text-sm dark:border-[#334155] dark:bg-[#1E293B]"
          />
        </div>

        <select
          value={type}
          onChange={(e) => setType(e.target.value)}
          className="rounded-lg border border-[#E5E7EB] bg-white px-3 py-2 text-sm dark:border-[#334155] dark:bg-[#1E293B]"
        >
          <option value="all">All types</option>

          {FOOD_TYPES.map((t) => (
            <option key={t.value} value={t.value}>
              {t.label}
            </option>
          ))}
        </select>
      </div>

      {loading ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <Skeleton key={i} className="h-64 rounded-2xl" />
          ))}
        </div>
      ) : filtered.length === 0 ? (
        <EmptyState title="No nearby donations found" description="Try different filters." />
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((d) => (
            <div
              key={d._id || d.id}
              className="flex flex-col overflow-hidden rounded-2xl border border-[#E5E7EB] bg-white dark:border-[#334155] dark:bg-[#1E293B]"
            >
              <div className="relative h-40 w-full overflow-hidden bg-[#F1F5F9] dark:bg-[#0F172A]">
                {d.image?.url ? (
                  <img src={d.image.url} alt={d.foodName} className="h-full w-full object-cover" />
                ) : (
                  <div className="flex h-full items-center justify-center text-[#94A3B8]">
                    <Utensils className="h-8 w-8" />
                  </div>
                )}

                <div className="absolute left-3 top-3">
                  <StatusBadge status={d.status} />
                </div>
              </div>

              <div className="flex flex-1 flex-col p-4">
                <h3 className="line-clamp-1 font-semibold text-[#111827] dark:text-[#F8FAFC]">
                  {d.foodName}
                </h3>

                <p className="mt-1 line-clamp-2 text-xs text-[#6B7280] dark:text-[#94A3B8]">
                  {d.description}
                </p>

                <div className="mt-3 space-y-2 text-xs text-[#6B7280] dark:text-[#94A3B8]">
                  <div className="flex items-center gap-2">
                    <Users className="h-3 w-3" />
                    Serves {d.servesPeople}
                  </div>

                  <div className="flex items-center gap-2">
                    <Clock className="h-3 w-3" />
                    {d.foodType}
                  </div>

                  <div className="flex items-center gap-2">
                    <MapPin className="h-3 w-3" />
                    <span className="line-clamp-1">{d.address}</span>
                  </div>
                </div>

                <button
  disabled={
    ["requested", "accepted", "delivered", "expired"].includes(d.status) ||
    requestedIds.includes(d._id || d.id)
  }
  onClick={() => setSelected(d)}
  className={`mt-4 inline-flex items-center justify-center gap-2 rounded-lg px-3 py-2 text-sm font-semibold transition ${
    ["requested", "accepted", "delivered", "expired"].includes(d.status) ||
    requestedIds.includes(d._id || d.id)
      ? "cursor-not-allowed bg-amber-500 text-white"
      : "bg-[#2563EB] text-white hover:bg-[#1D4ED8]"
  }`}
>
  <Send className="h-4 w-4" />

  {d.status === "requested" ||
  requestedIds.includes(d._id || d.id)
    ? "Already Requested"
    : d.status === "accepted"
    ? "Accepted."
    : d.status === "delivered"
    ? "Delivered"
    : d.status === "expired"
    ? "Expired"
    : "Request"}
</button>
              </div>
            </div>
          ))}
        </div>
      )}

      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{
              opacity: 0,
            }}
            animate={{
              opacity: 1,
            }}
            exit={{
              opacity: 0,
            }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4"
            onClick={() => setSelected(null)}
          >
            <motion.div
              initial={{
                scale: 0.95,
                opacity: 0,
              }}
              animate={{
                scale: 1,
                opacity: 1,
              }}
              exit={{
                scale: 0.95,
                opacity: 0,
              }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-lg rounded-2xl bg-white shadow-2xl dark:bg-[#1E293B]"
            >
              {selected.image?.url && (
                <img
                  src={selected.image.url}
                  className="h-40 w-full rounded-t-2xl object-cover"
                  alt={selected.foodName}
                />
              )}

              <div className="space-y-3 p-6">
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="text-lg font-semibold">{selected.foodName}</h3>

                    <p className="text-xs text-[#6B7280] dark:text-[#94A3B8]">
                      {selected.category} · Serves {selected.servesPeople}
                    </p>
                  </div>

                  <button
                    onClick={() => setSelected(null)}
                    className="rounded-lg p-1 text-[#6B7280] hover:bg-[#F1F5F9] dark:hover:bg-[#0F172A]"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>

                <div className="grid gap-2 text-xs text-[#6B7280] dark:text-[#94A3B8]">
                  <span className="inline-flex items-center gap-1">
                    <MapPin className="h-3 w-3" />
                    {selected.address}
                  </span>

                  <span className="inline-flex items-center gap-1">
                    <Phone className="h-3 w-3" />
                    {selected.contactNumber}
                  </span>

                  <span className="inline-flex items-center gap-1">
                    <Clock className="h-3 w-3" />
                    Expires {formatDate(selected.expiryTime)}
                  </span>
                </div>

                <div>
                  <label className="mb-1 block text-sm font-medium">Message to donor</label>

                  <textarea
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    rows={3}
                    placeholder="Introduce your foundation, expected pickup time..."
                    className="w-full rounded-lg border border-[#E5E7EB] bg-white px-3 py-2 text-sm dark:border-[#334155] dark:bg-[#0F172A]"
                  />
                </div>

                <div className="flex justify-end gap-2 pt-2">
                  <button
                    onClick={() => setSelected(null)}
                    className="rounded-lg border border-[#E5E7EB] px-4 py-2 text-sm font-medium dark:border-[#334155]"
                  >
                    Cancel
                  </button>

                  <button
                    disabled={sending}
                    onClick={sendRequest}
                    className="rounded-lg bg-[#2563EB] px-4 py-2 text-sm font-semibold text-white hover:bg-[#1D4ED8] disabled:opacity-60"
                  >
                    {sending ? "Sending..." : "Send request"}
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
