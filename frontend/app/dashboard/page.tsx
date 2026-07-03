import Link from "next/link";

export default function Dashboard() {
  return (
    <div className="p-10">

      <h1 className="text-4xl font-bold">
        Dashboard
      </h1>
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white p-8 rounded-2xl mt-6">

  <h2 className="text-3xl font-bold">
    Welcome Back 👋
  </h2>

  <p className="mt-2">
    Ready for your next adventure?
  </p>

</div>

      <div className="grid grid-cols-3 gap-4 mt-8">

      
  <div className="bg-blue-500 text-white p-6 rounded-xl">
    <h2 className="text-2xl font-bold">12</h2>
    <p>Total Trips</p>
  </div>

  <div className="bg-green-500 text-white p-6 rounded-xl">
    <h2 className="text-2xl font-bold">5</h2>
    <p>Countries Visited</p>
  </div>

  <div className="bg-purple-500 text-white p-6 rounded-xl">
    <h2 className="text-2xl font-bold">20</h2>
    <p>AI Suggestions</p>
  </div>
  <h2 className="text-3xl font-bold mt-12 mb-6">
  Recent Trips
</h2>

<div className="grid grid-cols-3 gap-6">

  <div className="shadow-xl rounded-xl overflow-hidden">

    <img
      src="https://images.unsplash.com/photo-1512343879784-a960bf40e7f2"
      className="h-48 w-full object-cover"
    />

    <div className="p-4">
      <h3 className="font-bold text-xl">
        Goa
      </h3>

      <p>3 Days • ₹15000</p>
    </div>

  </div>

  <div className="shadow-xl rounded-xl overflow-hidden">

    <img
      src="https://images.unsplash.com/photo-1506744038136-46273834b3fb"
      className="h-48 w-full object-cover"
    />

    <div className="p-4">
      <h3 className="font-bold text-xl">
        Manali
      </h3>

      <p>5 Days • ₹22000</p>
    </div>

  </div>

</div>

</div>
      <Link href="/trip">
        <button className="bg-blue-500 text-white px-5 py-3 rounded mt-8">
          Plan New Trip
        </button>
      </Link>

    </div>
  );
}