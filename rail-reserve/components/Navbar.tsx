// import Link from 'next/link'
export default function Navbar() {
  return (
    <nav className="flex items-center justify-between px-6 py-3 border-b bg-white shadow-sm">
      <Link href="/" className="text-xl font-bold text-blue-600">
        🚆 RailReserve
      </Link>
      <div className="space-x-4">
        <Link href="/" className="text-gray-700 hover:text-blue-600">Home</Link>
        <Link href="/results" className="text-gray-700 hover:text-blue-600">Search</Link>
        <Link href="/mybookings" className="text-gray-700 hover:text-blue-600">My Bookings</Link>
      </div>
    </nav>
  );
}
