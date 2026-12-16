
import { useEffect, useState } from "react";
import {
  CalendarDays,
  Home,
  IndianRupee,
  Plus,
  ShieldCheck,
  Clock,
  XCircle,
  CheckCircle2,
} from "lucide-react";
import { Link } from "react-router-dom";

import { useAuth } from "../context/AuthContext";
import { getMyHomestays } from "../services/homestayApi";

function HostDashboard() {
  const { user } = useAuth();

  const [homestays, setHomestays] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadHomestays();
  }, []);

  const loadHomestays = async () => {
    try {
      const response = await getMyHomestays();

      setHomestays(response.homestays || []);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const verifiedCount = homestays.filter(
    (stay) =>
      stay.verificationStatus === "verified"
  ).length;

  const pendingCount = homestays.filter(
    (stay) =>
      stay.verificationStatus === "pending"
  ).length;

  const rejectedCount = homestays.filter(
    (stay) =>
      stay.verificationStatus === "rejected"
  ).length;

  return (
    <div className="min-h-screen bg-stone-50">

      <div className="mx-auto max-w-7xl px-6 py-12">

        {/* Header */}
        <div className="flex flex-col justify-between gap-5 md:flex-row md:items-center">

          <div>
            <p className="text-sm font-semibold text-emerald-600">
              HOST DASHBOARD
            </p>

            <h1 className="mt-2 text-3xl font-bold text-gray-900 md:text-4xl">
              Welcome, {user?.name}
            </h1>

            <p className="mt-2 text-gray-500">
              Manage your stays and grow your Atithi presence.
            </p>
          </div>

         <div className="flex flex-col gap-3 sm:flex-row">

  <Link
    to="/host/bookings"
    className="rounded-xl border border-gray-200 bg-white px-5 py-3 text-center text-sm font-semibold text-gray-700 hover:bg-gray-50"
  >
    View Bookings
  </Link>

  <Link
    to="/host/add-homestay"
    className="flex items-center justify-center gap-2 rounded-xl bg-emerald-600 px-5 py-3 font-semibold text-white hover:bg-emerald-700"
  >
    <Plus size={19} />
    Add Homestay
  </Link>

</div>

        </div>

        {/* Stats */}
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">

          <StatCard
            icon={<Home size={22} />}
            title="My Properties"
            value={homestays.length}
          />

          <StatCard
            icon={<ShieldCheck size={22} />}
            title="Verified"
            value={verifiedCount}
          />

          <StatCard
            icon={<Clock size={22} />}
            title="Pending"
            value={pendingCount}
          />

          <StatCard
            icon={<XCircle size={22} />}
            title="Rejected"
            value={rejectedCount}
          />

        </div>

        {/* Properties */}
        <div className="mt-10 overflow-hidden rounded-3xl border border-gray-200 bg-white">

          <div className="border-b border-gray-100 p-6">

            <h2 className="text-xl font-bold text-gray-900">
              My Homestays
            </h2>

            <p className="mt-1 text-sm text-gray-500">
              Track your properties and verification status.
            </p>

          </div>

          {loading ? (
            <div className="p-12 text-center text-gray-500">
              Loading your properties...
            </div>
          ) : homestays.length === 0 ? (
            <EmptyState />
          ) : (
            <div className="divide-y divide-gray-100">

              {homestays.map((homestay) => (
                <HomestayRow
                  key={homestay._id}
                  homestay={homestay}
                />
              ))}

            </div>
          )}

        </div>

      </div>
    </div>
  );
}

function StatCard({
  icon,
  title,
  value,
}) {
  return (
    <div className="rounded-2xl border border-gray-200 bg-white p-5">

      <div className="flex items-center justify-between">

        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
          {icon}
        </div>

        <span className="text-2xl font-bold text-gray-900">
          {value}
        </span>

      </div>

      <p className="mt-4 text-sm font-medium text-gray-500">
        {title}
      </p>

    </div>
  );
}

function HomestayRow({ homestay }) {
  const image =
    homestay.images?.[0] ||
    "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=600&q=80";

  return (
    <div className="flex flex-col gap-5 p-6 md:flex-row md:items-center">

      <img
        src={image}
        alt={homestay.name}
        className="h-32 w-full rounded-2xl object-cover md:w-48"
      />

      <div className="flex-1">

        <div className="flex flex-wrap items-center gap-3">

          <h3 className="text-lg font-bold text-gray-900">
            {homestay.name}
          </h3>

          <StatusBadge
            status={homestay.verificationStatus}
          />

        </div>

        <p className="mt-2 text-sm text-gray-500">
          {homestay.location?.city},{" "}
          {homestay.location?.state}
        </p>

        <p className="mt-2 text-sm font-semibold text-gray-900">
          ₹{homestay.pricePerNight} / night
        </p>

        {homestay.verificationStatus ===
          "rejected" &&
          homestay.rejectionReason && (
            <p className="mt-2 text-sm text-red-600">
              Reason:{" "}
              {homestay.rejectionReason}
            </p>
          )}

      </div>

    </div>
  );
}

function StatusBadge({ status }) {
  if (status === "verified") {
    return (
      <span className="flex items-center gap-1 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
        <CheckCircle2 size={13} />
        Verified
      </span>
    );
  }

  if (status === "rejected") {
    return (
      <span className="flex items-center gap-1 rounded-full bg-red-50 px-3 py-1 text-xs font-semibold text-red-700">
        <XCircle size={13} />
        Rejected
      </span>
    );
  }

  return (
    <span className="flex items-center gap-1 rounded-full bg-amber-50 px-3 py-1 text-xs font-semibold text-amber-700">
      <Clock size={13} />
      Pending
    </span>
  );
}

function EmptyState() {
  return (
    <div className="p-12 text-center">

      <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
        <Home size={28} />
      </div>

      <h3 className="mt-5 text-xl font-bold text-gray-900">
        No homestays yet
      </h3>

      <p className="mx-auto mt-2 max-w-md text-sm text-gray-500">
        Add your first property and submit it for physical
        verification.
      </p>

      <Link
        to="/host/add-homestay"
        className="mt-6 inline-flex items-center gap-2 rounded-xl bg-gray-900 px-6 py-3 font-semibold text-white hover:bg-emerald-600"
      >
        <Plus size={18} />
        Add Your First Homestay
      </Link>

    </div>
  );
}

export default HostDashboard;