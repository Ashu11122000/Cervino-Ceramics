import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const navigate = useNavigate();
  const [data, setData] = useState({ username: "", password: "" });
  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setData((prev) => ({ ...prev, [name]: value }));
    setErrors((prevErrors) => ({ ...prevErrors, [name]: "" }));
  };

  const validateEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  const alluserUrl = "http://ec2-65-2-70-219.ap-south-1.compute.amazonaws.com:8000/api/all-users"

  const postUrl = "http://ec2-65-2-70-219.ap-south-1.compute.amazonaws.com:8000/api/sign-in";

  const handleSubmit = async (e) => {
    e.preventDefault();
    const newErrors = {};

    if (!data.username.trim()) newErrors.username = "Username is required.";
    else if (!validateEmail(data.username)) newErrors.username = "Enter a valid email.";
    if (!data.password.trim()) newErrors.password = "Password is required.";

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      setSuccess("");
      return;
    }

    try {
      // Fetch all users
      const allUserResponse = await fetch(alluserUrl);
      const allUsers = await allUserResponse.json();
      const allUsersData = allUsers.data;
      console.log(allUsersData)

      // Check if user exists
      const matchedUser = allUsersData.find(user => user.email === data.username);
      if (!matchedUser) {
        setErrors({ form: "User not found. Please sign up." });
        return;
      }

      // Now send the login request
      const response = await fetch(postUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      const result = await response.json();

      if (response.ok && result.token) {
        localStorage.setItem("token", result.token);
        localStorage.setItem("username", JSON.stringify(result.username));
        localStorage.setItem("name", matchedUser.username); // Store the user's name
        console.log(matchedUser)
        setSuccess("Login successful!");
        setErrors({});
        setData({ username: "", password: "" });

        setTimeout(() => navigate("/"), 1500);
      } else {
        setErrors({ form: result.message || "Invalid username or password." });
        setSuccess("");
      }
    } catch (err) {
      console.error(err);
      setErrors({ form: "Network error. Please try again." });
      setSuccess("");
    }
  };



  const handleClose = () => navigate("/");

  return (
    <div className="fixed px-4 inset-0 z-50 flex items-center justify-center bg-black/80">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-lg p-6 relative">
        <div className="flex items-center justify-center gap-2 w-full mb-4">
          <h1 className="text-xl sm:text-2xl text-[var(--var-red-col)] font-bold">Login</h1>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {errors.form && <p className="text-red-600 text-sm">{errors.form}</p>}
          {success && <p className="text-green-600 text-sm">{success}</p>}

          <div>
            <label htmlFor="username" className="block text-sm font-medium text-[var(--var-red-col)]">
Email            </label>
            <input
              type="email"
              name="username"
              id="username"
              placeholder="example@mail.com"
              value={data.username}
              onChange={handleChange}
              className="w-full p-2 mt-1 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            {errors.username && <p className="text-[var(--var-red-col)] text-xs mt-1">{errors.username}</p>}
          </div>

          <div>
            <label htmlFor="password" className="block text-sm font-medium text-[var(--var-red-col)]">
              Password
            </label>
            <input
              type="password"
              name="password"
              id="password"
              placeholder="Password"
              value={data.password}
              onChange={handleChange}
              className="w-full p-2 mt-1 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            {errors.password && <p className="text-[var(--var-red-col)] text-xs mt-1">{errors.password}</p>}

            <div className="text-sm text-right mt-1">
              <span
                onClick={() => navigate("/forgot-password")}
                className="text-[var(--var-red-col)] cursor-pointer hover:underline"
              >
                Forgot Password?
              </span>
            </div>
          </div>

          <div className="flex items-center justify-center gap-4">
            <button
              type="button"
              className="text-gray-500 border-2 cursor-pointer border-gray-500 px-4 py-2 rounded-xl hover:text-gray-700 text-base font-medium"
              onClick={handleClose}
              aria-label="Cancel"
            >
              Cancel
            </button>

            <button
              type="submit"
              className="bg-[var(--var-red-col)] cursor-pointer text-white px-5 py-2 rounded-lg font-medium hover:bg-red-600 transition duration-300"
            >
              Log In
            </button>
          </div>
        </form>

        <div className="text-sm mt-4 text-gray-600 text-center">
          Don’t have an ID?{" "}
          <span
            onClick={() => navigate("/Signup")}
            className="text-[var(--var-red-col)] font-semibold cursor-pointer hover:underline"
          >
            Sign Up!
          </span>
        </div>
      </div>
    </div>
  );
}
