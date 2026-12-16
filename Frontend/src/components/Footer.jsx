function Footer() {
  return (
    <footer className="bg-gray-950 text-white">
      <div className="mx-auto max-w-7xl px-6 py-12">

        <div className="grid gap-10 md:grid-cols-4">

          <div className="md:col-span-2">
            <h2 className="text-2xl font-bold">Atithi</h2>

            <p className="mt-3 max-w-md text-sm leading-6 text-gray-400">
              Verified local stays and authentic travel experiences,
              designed to help you discover India beyond the usual tourist
              path.
            </p>
          </div>

          <div>
            <h3 className="font-semibold">Explore</h3>

            <div className="mt-4 space-y-3 text-sm text-gray-400">
              <p className="cursor-pointer hover:text-white">Homestays</p>
              <p className="cursor-pointer hover:text-white">Travel Guides</p>
              <p className="cursor-pointer hover:text-white">Destinations</p>
            </div>
          </div>

          <div>
            <h3 className="font-semibold">Atithi</h3>

            <div className="mt-4 space-y-3 text-sm text-gray-400">
              <p className="cursor-pointer hover:text-white">About Us</p>
              <p className="cursor-pointer hover:text-white">Become a Host</p>
              <p className="cursor-pointer hover:text-white">Contact</p>
            </div>
          </div>

        </div>

        <div className="mt-10 border-t border-gray-800 pt-6 text-sm text-gray-500">
          © 2026 Atithi. All rights reserved.
        </div>

      </div>
    </footer>
  );
}

export default Footer;