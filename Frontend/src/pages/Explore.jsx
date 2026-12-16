// import { useEffect, useState } from "react";
// import {
//   Search,
//   MapPin,
//   SlidersHorizontal,
//   ShieldCheck,
// } from "lucide-react";
// import { Link } from "react-router-dom";

// import {
//   getVerifiedHomestays,
// } from "../services/homestayApi";

// function Explore() {
//   const [homestays, setHomestays] = useState([]);
//   const [loading, setLoading] = useState(true);

//   const [city, setCity] = useState("");
//   const [searchCity, setSearchCity] = useState("");

//   useEffect(() => {
//     loadHomestays();
//   }, []);

//   const loadHomestays = async (
//     selectedCity = ""
//   ) => {
//     setLoading(true);

//     try {
//       const response =
//         await getVerifiedHomestays({
//           city: selectedCity,
//         });

//       setHomestays(
//         response.homestays || []
//       );
//     } catch (error) {
//       console.error(error);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleSearch = (e) => {
//     e.preventDefault();

//     setSearchCity(city);
//     loadHomestays(city);
//   };

//   return (
//     <div className="min-h-screen bg-stone-50">

//       {/* Header */}
//       <section className="border-b border-gray-200 bg-white">

//         <div className="mx-auto max-w-7xl px-6 py-10">

//           <p className="text-sm font-semibold text-emerald-600">
//             EXPLORE ATITHI
//           </p>

//           <h1 className="mt-2 text-3xl font-bold text-gray-900 md:text-4xl">
//             Find a stay worth discovering
//           </h1>

//           <p className="mt-3 text-gray-500">
//             Every property shown here has been verified by Atithi.
//           </p>

//           {/* Search */}
//           <form
//             onSubmit={handleSearch}
//             className="mt-8 flex flex-col gap-3 rounded-2xl border border-gray-200 bg-white p-3 shadow-sm sm:flex-row"
//           >

//             <div className="flex flex-1 items-center gap-3 px-3">

//               <MapPin
//                 size={20}
//                 className="text-emerald-600"
//               />

//               <input
//                 value={city}
//                 onChange={(e) =>
//                   setCity(e.target.value)
//                 }
//                 placeholder="Search by city..."
//                 className="w-full bg-transparent py-2 text-sm outline-none"
//               />

//             </div>

//             <button
//               type="submit"
//               className="flex items-center justify-center gap-2 rounded-xl bg-emerald-600 px-6 py-3 font-semibold text-white hover:bg-emerald-700"
//             >
//               <Search size={18} />
//               Search
//             </button>

//           </form>

//         </div>

//       </section>

//       {/* Results */}
//       <section className="mx-auto max-w-7xl px-6 py-10">

//         <div className="mb-7 flex items-center justify-between">

//           <div>

//             <h2 className="text-xl font-bold text-gray-900">
//               {searchCity
//                 ? `Stays in ${searchCity}`
//                 : "Verified stays"}
//             </h2>

//             <p className="mt-1 text-sm text-gray-500">
//               {homestays.length} properties found
//             </p>

//           </div>

//           <button className="hidden items-center gap-2 rounded-xl border border-gray-200 bg-white px-4 py-2.5 text-sm font-medium text-gray-600 sm:flex">
//             <SlidersHorizontal size={17} />
//             Filters
//           </button>

//         </div>

//         {loading ? (
//           <div className="py-20 text-center text-gray-500">
//             Finding verified stays...
//           </div>
//         ) : homestays.length === 0 ? (
//           <div className="rounded-3xl border border-gray-200 bg-white p-12 text-center">

//             <MapPin
//               className="mx-auto text-gray-300"
//               size={42}
//             />

//             <h3 className="mt-5 text-xl font-bold text-gray-900">
//               No stays found
//             </h3>

//             <p className="mt-2 text-sm text-gray-500">
//               Try searching another destination.
//             </p>

//           </div>
//         ) : (
//           <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">

//             {homestays.map(
//               (homestay) => (
//                 <HomestayCard
//                   key={homestay._id}
//                   homestay={homestay}
//                 />
//               )
//             )}

//           </div>
//         )}

//       </section>

//     </div>
//   );
// }

// function HomestayCard({ homestay }) {
//   const image =
//     homestay.images?.[0] ||
//     "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=1000&q=80";

//   return (
//     <Link
//       to={`/homestays/${homestay._id}`}
//       className="group overflow-hidden rounded-2xl border border-gray-200 bg-white transition hover:-translate-y-1 hover:shadow-xl"
//     >

//       <div className="relative h-60 overflow-hidden">

//         <img
//           src={image}
//           alt={homestay.name}
//           className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
//         />

//         <div className="absolute left-4 top-4 flex items-center gap-1 rounded-full bg-white px-3 py-1.5 text-xs font-semibold text-emerald-700 shadow">
//           <ShieldCheck size={14} />
//           Physically Verified
//         </div>

//       </div>

//       <div className="p-5">

//         <h3 className="text-lg font-bold text-gray-900">
//           {homestay.name}
//         </h3>

//         <div className="mt-2 flex items-center gap-1 text-sm text-gray-500">
//           <MapPin size={15} />
//           {homestay.location?.city},{" "}
//           {homestay.location?.state}
//         </div>

//         <div className="mt-5 flex items-end justify-between">

//           <div>
//             <span className="text-xl font-bold text-gray-900">
//               ₹{homestay.pricePerNight}
//             </span>

//             <span className="text-sm text-gray-500">
//               {" "}
//               / night
//             </span>
//           </div>

//           <span className="text-sm font-semibold text-emerald-600">
//             View Stay →
//           </span>

//         </div>

//       </div>

//     </Link>
//   );
// }

// export default Explore;


import { useEffect, useState } from "react";
import {
  Search,
  MapPin,
  SlidersHorizontal,
  ShieldCheck,
} from "lucide-react";
import { Link } from "react-router-dom";

import { getVerifiedHomestays } from "../services/homestayApi";

function Explore() {
  const [homestays, setHomestays] = useState([]);
  const [loading, setLoading] = useState(true);

  const [city, setCity] = useState("");
  const [searchCity, setSearchCity] = useState("");

  useEffect(() => {
    loadHomestays();
  }, []);

  const loadHomestays = async (selectedCity = "") => {
    setLoading(true);

    try {
      const response = await getVerifiedHomestays({
        city: selectedCity,
      });

      setHomestays(response.homestays || []);
    } catch (error) {
      console.error(error);
      setHomestays([]);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    setSearchCity(city);
    loadHomestays(city);
  };

  return (
    <div className="min-h-screen bg-stone-50">

      {/* Header */}
      <section className="border-b border-gray-200 bg-white">
        <div className="mx-auto max-w-7xl px-6 py-10">

          <p className="text-sm font-semibold text-emerald-600">
            EXPLORE ATITHI
          </p>

          <h1 className="mt-2 text-3xl font-bold text-gray-900 md:text-4xl">
            Find a stay worth discovering
          </h1>

          <p className="mt-3 text-gray-500">
            Every property shown here has been verified by Atithi.
          </p>

          <form
            onSubmit={handleSearch}
            className="mt-8 flex flex-col gap-3 rounded-2xl border border-gray-200 bg-white p-3 shadow-sm sm:flex-row"
          >
            <div className="flex flex-1 items-center gap-3 px-3">
              <MapPin
                size={20}
                className="text-emerald-600"
              />

              <input
                value={city}
                onChange={(e) => setCity(e.target.value)}
                placeholder="Search by city..."
                className="w-full bg-transparent py-2 text-sm outline-none"
              />
            </div>

            <button
              type="submit"
              className="flex items-center justify-center gap-2 rounded-xl bg-emerald-600 px-6 py-3 font-semibold text-white hover:bg-emerald-700"
            >
              <Search size={18} />
              Search
            </button>
          </form>

        </div>
      </section>

      {/* Results */}
      <section className="mx-auto max-w-7xl px-6 py-10">

        <div className="mb-7 flex items-center justify-between">

          <div>
            <h2 className="text-xl font-bold text-gray-900">
              {searchCity
                ? `Stays in ${searchCity}`
                : "Verified Stays"}
            </h2>

            <p className="mt-1 text-sm text-gray-500">
              {homestays.length} properties found
            </p>
          </div>

          <button className="hidden items-center gap-2 rounded-xl border border-gray-200 bg-white px-4 py-2.5 text-sm font-medium text-gray-600 sm:flex">
            <SlidersHorizontal size={17} />
            Filters
          </button>

        </div>

        {loading ? (

          <div className="py-20 text-center text-gray-500">
            Finding verified stays...
          </div>

        ) : homestays.length === 0 ? (

          <div className="rounded-3xl border border-gray-200 bg-white p-12 text-center">

            <MapPin
              className="mx-auto text-gray-300"
              size={42}
            />

            <h3 className="mt-5 text-xl font-bold">
              No stays found
            </h3>

            <p className="mt-2 text-sm text-gray-500">
              Try another city.
            </p>

          </div>

        ) : (

          <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">

            {homestays.map((homestay) => (
              <HomestayCard
                key={homestay._id}
                homestay={homestay}
              />
            ))}

          </div>

        )}

      </section>

    </div>
  );
}

function HomestayCard({ homestay }) {

  const image =
    homestay.images?.length > 0
      ? homestay.images[0]
      : "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=1000&q=80";

  return (
    <Link
      to={`/homestays/${homestay._id}`}
      className="group overflow-hidden rounded-2xl border border-gray-200 bg-white transition hover:-translate-y-1 hover:shadow-xl"
    >

      <div className="relative h-60 overflow-hidden">

        <img
          src={image}
          alt={homestay.name}
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
        />

        <div className="absolute left-4 top-4 flex items-center gap-1 rounded-full bg-white px-3 py-1.5 text-xs font-semibold text-emerald-700 shadow">
          <ShieldCheck size={14} />
          Verified
        </div>

      </div>

      <div className="p-5">

        <h3 className="text-lg font-bold text-gray-900">
          {homestay.name}
        </h3>

        <div className="mt-2 flex items-center gap-1 text-sm text-gray-500">
          <MapPin size={15} />
          {homestay.location?.city || "Unknown"},{" "}
          {homestay.location?.state || ""}
        </div>

        <div className="mt-5 flex items-end justify-between">

          <div>
            <span className="text-xl font-bold text-gray-900">
              ₹{homestay.pricePerNight}
            </span>

            <span className="text-sm text-gray-500">
              {" "} / night
            </span>
          </div>

          <span className="text-sm font-semibold text-emerald-600">
            View Stay →
          </span>

        </div>

      </div>

    </Link>
  );
}

export default Explore;