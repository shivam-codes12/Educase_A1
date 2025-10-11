import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

const Home = () => {
  const navigate = useNavigate();
  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem("user"));
    if (storedUser) {
      navigate("/accountsetting");
    }
  }, []);
  return (
    <div className="flex flex-col md:flex-row w-[98vw] h-[90vh] bg-gray-50">
      {/* Left Section - Circles */}

      {/* Right Section - Text + Buttons */}
      <div className="flex-1 flex flex-col items-center justify-end p-6 md:p-12 text-center">
        <h1 className="text-2xl md:text-3xl font-bold text-gray-800">
          Welcome to <span className="text-purple-600">PopX</span>
        </h1>
        <p className="text-gray-500 text-sm md:text-base mt-2 mb-8 max-w-sm">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit,
        </p>

        <div className="w-full max-w-xs flex flex-col gap-3">
          <button
            onClick={() => navigate("/create-user")}
            className="bg-purple-600 hover:bg-purple-700 text-white font-medium py-2 rounded-lg transition-colors"
          >
            Create Account
          </button>
          <button
            onClick={() => navigate("/login")}
            className="bg-purple-200 hover:bg-purple-300 text-purple-800 font-medium py-2 rounded-lg transition-colors"
          >
            Already Registered? Login
          </button>
        </div>
      </div>
    </div>
  );
};

export default Home;
