import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

const Navbar = () => {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    // Simulate checking user from localStorage
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("user");
    setUser(null);
    navigate("/login");
  };

  return (
    <nav className="bg-white shadow-md px-4 py-3 flex justify-between items-center">
      <Link to="/" className="text-xl font-bold text-purple-600">
        MyApp
      </Link>

      <div className="flex gap-6 items-center">
        {!user ? (
          <>
            <Link
              to="/create-user"
              className="text-gray-700 hover:text-purple-600 font-medium"
            >
              Create User
            </Link>
            <Link
              to="/login"
              className="text-gray-700 hover:text-purple-600 font-medium"
            >
              Login
            </Link>
          </>
        ) : (
          <>
            <button
              onClick={handleLogout}
              className="bg-purple-600 text-white px-4 py-1 rounded-lg hover:bg-purple-700 transition"
            >
              Logout
            </button>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
