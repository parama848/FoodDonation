import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import toast from "react-hot-toast";

import {
  ArrowLeft,
  MapPin,
  Users,
  Utensils,
  Clock,
  Phone,
  Trash2,
  Calendar,
  Package,
  Info,
  ClipboardList,
} from "lucide-react";

import { donationService } from "../../services/donationService";
import { requestService } from "../../services/requestService";

import StatusBadge from "../../components/donation/StatusBadge";
import RequestCard from "../../components/request/RequestCard";

import ConfirmDialog from "../../components/common/ConfirmDialog";
import Skeleton from "../../components/common/Skeleton";
import EmptyState from "../../components/common/EmptyState";

import { formatDate } from "../../utils/formatters";
import { DONATION_STATUS } from "../../utils/constants";

export default function DonationDetails() {
  const { id } = useParams();

  const navigate = useNavigate();

  const [donation, setDonation] = useState(null);
  const [reqs, setReqs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [confirmDelete, setConfirmDelete] = useState(false);

  const load = async () => {
    setLoading(true);

    try {
      const donationResponse = await donationService.getById(id);

      const requestResponse = await requestService.forDonation(id).catch(() => []);

      setDonation(donationResponse?.donation || donationResponse);

      setReqs(Array.isArray(requestResponse) ? requestResponse : requestResponse?.requests || []);
    } catch (err) {
      toast.error(err?.response?.data?.message || "Could not load donation");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, [id]);

  const setStatus = async (status) => {
    try {
      await donationService.setStatus(id, status);

      toast.success("Status updated");

      load();
    } catch (err) {
      toast.error(err?.response?.data?.message || "Failed to update status");
    }
  };

  const doDelete = async () => {
    try {
      await donationService.remove(id);

      toast.success("Donation deleted");

      navigate("/donor/my-donations");
    } catch (err) {
      toast.error(err?.response?.data?.message || "Failed to delete donation");
    }
  };

  const doAccept = async (rid) => {
    try {
      await requestService.accept(rid);

      toast.success("Request accepted");

      load();
    } catch (err) {
      toast.error(err?.response?.data?.message || "Failed");
    }
  };

  const doReject = async (rid) => {
    try {
      await requestService.reject(rid);

      toast.success("Request rejected");

      load();
    } catch (err) {
      toast.error(err?.response?.data?.message || "Failed");
    }
  };

  if (loading) {
    return <Skeleton className="h-96 rounded-2xl" />;
  }

  if (!donation) {
    return <EmptyState title="Donation not found" />;
  }

  return (
    <div className="space-y-6">
      <button
        onClick={() => navigate(-1)}
        className="inline-flex items-center gap-2 text-sm text-[#6B7280] transition hover:text-[#111827] dark:text-[#94A3B8] dark:hover:text-[#F8FAFC]"
      >
        <ArrowLeft className="h-4 w-4" />
        Back
      </button>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Left */}

        <div className="overflow-hidden rounded-2xl border border-[#E5E7EB] bg-white lg:col-span-2 dark:border-[#334155] dark:bg-[#1E293B]">
          {donation.image?.url ? (
            <img
              src={donation.image.url}
              alt={donation.foodName}
              className="h-72 w-full object-cover"
            />
          ) : (
            <div className="flex h-72 items-center justify-center bg-[#F1F5F9] text-[#94A3B8] dark:bg-[#0F172A]">
              <Utensils className="h-12 w-12" />
            </div>
          )}

          <div className="space-y-5 p-6">
            {/* Header */}

            <div className="flex items-start justify-between gap-4">
              <div>
                <h1 className="text-2xl font-bold text-[#111827] dark:text-[#F8FAFC]">
                  {donation.foodName}
                </h1>

                <p className="mt-1 text-sm text-[#6B7280] dark:text-[#94A3B8]">
                  {donation.category} · {donation.foodType}
                </p>
              </div>

              <StatusBadge status={donation.status} />
            </div>

            {/* Description */}

            {donation.description && (
              <div>
                <h3 className="mb-2 text-sm font-semibold">Description</h3>

                <p className="text-sm text-[#4B5563] dark:text-[#CBD5E1]">{donation.description}</p>
              </div>
            )}

            {/* Info Cards */}

            <div className="grid gap-4 md:grid-cols-2">
              <div className="rounded-xl bg-[#F8FAFC] p-4 dark:bg-[#0F172A]">
                <div className="mb-3 flex items-center gap-2 text-sm font-semibold">
                  <Package className="h-4 w-4" />
                  Food Information
                </div>

                <div className="space-y-2 text-sm text-[#64748B] dark:text-[#CBD5E1]">
                  <p>
                    <strong>Name:</strong> {donation.foodName}
                  </p>

                  <p>
                    <strong>Category:</strong> {donation.category}
                  </p>

                  <p>
                    <strong>Type:</strong> {donation.foodType}
                  </p>

                  <p>
                    <strong>Serves:</strong> {donation.servesPeople} people
                  </p>
                </div>
              </div>

              <div className="rounded-xl bg-[#F8FAFC] p-4 dark:bg-[#0F172A]">
                <div className="mb-3 flex items-center gap-2 text-sm font-semibold">
                  <ClipboardList className="h-4 w-4" />
                  Donation Status
                </div>

                <div className="space-y-2 text-sm text-[#64748B] dark:text-[#CBD5E1]">
                  <p>
                    <strong>Status:</strong> {donation.status}
                  </p>

                  <p>
                    <strong>Requests:</strong> {reqs.length}
                  </p>

                  <p>
                    <strong>Created:</strong> {formatDate(donation.createdAt)}
                  </p>

                  <p>
                    <strong>Expires:</strong> {formatDate(donation.expiryTime)}
                  </p>
                </div>
              </div>
            </div>

            {/* Pickup */}

            <div className="rounded-xl border border-[#E5E7EB] p-4 dark:border-[#334155]">
              <h3 className="mb-4 flex items-center gap-2 text-sm font-semibold">
                <Info className="h-4 w-4" />
                Pickup Information
              </h3>

              <div className="grid gap-4 text-sm text-[#64748B] dark:text-[#94A3B8] sm:grid-cols-2">
                <div className="flex items-center gap-2">
                  <Users className="h-4 w-4" />
                  Serves {donation.servesPeople}
                </div>

                <div className="flex items-center gap-2">
                  <Clock className="h-4 w-4" />
                  Expires {formatDate(donation.expiryTime)}
                </div>

                <div className="flex items-center gap-2">
                  <MapPin className="h-4 w-4" />
                  {donation.address}
                </div>

                <div className="flex items-center gap-2">
                  <Phone className="h-4 w-4" />
                  {donation.contactNumber}
                </div>

                <div className="flex items-center gap-2">
                  <Calendar className="h-4 w-4" />
                  Created {formatDate(donation.createdAt)}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right */}

        <div className="space-y-4">
          <div className="rounded-2xl border border-[#E5E7EB] bg-white p-5 dark:border-[#334155] dark:bg-[#1E293B]">
            <h3 className="text-sm font-semibold">Manage Donation</h3>

            <p className="mt-1 text-xs text-[#6B7280] dark:text-[#94A3B8]">
              Update the current status or remove this donation.
            </p>

            <select
              value={donation.status || ""}
              onChange={(e) => setStatus(e.target.value)}
              className="mt-4 w-full rounded-lg border border-[#E5E7EB] bg-white px-3 py-2 text-sm capitalize dark:border-[#334155] dark:bg-[#0F172A]"
            >
              {DONATION_STATUS.map((status) => (
                <option key={status} value={status} className="capitalize">
                  {status}
                </option>
              ))}
            </select>

            <button
              onClick={() => setConfirmDelete(true)}
              className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm font-medium text-red-600 transition hover:bg-red-100 dark:border-red-500/30 dark:bg-red-500/10"
            >
              <Trash2 className="h-4 w-4" />
              Delete donation
            </button>
          </div>

          <div className="rounded-2xl border border-[#E5E7EB] bg-white p-5 dark:border-[#334155] dark:bg-[#1E293B]">
            <h3 className="text-sm font-semibold">Quick Stats</h3>

            <div className="mt-4 space-y-3 text-sm">
              <div className="flex items-center justify-between">
                <span>Total Requests</span>

                <span className="font-semibold">{reqs.length}</span>
              </div>

              <div className="flex items-center justify-between">
                <span>Accepted</span>

                <span className="font-semibold">
                  {reqs.filter((r) => r.status === "accepted").length}
                </span>
              </div>

              <div className="flex items-center justify-between">
                <span>Pending</span>

                <span className="font-semibold">
                  {reqs.filter((r) => r.status === "pending" || !r.status).length}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Requests */}

      <div>
        <h3 className="mb-3 text-sm font-semibold">Requests ({reqs.length})</h3>

        {reqs.length === 0 ? (
          <EmptyState
            title="No requests yet"
            description="Once foundations request this donation, they'll show up here."
          />
        ) : (
          <div className="space-y-3">
            {reqs.map((r) => (
              <RequestCard
                key={r._id || r.id}
                request={r}
                actions={
                  r.status === "pending" || !r.status ? (
                    <>
                      <button
                        onClick={() => doAccept(r._id || r.id)}
                        className="rounded-lg bg-[#2563EB] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#1D4ED8]"
                      >
                        Accept
                      </button>

                      <button
                        onClick={() => doReject(r._id || r.id)}
                        className="rounded-lg border border-[#E5E7EB] px-3 py-1.5 text-xs font-medium dark:border-[#334155]"
                      >
                        Reject
                      </button>
                    </>
                  ) : null
                }
              />
            ))}
          </div>
        )}
      </div>

      <ConfirmDialog
        open={confirmDelete}
        title="Delete donation?"
        message="This action cannot be undone."
        confirmText="Delete"
        danger
        onCancel={() => setConfirmDelete(false)}
        onConfirm={doDelete}
      />
    </div>
  );
}
