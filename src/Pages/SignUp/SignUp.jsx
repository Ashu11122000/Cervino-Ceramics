import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import countries from "world-countries";

export default function Signup() {
  const navigate = useNavigate();
  const [data, setData] = useState({
    username: "", email: "", number: "", pincode: "",
    country: "", password: "", cpassword: ""
  });

  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState("");
  const countryList = countries.map((c) => c.name.common).sort();

  useEffect(() => {
    document.body.classList.add("modal-open");
    return () => {
      document.body.classList.remove("modal-open");
    };
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setData(prev => ({ ...prev, [name]: value }));
    setErrors(prev => ({ ...prev, [name]: "" }));
  };

  const validateEmail = (email) =>
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  const handleSubmit = async (e) => {
  e.preventDefault();

  const { username, email, number, pincode, password, cpassword, country } = data;
  const newErrors = {};

  // Validation checks
  if (!username.trim()) newErrors.username = "Full name is required.";
  if (!email.trim()) newErrors.email = "Email is required.";
  else if (!validateEmail(email)) newErrors.email = "Enter a valid email.";
  if (!number.trim()) newErrors.number = "Phone number is required.";
  else if (!/^\d{10}$/.test(number)) newErrors.number = "Must be 10 digits.";
  if (!pincode.trim()) newErrors.pincode = "Correct Pincode required.";
  if (!country) newErrors.country = "Country is required.";
  if (!password.trim()) newErrors.password = "Password is required.";
  if (!cpassword.trim()) newErrors.cpassword = "Confirm password is required.";
  else if (password !== cpassword) newErrors.cpassword = "Passwords do not match.";

  // If any errors, set them and stop submission
  if (Object.keys(newErrors).length > 0) {
    setErrors(newErrors);
    setSuccess("");
    return;
  }

  try {
    const response = await fetch(
      "http://ec2-65-2-70-219.ap-south-1.compute.amazonaws.com:8000/api/sign-up",
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      }
    );

    const result = await response.json();

    if (response.ok && result.token) {
      // Store token and user info in localStorage
      localStorage.setItem("token", result.token);
      console.log(username)
      localStorage.setItem("user", JSON.stringify(result.user.username));


      setSuccess("Signup successful!");
      setErrors({});
      setData({
        username: "",
        email: "",
        number: "",
        pincode: "",
        country: "",
        password: "",
        cpassword: "",
      });

      setTimeout(() => {
        navigate("/");
      }, 1500);
    } else {
      setErrors({ form: result.message || "Signup failed. Try again." });
      setSuccess("");
    }
  } catch (error) {
    setErrors({ form: "Network error. Try again." });
    setSuccess("");
  }
};

  const handleClose = () => {
    navigate("/");
  };

  return (
    <div className="fixed inset-0 z-50 bg-black bg-opacity-50 flex items-center justify-center px-4 py-10">
      <div className="bg-white w-full max-w-md px-6 py-8 rounded-xl shadow-2xl relative animate-fadeIn">
        <h1 className="text-2xl text-[var(--var-red-col)] font-bold mb-4 text-center">
          Create an Account
        </h1>

        <form onSubmit={handleSubmit} className="space-y-3">
          {errors.form && <p className="text-red-600 text-sm text-center">{errors.form}</p>}
          {success && <p className="text-green-600 text-sm text-center">{success}</p>}

          <InputField label="Full Name" name="username" value={data.username} onChange={handleChange} error={errors.username} />
          <InputField label="Email" type="email" name="email" value={data.email} onChange={handleChange} error={errors.email} />
          <InputField label="Phone Number" name="number" value={data.number} onChange={handleChange} error={errors.number} />

          <div className="flex gap-3">
            <div className="w-1/2">
              <InputField label="Pincode" name="pincode" value={data.pincode} onChange={handleChange} error={errors.pincode} />
            </div>
            <div className="w-1/2">
              <label className="block text-sm font-medium text-gray-700">Country</label>
              <select
                name="country"
                value={data.country}
                onChange={handleChange}
                className="w-full p-2 mt-1 border rounded-lg focus:ring-2 focus:ring-blue-500"
              >
                <option value="">-- Select a country --</option>
                {countryList.map((country) => (
                  <option key={country} value={country}>{country}</option>
                ))}
              </select>
              {errors.country && <p className="text-red-500 text-xs">{errors.country}</p>}
            </div>
          </div>

          <InputField label="Password" type="password" name="password" value={data.password} onChange={handleChange} error={errors.password} />
          <InputField label="Confirm Password" type="password" name="cpassword" value={data.cpassword} onChange={handleChange} error={errors.cpassword} />

          <div className="flex justify-between mt-4">
            <button
              onClick={handleClose}
              type="button"
              className="border border-[var(--var-red-col)] text-[var(--var-red-col)] px-4 py-2 rounded-md font-semibold hover:bg-red-50 transition"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="bg-[var(--var-red-col)] text-white px-4 py-2 rounded-md font-semibold hover:bg-red-600 transition"
            >
              Sign Up
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

function InputField({ label, name, value, onChange, error, type = "text" }) {
  return (
    <div>
      <label className="block text-sm font-medium text-gray-700">{label}</label>
      <input
        type={type}
        name={name}
        placeholder={label}
        value={value}
        onChange={onChange}
        className="w-full p-2 mt-1 border rounded-lg focus:ring-2 focus:ring-blue-500"
      />
      {error && <p className="text-red-500 text-xs">{error}</p>}
    </div>
  );
}
