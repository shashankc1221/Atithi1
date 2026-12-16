
// import {
//   Users,
//   Home,
//   CalendarDays,
//   ShieldCheck,
// } from "lucide-react";

// import { useAuth } from "../context/AuthContext";
// import { Link } from "react-router-dom";

// function AdminDashboard() {
//   const { user } = useAuth();

//   return (
//     <div className="mx-auto max-w-7xl px-6 py-12">
//       {/* Header */}
//       <div className="mb-10">
//         <p className="text-sm font-semibold text-emerald-600">
//           ADMIN PANEL
//         </p>

//         <h1 className="mt-2 text-3xl font-bold text-gray-900 md:text-4xl">
//           Welcome, {user?.name}
//         </h1>

//         <p className="mt-2 text-gray-500">
//           Manage Atithi and verify local properties.
//         </p>
//       </div>

//       {/* Stats */}
//       <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
//         <AdminCard
//           icon={<Users size={22} />}
//           title="Users"
//           value="0"
//         />

//         <AdminCard
//           icon={<Home size={22} />}
//           title="Homestays"
//           value="0"
//         />

//         <AdminCard
//           icon={<ShieldCheck size={22} />}
//           title="Pending Verification"
//           value="0"
//         />

//         <AdminCard
//           icon={<CalendarDays size={22} />}
//           title="Bookings"
//           value="0"
//         />
//       </div>

//       {/* Property Verification */}
//       <div className="mt-10 rounded-3xl border border-gray-200 bg-white p-8">
//         <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
//           {/* Left */}
//           <div className="flex items-center gap-4">
//             <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
//               <ShieldCheck size={24} />
//             </div>

//             <div>
//               <h2 className="text-xl font-bold text-gray-900">
//                 Property Verification
//               </h2>

//               <p className="text-sm text-gray-500">
//                 Review and verify homestays submitted by hosts.
//               </p>
//             </div>
//           </div>

//           {/* Right Button */}
//           <Link
//             to="/admin/homestays"
//             className="rounded-xl bg-gray-900 px-5 py-3 text-center text-sm font-semibold text-white transition hover:bg-emerald-600"
//           >
//             Review Properties
//           </Link>
//         </div>

//         {/* Empty State */}
//         <div className="mt-8 rounded-2xl bg-stone-50 p-8 text-center">
//           <p className="text-gray-500">
//             No properties are waiting for verification.
//           </p>
//         </div>
//       </div>
//     </div>
//   );
// }

// function AdminCard({ icon, title, value }) {
//   return (
//     <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
//       <div className="flex items-center justify-between">
//         <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
//           {icon}
//         </div>

//         <span className="text-2xl font-bold text-gray-900">
//           {value}
//         </span>
//       </div>

//       <p className="mt-4 text-sm font-medium text-gray-500">
//         {title}
//       </p>
//     </div>
//   );
// }

// export default AdminDashboard;

import { useEffect, useState } from "react";
import {
  Users,
  Home,
  CalendarDays,
  ShieldCheck,
} from "lucide-react";
import { Link } from "react-router-dom";

import { useAuth } from "../context/AuthContext";
import {
  getAllHomestays,
  getPendingHomestays,
} from "../services/adminApi";

function AdminDashboard() {
  const { user } = useAuth();

  const [loading, setLoading] = useState(true);

  const [totalHomestays, setTotalHomestays] = useState(0);
  const [pendingHomestays, setPendingHomestays] = useState(0);

  useEffect(() => {
    loadDashboard();
  }, []);

  const loadDashboard = async () => {
    try {
      const allResponse = await getAllHomestays();
      const pendingResponse = await getPendingHomestays();

      setTotalHomestays(allResponse.count || 0);
      setPendingHomestays(pendingResponse.count || 0);
    } catch (error) {
      console.error("Dashboard Error:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mx-auto max-w-7xl px-6 py-12">

      {/* Header */}

      <div>
        <p className="text-sm font-semibold text-emerald-600">
          ADMIN PANEL
        </p>

        <h1 className="mt-2 text-3xl font-bold text-gray-900 md:text-4xl">
          Welcome, {user?.name}
        </h1>

        <p className="mt-2 text-gray-500">
          Manage Atithi and verify local properties.
        </p>
      </div>

      {/* Stats */}

      <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">

        <AdminCard
          icon={<Users size={22} />}
          title="Users"
          value="0"
        />

        <AdminCard
          icon={<Home size={22} />}
          title="Homestays"
          value={loading ? "..." : totalHomestays}
        />

        <AdminCard
          icon={<ShieldCheck size={22} />}
          title="Pending Verification"
          value={loading ? "..." : pendingHomestays}
        />

        <AdminCard
          icon={<CalendarDays size={22} />}
          title="Bookings"
          value="0"
        />

      </div>

      {/* Property Verification */}

      <div className="mt-10 rounded-3xl border border-gray-200 bg-white p-8">

        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">

          <div className="flex items-center gap-4">

            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
              <ShieldCheck size={24} />
            </div>

            <div>

              <h2 className="text-xl font-bold text-gray-900">
                Property Verification
              </h2>

              <p className="text-sm text-gray-500">
                Review and verify homestays submitted by hosts.
              </p>

            </div>

          </div>

          <Link
            to="/admin/homestays"
            className="rounded-xl bg-gray-900 px-5 py-3 text-center text-sm font-semibold text-white transition hover:bg-emerald-600"
          >
            Review Properties
          </Link>

        </div>

        <div className="mt-8 rounded-2xl bg-stone-50 p-8 text-center">

          {loading ? (
            <p className="text-gray-500">
              Loading dashboard...
            </p>
          ) : pendingHomestays > 0 ? (
            <>
              <p className="text-lg font-semibold text-emerald-600">
                {pendingHomestays} property
                {pendingHomestays > 1 ? "ies are" : " is"} waiting
                for verification.
              </p>

              <p className="mt-2 text-sm text-gray-500">
                Click "Review Properties" to verify or reject submissions.
              </p>
            </>
          ) : (
            <p className="text-gray-500">
              No properties are waiting for verification.
            </p>
          )}

        </div>

      </div>

    </div>
  );
}

function AdminCard({ icon, title, value }) {
  return (
    <div className="rounded-2xl border border-gray-200 bg-white p-6">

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

export default AdminDashboard;