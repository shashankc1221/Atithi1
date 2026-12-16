
import {
  CalendarDays,
  Heart,
  Map,
  User,
  ArrowRight,
} from "lucide-react";

import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function TravelerDashboard() {
  const { user } = useAuth();

  return (
    <div className="mx-auto max-w-7xl px-6 py-12">

      {/* Header */}
      <div className="mb-10">
        <p className="text-sm font-semibold text-emerald-600">
          TRAVELER DASHBOARD
        </p>

        <h1 className="mt-2 text-3xl font-bold text-gray-900 md:text-4xl">
          Welcome, {user?.name}
        </h1>

        <p className="mt-2 text-gray-500">
          Manage your trips and discover your next experience.
        </p>
      </div>

      {/* Stats */}
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">

        <DashboardCard
          icon={<CalendarDays size={22} />}
          title="Upcoming Trips"
          value="0"
        />

        <DashboardCard
          icon={<Map size={22} />}
          title="Travel Guides"
          value="0"
        />

        <DashboardCard
          icon={<Heart size={22} />}
          title="Saved Places"
          value="0"
        />

        <DashboardCard
          icon={<User size={22} />}
          title="Account"
          value="Active"
        />

      </div>

      <Link
  to="/travel-guides"
  className="group mt-10 block rounded-3xl border border-emerald-100 bg-emerald-50 p-6 transition hover:-translate-y-1"
>
  <div className="flex items-center justify-between">

    <div>

      <p className="text-sm font-semibold text-emerald-600">
        YOUR LOCAL EXPERIENCE
      </p>

      <h3 className="mt-2 text-xl font-bold text-emerald-950">
        Explore Travel Guides
      </h3>

      <p className="mt-2 text-sm leading-6 text-emerald-800/70">
        Discover local places, food and experiences unlocked by your Atithi stays.
      </p>

    </div>

    <ArrowRight
      className="text-emerald-600 transition group-hover:translate-x-1"
    />

  </div>
</Link>

      {/* Empty State */}
      <div className="mt-10 rounded-3xl border border-gray-200 bg-white p-10 text-center">

        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
          <Map size={28} />
        </div>

        <h2 className="mt-5 text-2xl font-bold text-gray-900">
          Your next adventure starts here
        </h2>

        <p className="mx-auto mt-3 max-w-lg text-gray-500">
          You don't have any trips yet. Explore verified homestays
          and find a place worth discovering.
        </p>

        <Link
          to="/my-trips"
          className="mt-6 inline-flex rounded-xl bg-emerald-600 px-6 py-3 font-semibold text-white transition hover:bg-emerald-700"
        >
          View My Trips
        </Link>

      </div>

    </div>
  );
}

function DashboardCard({ icon, title, value }) {
  return (
    <div className="rounded-3xl border border-gray-200 bg-white p-6 shadow-sm">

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

export default TravelerDashboard;