import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="bg-blue-600 p-4 flex gap-6">
      <Link href="/" className="text-white font-bold">
        Home
      </Link>

      <Link href="/dashboard" className="text-white font-bold">
        Dashboard
      </Link>

      <Link href="/trip" className="text-white font-bold">
        Trip
      </Link>

      <Link href="/itinerary" className="text-white font-bold">
        Itinerary
      </Link>
    </nav>
  );
}