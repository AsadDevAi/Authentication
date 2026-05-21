
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { X, Menu } from "lucide-react";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  function logout() {
    localStorage.removeItem("token");
    navigate("/login");
  }

  return (
    <nav className="bg-gradient-to-r from-black via-gray-900 to-gray-900 sticky top-0 z-50 text-white">
      <div className="flex mx-auto px-5 py-5 justify-between items-center max-w-[1440px]">
        <Link to="/" className="text-3xl font-bold text-cyan-400">
          LIBRARY
        </Link>

        <div className="hidden md:flex gap-6 items-center">
          <Link className="hover:text-blue-400 duration-300" to="/">
            Home
          </Link>
          <Link className="hover:text-blue-400 duration-300" to="/books">
            Books
          </Link>
          {token ? (
            <>
              <Link className="hover:text-blue-400 duration-300" to="/profile">
                Profile
              </Link>
              <button
                onClick={logout}
                className="bg-red-500 px-6 py-2 rounded-2xl hover:bg-red-400 duration-300"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link className="hover:text-blue-400 duration-300" to="/login">
                Login
              </Link>
              <Link
                to="/register"
                className="bg-cyan-800 px-6 py-2 rounded-2xl hover:bg-white hover:text-cyan-800 duration-300"
              >
                Register
              </Link>
            </>
          )}
        </div>

        <button
          className="md:hidden"
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={32} /> : <Menu size={32} />}
        </button>
      </div>

      {open && (
        <div className="md:hidden flex flex-col items-center gap-6 py-8 bg-gray-900 border-t border-gray-700">
          <Link
            onClick={() => setOpen(false)}
            className="hover:text-blue-400 duration-300"
            to="/"
          >
            Home
          </Link>
          <Link
            onClick={() => setOpen(false)}
            className="hover:text-blue-400 duration-300"
            to="/books"
          >
            Books
          </Link>
          {token ? (
            <>
              <Link
                onClick={() => setOpen(false)}
                className="hover:text-blue-400 duration-300"
                to="/profile"
              >
                Profile
              </Link>
              <button
                onClick={logout}
                className="bg-red-500 px-6 py-2 rounded-2xl hover:bg-red-400 duration-300"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link
                onClick={() => setOpen(false)}
                className="hover:text-blue-400 duration-300"
                to="/login"
              >
                Login
              </Link>
              <Link
                onClick={() => setOpen(false)}
                to="/register"
                className="bg-cyan-800 px-6 py-2 rounded-2xl hover:bg-white hover:text-cyan-800 duration-300"
              >
                Register
              </Link>
            </>
          )}
        </div>
      )}
    </nav>
  );
}

