import {
  Search,
  ShieldCheck,
  MapPin,
  Compass,
  Heart,
} from "lucide-react";

import HomestayCard from "../components/HomestayCard";

// const homestays = [
//   {
//     id: 1,
//     name: "The Heritage Courtyard",
//     location: "Lucknow, Uttar Pradesh",
//     price: 2200,
//     rating: 4.8,
//     image:
//       "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=1000&q=80",
//   },
//   {
//     id: 2,
//     name: "Mango Grove Homestay",
//     location: "Varanasi, Uttar Pradesh",
//     price: 1800,
//     rating: 4.7,
//     image:
//       "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1000&q=80",
//   },
//   {
//     id: 3,
//     name: "Riverside Local Stay",
//     location: "Rishikesh, Uttarakhand",
//     price: 2500,
//     rating: 4.9,
//     image:
//       "https://images.unsplash.com/photo-1601918774946-25832a4be0d6?auto=format&fit=crop&w=1000&q=80",
//   },
// ];


const homestays = [
  {
    id: 1,
    name: "The Heritage Courtyard",
    location: "Lucknow, Uttar Pradesh",
    price: 2200,
    rating: 4.8,
    image:
      "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=1000&q=80",
  },
  {
    id: 2,
    name: "Mango Grove Homestay",
    location: "Varanasi, Uttar Pradesh",
    price: 1800,
    rating: 4.7,
    image:
      "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1000&q=80",
  },
  {
    id: 3,
    name: "Riverside Local Stay",
    location: "Rishikesh, Uttarakhand",
    price: 2500,
    rating: 4.9,
    image:
      "https://images.unsplash.com/photo-1601918774946-25832a4be0d6?auto=format&fit=crop&w=1000&q=80",
  },
];

function Home() {
  return (
    <main>

      {/* HERO */}
      <section className="relative overflow-hidden bg-stone-950">

        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=1800&q=85"
            alt="Beautiful homestay"
            className="h-full w-full object-cover opacity-45"
          />
        </div>

        <div className="relative mx-auto max-w-7xl px-6 py-24 md:py-32">

          <div className="max-w-3xl">

            <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm text-white backdrop-blur">
              <ShieldCheck size={17} />
              Physically verified stays
            </div>

            <h1 className="text-4xl font-bold leading-tight text-white md:text-6xl">
              Stay local.
              <br />
              <span className="text-emerald-400">
                Experience more.
              </span>
            </h1>

            <p className="mt-6 max-w-2xl text-lg leading-8 text-gray-200">
              Discover trusted local homestays and unlock authentic
              experiences curated for your destination.
            </p>

          </div>

          {/* Search */}
          <div className="mt-10 rounded-2xl bg-white p-3 shadow-2xl md:flex md:items-center">

            <div className="flex flex-1 items-center gap-3 px-4 py-3">
              <MapPin className="text-emerald-600" size={21} />

              <div>
                <p className="text-xs font-semibold uppercase text-gray-400">
                  Destination
                </p>

                <input
                  type="text"
                  placeholder="Where do you want to go?"
                  className="w-full bg-transparent text-sm font-medium outline-none"
                />
              </div>
            </div>

            <div className="hidden h-10 w-px bg-gray-200 md:block" />

            <div className="flex flex-1 items-center gap-3 px-4 py-3">
              <Compass className="text-emerald-600" size={21} />

              <div>
                <p className="text-xs font-semibold uppercase text-gray-400">
                  Experience
                </p>

                <p className="text-sm font-medium text-gray-700">
                  What do you want to explore?
                </p>
              </div>
            </div>

            <button className="flex items-center justify-center gap-2 rounded-xl bg-emerald-600 px-7 py-4 font-semibold text-white hover:bg-emerald-700">
              <Search size={19} />
              Search
            </button>

          </div>
        </div>
      </section>

      {/* TRUST SECTION */}
      <section className="border-b border-gray-100 bg-white">
        <div className="mx-auto grid max-w-7xl gap-8 px-6 py-10 md:grid-cols-3">

          <div className="flex items-center gap-4">
            <ShieldCheck className="text-emerald-600" size={30} />

            <div>
              <h3 className="font-bold">Physically Verified</h3>
              <p className="text-sm text-gray-500">
                Every stay is inspected before listing.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <Compass className="text-emerald-600" size={30} />

            <div>
              <h3 className="font-bold">Local Experiences</h3>
              <p className="text-sm text-gray-500">
                Discover places beyond the usual tourist spots.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <Heart className="text-emerald-600" size={30} />

            <div>
              <h3 className="font-bold">Travel With Confidence</h3>
              <p className="text-sm text-gray-500">
                Trusted stays and curated local information.
              </p>
            </div>
          </div>

        </div>
      </section>

      {/* HOMESTAYS */}
      <section className="bg-stone-50 py-20">

        <div className="mx-auto max-w-7xl px-6">

          <div className="mb-10 flex items-end justify-between">

            <div>
              <p className="mb-2 text-sm font-bold uppercase tracking-wider text-emerald-600">
                Discover Atithi
              </p>

              <h2 className="text-3xl font-bold text-gray-900 md:text-4xl">
                Stays worth discovering
              </h2>

              <p className="mt-3 text-gray-500">
                Handpicked and physically verified homes from local hosts.
              </p>
            </div>

            <button className="hidden text-sm font-semibold text-emerald-700 md:block">
              View all stays →
            </button>

          </div>

          <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
            {homestays.map((homestay) => (
              <HomestayCard
                key={homestay.id}
                homestay={homestay}
              />
            ))}
          </div>

        </div>
      </section>

      {/* HOW IT WORKS */}
      <section id="how-it-works" className="bg-white py-20">

        <div className="mx-auto max-w-7xl px-6">

          <div className="mx-auto mb-14 max-w-2xl text-center">

            <p className="mb-2 text-sm font-bold uppercase tracking-wider text-emerald-600">
              Simple by design
            </p>

            <h2 className="text-3xl font-bold md:text-4xl">
              From stay to experience
            </h2>

            <p className="mt-4 text-gray-500">
              Atithi connects your accommodation with everything worth
              experiencing around you.
            </p>

          </div>

          <div className="grid gap-10 md:grid-cols-3">

            <div className="text-center">
              <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-emerald-50 text-xl font-bold text-emerald-600">
                01
              </div>

              <h3 className="text-lg font-bold">Choose a verified stay</h3>

              <p className="mt-2 text-sm leading-6 text-gray-500">
                Browse authentic homestays that have been physically
                inspected and verified.
              </p>
            </div>

            <div className="text-center">
              <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-emerald-50 text-xl font-bold text-emerald-600">
                02
              </div>

              <h3 className="text-lg font-bold">Book your trip</h3>

              <p className="mt-2 text-sm leading-6 text-gray-500">
                Check availability, choose your dates and securely confirm
                your stay.
              </p>
            </div>

            <div className="text-center">
              <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-emerald-50 text-xl font-bold text-emerald-600">
                03
              </div>

              <h3 className="text-lg font-bold">Unlock the local guide</h3>

              <p className="mt-2 text-sm leading-6 text-gray-500">
                Your booking unlocks curated places, food, stories and
                experiences around your destination.
              </p>
            </div>

          </div>

        </div>
      </section>

      {/* CTA */}
      <section id="guides" className="bg-emerald-700 py-20">

        <div className="mx-auto max-w-4xl px-6 text-center">

          <h2 className="text-3xl font-bold text-white md:text-5xl">
            Your stay is just the beginning.
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-lg text-emerald-50">
            Book a trusted local stay and discover the stories, food and
            places that make your destination special.
          </p>

          <button className="mt-8 rounded-full bg-white px-7 py-3.5 font-semibold text-emerald-700 hover:bg-gray-100">
            Explore Atithi
          </button>

        </div>

      </section>

    </main>
  );
}

export default Home;