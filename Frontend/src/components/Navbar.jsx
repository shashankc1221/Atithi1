

import { Link } from "react-router-dom";
import {
  LogOut,
  Menu,
  User,
} from "lucide-react";

import { useAuth } from "../context/AuthContext";

import NotificationBell from "./NotificationBell.jsx";

function Navbar() {
  const {
    user,
    isAuthenticated,
    logout,
  } = useAuth();

  return (
    <nav className="sticky top-0 z-50 border-b border-gray-200 bg-white">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">

        {/* Logo */}
        <Link
          to="/"
          className="flex items-center gap-2"
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-emerald-600 text-xl font-bold text-white">
            A
          </div>

          <div>
            <h1 className="text-xl font-bold text-gray-900">
              Atithi
            </h1>

            <p className="text-xs text-gray-500">
              Stay Local. Travel Better.
            </p>
          </div>
        </Link>

        {/* Navigation */}
        <div className="hidden items-center gap-8 md:flex">

          {/* ================= ADMIN ================= */}
          {isAuthenticated && user?.role === "admin" ? (
            <Link
              to="/admin"
              className="text-sm font-medium text-gray-700 hover:text-emerald-600"
            >
              Admin Dashboard
            </Link>
          ) : (
            <>
              <Link
                to="/"
                className="text-sm font-medium text-gray-700 hover:text-emerald-600"
              >
                Home
              </Link>

              <Link
                to="/explore"
                className="text-sm font-medium text-gray-700 hover:text-emerald-600"
              >
                Explore
              </Link>

              <a
                href="/#how-it-works"
                className="text-sm font-medium text-gray-700 hover:text-emerald-600"
              >
                How It Works
              </a>

              <a
                href="/#guides"
                className="text-sm font-medium text-gray-700 hover:text-emerald-600"
              >
                Travel Guides
              </a>

              {/* Traveler */}
              {isAuthenticated && user?.role === "traveler" && (
                <Link
    to="/travel-guides"
    className="text-sm font-medium text-gray-700 hover:text-emerald-600"
  >
    My Travel Guides
  </Link>
              )}

              {/* Host */}
              {isAuthenticated && user?.role === "host" && (
                <Link
                  to="/host"
                  className="text-sm font-medium text-gray-700 hover:text-emerald-600"
                >
                  My Dashboard
                </Link>
              )}
            </>
          )}

        </div>

        {/* Right Section */}
        <div className="flex items-center gap-3">

          {!isAuthenticated ? (
            <>
              <Link
                to="/login"
                className="hidden rounded-full px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100 sm:block"
              >
                Login
              </Link>

              <Link
                to="/register"
                className="hidden rounded-full bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-emerald-700 sm:block"
              >
                Become a Host
              </Link>

              <button className="rounded-full border border-gray-200 p-2 md:hidden">
                <Menu size={20} />
              </button>
            </>
        ) : (
  <>
    <NotificationBell />

    <Link
      to={
        user?.role === "admin"
          ? "/admin"
          : user?.role === "host"
          ? "/host"
          : "/dashboard"
      }
                className="hidden items-center gap-3 rounded-full border border-gray-200 px-4 py-2 transition hover:border-emerald-500 sm:flex"
              >
                <User
                  size={18}
                  className="text-emerald-600"
                />

                <div className="flex flex-col">
                  <span className="text-sm font-semibold text-gray-900">
                    {user?.name}
                  </span>

                  <span className="text-xs capitalize text-gray-500">
                    {user?.role}
                  </span>
                </div>
              </Link>

              <button
                onClick={logout}
                className="flex items-center gap-2 rounded-full bg-gray-100 px-4 py-2 text-sm font-medium text-gray-700 transition hover:bg-red-50 hover:text-red-600"
              >
                <LogOut size={17} />

                <span className="hidden sm:inline">
                  Logout
                </span>
              </button>
            </>
          )}

        </div>

      </div>
    </nav>
  );
}

export default Navbar;