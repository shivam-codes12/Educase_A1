import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const navigate = useNavigate();
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    const storedUser = JSON.parse(localStorage.getItem("userData"));

    if (!storedUser) {
      setError("No user found. Please create an account first.");
      return;
    }

    if (
      form.email === storedUser.email &&
      form.password === storedUser.password
    ) {
      setSuccess("Login successful!");
      localStorage.setItem("user", JSON.stringify(storedUser)); // ✅ store logged-in user
      setTimeout(() => navigate("/accountsetting"), 1000); // redirect after login
    } else {
      setError("Invalid email or password.");
    }
  };

  return (
    <div className="min-w-[98vw] h-screen flex justify-center items-start bg-gradient-to-br from-purple-50 to-gray-100">
      <div className="bg-white p-8  w-full max-w-md">
        <h2 className="text-4xl font-bold text-gray-800 ">
          Sign in to your PopX account
        </h2>
        <p className="text-gray-500 text-lg  mt-2 mb-6">
          Lorem ipsum dolor sit amet,
          <br /> consectetur adipiscing elit.
        </p>

        <form onSubmit={handleSubmit} className="flex flex-col space-y-5">
          <div>
            <label className="text-sm font-medium text-purple-700">
              Email Address
            </label>
            <input
              type="email"
              name="email"
              placeholder="Enter email address"
              value={form.email}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-md px-3 py-2 mt-1 text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-purple-500"
              required
            />
          </div>

          <div>
            <label className="text-sm font-medium text-purple-700">
              Password
            </label>
            <input
              type="password"
              name="password"
              placeholder="Enter password"
              value={form.password}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-md px-3 py-2 mt-1 text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-purple-500"
              required
            />
          </div>

          {error && <p className="text-red-500 text-xs">{error}</p>}
          {success && <p className="text-green-600 text-xs">{success}</p>}

          <button
            type="submit"
            className="bg-gray-300 text-white text-sm py-2 rounded-md mt-2 font-medium hover:bg-purple-700 transition duration-200"
          >
            Login
          </button>
        </form>

        <p className="text-center text-sm text-gray-500 mt-6">
          Don’t have an account?{" "}
          <a
            href="/create-user"
            className="text-purple-600 font-medium hover:underline"
          >
            Create one
          </a>
        </p>
      </div>
    </div>
  );
}
