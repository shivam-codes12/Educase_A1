import { useState } from "react";

export default function CreateAccount() {
  const [form, setForm] = useState({
    fullName: "",
    phone: "",
    email: "",
    password: "",
    company: "",
    profileImage: "https://i.pravatar.cc/100?img=5",
    isAgency: "Yes",
  });

  const [success, setSuccess] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (form.phone.length !== 10) {
      alert("Phone number must be 10 digits");
      return;
    }

    localStorage.setItem("userData", JSON.stringify(form));
    setSuccess(true);
    setForm({
      fullName: "",
      phone: "",
      email: "",
      password: "",
      company: "",
      isAgency: "Yes",
    });
  };

  return (
    <div className="min-w-[98vw] h-screen flex flex-col items-center bg-gray-50 overflow-x-hidden">
      <div className="flex flex-col items-center justify-center w-full mt-6">
        <div className="w-full max-w-xs bg-white rounded-xl p-6 shadow-md">
          <h2 className="text-4xl font-semibold mb-6 text-gray-900 leading-tight">
            Create your <span className="text-purple-700">PopX</span> account
          </h2>

          <form className="space-y-4" onSubmit={handleSubmit}>
            {[
              { label: "Full Name", name: "fullName", type: "text" },
              { label: "Phone number", name: "phone", type: "tel" },
              { label: "Email address", name: "email", type: "email" },
              { label: "Password", name: "password", type: "password" },
              { label: "Company name", name: "company", type: "text" },
            ].map((field) => (
              <div key={field.name} className="flex flex-col gap-1">
                <label className="text-[13px] font-medium text-purple-600">
                  {field.label}
                  <span className="text-red-500">*</span>
                </label>
                <input
                  type={field.type}
                  name={field.name}
                  value={form[field.name]}
                  onChange={(e) => {
                    const value = e.target.value;
                    if (field.name === "phone") {
                      if (/^\d{0,10}$/.test(value)) {
                        setForm({ ...form, [field.name]: value });
                      }
                    } else {
                      setForm({ ...form, [field.name]: value });
                    }
                  }}
                  placeholder={field.label}
                  required
                  className="border border-gray-300 rounded-md px-3 py-2 text-sm text-gray-900 focus:outline-none focus:ring-1 focus:ring-purple-600 placeholder-gray-400"
                />
                {field.name === "phone" &&
                  form.phone.length > 0 &&
                  form.phone.length < 10 && (
                    <p className="text-red-500 text-xs mt-1">
                      Phone number must be 10 digits
                    </p>
                  )}
              </div>
            ))}

            <div className="flex flex-col gap-2">
              <label className="text-[13px] font-medium text-gray-700">
                Are you an Agency? <span className="text-red-500">*</span>
              </label>
              <div className="flex items-center gap-4">
                {["Yes", "No"].map((option) => (
                  <label key={option} className="flex items-center gap-2">
                    <input
                      type="radio"
                      name="isAgency"
                      value={option}
                      checked={form.isAgency === option}
                      onChange={() => setForm({ ...form, isAgency: option })}
                      className="accent-purple-600 w-4 h-4"
                    />
                    <span className="text-gray-900 text-[14px]">{option}</span>
                  </label>
                ))}
              </div>
            </div>

            <button
              type="submit"
              className="w-full bg-purple-700 hover:bg-purple-800 text-white text-sm font-semibold py-3 rounded-md mt-4 transition-colors"
            >
              Create Account
            </button>

            {success && (
              <p className="text-green-600 text-sm mt-2 text-center">
                ✅ Account created successfully and saved locally!
              </p>
            )}
          </form>
        </div>
      </div>
    </div>
  );
}
