import Link from "next/link";

export default function Home() {
  return (
    <>
     <section className="h-screen bg-gradient-to-r from-blue-900 via-purple-800 to-cyan-600 flex flex-col justify-center items-center text-center text-white">

        <h1 className="text-6xl font-bold text-black">
  🌍 AI Travel Planner
</h1>

<p className="mt-4 text-xl text-black">
  Plan smarter. Travel better. Generate complete AI itineraries in seconds.
</p>
        <div className="mt-8 flex justify-center gap-4">
  <Link href="/trip">
    <button className="bg-blue-600 text-white px-6 py-3 rounded-lg font-bold">
      Plan My Trip
    </button>
  </Link>

  <Link href="/dashboard">
    <button className="bg-green-600 text-white px-6 py-3 rounded-lg font-bold">
      Dashboard
    </button>
  </Link>
</div>

      </section>

      <section className="py-20 bg-gray-100">

        <h2 className="text-5xl font-bold text-center mb-12">
          Popular Destinations
        </h2>

        <div className="max-w-6xl mx-auto grid grid-cols-3 gap-8 px-4">

          <div className="bg-white rounded-xl shadow-xl overflow-hidden">
            <img
              src="https://images.unsplash.com/photo-1512343879784-a960bf40e7f2"
              className="h-60 w-full object-cover"
            />
            <h3 className="text-2xl font-bold p-4">Goa</h3>
          </div>

          <div className="bg-white rounded-xl shadow-xl overflow-hidden">
            <img
              src="https://images.unsplash.com/photo-1506744038136-46273834b3fb"
              className="h-60 w-full object-cover"
            />
            <h3 className="text-2xl font-bold p-4">Manali</h3>
          </div>

          <div className="bg-white rounded-xl shadow-xl overflow-hidden">
            <img
              src="https://images.unsplash.com/photo-1512453979798-5ea266f8880c"
              className="h-60 w-full object-cover"
            />
            <h3 className="text-2xl font-bold p-4">Dubai</h3>
          </div>

        </div>

      </section>
    </>
  );
}