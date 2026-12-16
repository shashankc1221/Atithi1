import { Star, MapPin } from "lucide-react";

const homestays = [
  {
    id: 1,
    name: "The Heritage Courtyard",
    location: "Lucknow, Uttar Pradesh",
    price: 2200,
    rating: 4.8,
    image:
      "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=1000",
  },
  {
    id: 2,
    name: "Mango Grove Homestay",
    location: "Varanasi, Uttar Pradesh",
    price: 1800,
    rating: 4.7,
    image:
      "https://images.unsplash.com/photo-1494526585095-c41746248156?w=1000",
  },
  {
    id: 3,
    name: "Riverside Local Stay",
    location: "Rishikesh, Uttarakhand",
    price: 2500,
    rating: 4.9,
    image:
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=1000",
  },
  {
    id: 4,
    name: "Mountain Escape",
    location: "Manali, Himachal Pradesh",
    price: 3200,
    rating: 4.9,
    image:
      "https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=1000",
  },
  {
    id: 5,
    name: "Royal Desert Stay",
    location: "Jaisalmer, Rajasthan",
    price: 2700,
    rating: 4.7,
    image:
      "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=1000",
  },
  {
    id: 6,
    name: "Beachside Villa",
    location: "Goa",
    price: 3500,
    rating: 4.9,
    image:
      "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=1000",
  },
];

function Homestays() {
  return (
    <div className="min-h-screen bg-stone-50 py-16">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-12 text-center">
          <h1 className="text-4xl font-bold text-gray-900">
            Verified Homestays
          </h1>

          <p className="mt-4 text-lg text-gray-600">
            Discover trusted and physically verified homestays across India.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {homestays.map((stay) => (
            <div
              key={stay.id}
              className="overflow-hidden rounded-2xl bg-white shadow-lg transition hover:-translate-y-2 hover:shadow-2xl"
            >
              <img
                src={stay.image}
                alt={stay.name}
                className="h-64 w-full object-cover"
              />

              <div className="p-5">
                <div className="mb-2 flex items-center justify-between">
                  <h2 className="text-xl font-bold">{stay.name}</h2>

                  <div className="flex items-center gap-1">
                    <Star
                      size={18}
                      className="fill-yellow-400 text-yellow-400"
                    />
                    <span className="font-semibold">{stay.rating}</span>
                  </div>
                </div>

                <div className="mb-4 flex items-center gap-2 text-gray-500">
                  <MapPin size={18} />
                  <span>{stay.location}</span>
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-2xl font-bold text-emerald-600">
                      ₹{stay.price}
                    </span>
                    <span className="text-gray-500"> / night</span>
                  </div>

                  <button className="rounded-lg bg-emerald-600 px-4 py-2 font-semibold text-white transition hover:bg-emerald-700">
                    View Details
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Homestays;