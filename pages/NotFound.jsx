import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="text-center">
        <h1 className="text-6xl font-bold text-black mb-4">404</h1>
        <p className="text-2xl text-gray-600 mb-8">Page Not Found</p>
        <Link to="/" className="bg-cyan-800 text-white px-6 py-3 rounded-xl hover:bg-cyan-700 duration-300">
          Go Home
        </Link>
      </div>
    </div>
  );
}
