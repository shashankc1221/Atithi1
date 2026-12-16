import { MapPin, Star, ShieldCheck } from "lucide-react";

function HomestayCard({ homestay }) {
  return (
    <div className="group overflow-hidden rounded-2xl border border-gray-200 bg-white transition hover:-translate-y-1 hover:shadow-lg">

      {/* Image */}
      <div className="relative h-56 overflow-hidden">
        <img
          src={homestay.image}
          alt={homestay.name}
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
        />

        {/* Verified Badge */}
        <div className="absolute left-4 top-4 flex items-center gap-1 rounded-full bg-white px-3 py-1.5 text-xs font-semibold text-emerald-700 shadow">
          <ShieldCheck size={15} />
          Verified
        </div>
      </div>

      {/* Content */}
      <div className="p-5">

        <div className="mb-2 flex items-start justify-between gap-3">
          <h3 className="text-lg font-bold text-gray-900">
            {homestay.name}
          </h3>

          <div className="flex items-center gap-1 text-sm">
            <Star size={15} fill="currentColor" />
            {homestay.rating}
          </div>
        </div>

        <div className="mb-4 flex items-center gap-1 text-sm text-gray-500">
          <MapPin size={15} />
          {homestay.location}
        </div>

        <div className="flex items-end justify-between">
          <div>
            <span className="text-xl font-bold text-gray-900">
              ₹{homestay.price}
            </span>
            <span className="text-sm text-gray-500"> / night</span>
          </div>

          <button className="rounded-full bg-gray-900 px-4 py-2 text-sm font-medium text-white hover:bg-emerald-600">
            View Stay
          </button>
        </div>

      </div>
    </div>
  );
}

export default HomestayCard;