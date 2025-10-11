import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const MyProfile = () => {
  const [user, setUser] = useState({});
  const navigate = useNavigate();
  const [profileImage, setProfileImage] = useState(
    "https://i.pravatar.cc/100?img=5"
  );

  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem("user"));
    if (!storedUser) {
      navigate("/login");
    }
    if (storedUser) {
      setUser(storedUser);
      if (storedUser.profileImage) setProfileImage(storedUser.profileImage);
    }
  }, []);

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const imageUrl = URL.createObjectURL(file);
      setProfileImage(imageUrl);

      // Update in localStorage
      const updatedUser = { ...user, profileImage: imageUrl };
      localStorage.setItem("user", JSON.stringify(updatedUser));
      setUser(updatedUser);
    }
  };

  return (
    <div className="min-w-[98vw] h-screen bg-gray-50 flex justify-center py-6">
      <div className="w-full max-md:h-2/5 md:h-3/5 max-w-sm bg-white border-b-2 border-dotted border-gray-500 shadow-sm p-5">
        {/* Title */}
        <h2 className="text-gray-800 font-semibold text-base mb-5 border-b-2 p-2 border-gray-200">
          Account Settings
        </h2>

        {/* Profile Section */}
        <div className="flex items-center gap-4 pb-4 mb-4">
          <div className="relative w-14 h-14 shrink-0">
            <label htmlFor="profileImage" className="cursor-pointer">
              <img
                src={profileImage}
                alt="User"
                className="w-14 h-14 rounded-full object-cover"
              />
              <input
                id="profileImage"
                type="file"
                accept="image/*"
                className="hidden"
                onChange={handleImageChange}
              />
            </label>
            <span className="absolute bottom-0 right-0 bg-purple-600 text-white text-[10px] rounded-full w-4 h-4 flex items-center justify-center border-2 border-white">
              ✓
            </span>
          </div>

          <div className="flex flex-col justify-center">
            <h3 className="font-semibold text-gray-800 text-sm leading-tight">
              {user.fullName}
            </h3>
            <p className="text-xs text-gray-500 leading-tight">{user.email}</p>
          </div>
        </div>

        {/* Bio / Description */}
        <p className="text-xs text-gray-600 leading-relaxed">
          Lorem Ipsum Dolor Sit Amet, Consetetur Sadipscing Elitr, Sed Diam
          Nonumy Eirmod Tempor Invidunt Ut Labore Et Dolore Magna Aliquam Erat,
          Sed Diam.
        </p>
      </div>
    </div>
  );
};

export default MyProfile;
