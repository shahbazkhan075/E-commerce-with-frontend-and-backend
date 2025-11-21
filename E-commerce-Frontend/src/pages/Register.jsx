import React, { useState } from "react";
import { Link } from "react-router-dom";
import { IoFootsteps } from "react-icons/io5";
import axios from "axios";
import Swal from "sweetalert2"; // ✅ Import SweetAlert2

const Register = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    address: "",
    password: "",
    ConfirmPassword: "", // ✅ use lowercase for consistency
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const register = async () => {
    try {
      const { name, email, address, password, ConfirmPassword } = formData;
      const newUser = { name, email, address, password, ConfirmPassword };

      if (/\s/.test(password)) {
        Swal.fire({
          icon: "warning",
          title: "Invalid Password",
          text: "Password should not contain spaces!",
        });
        return;
      }

      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email)) {
        Swal.fire({
          icon: "warning",
          title: "Invalid Email",
          text: "Please enter a valid email address.",
        });
        return;
      }

      const response = await axios.post(
        "http://localhost:4000/api/auth/register",
        newUser
      );

      Swal.fire({
        icon: "success",
        title: "Registration Successful 🎉",
        text: response.data.message || "User registered successfully!",
        confirmButtonColor: "#3085d6",
      });

      setFormData({
        name: "",
        email: "",
        address: "",
        password: "",
        confirmPassword: "",
      });
    } catch (error) {
      console.error("Registration Error:", error.response?.data || error.message);
      Swal.fire({
        icon: "error",
        title: "Registration Failed 😞",
        text:
          error.response?.data?.message ||
          "Something went wrong while registering!",
        confirmButtonColor: "#d33",
      });
    }
  };

  return (
    <div className="flex min-h-screen">
      {/* Left Side - Image or Branding Section */}
      <div
        className="hidden md:flex w-1/2 justify-center items-center relative overflow-hidden"
        style={{
          background: "linear-gradient(to right, #373b44, #4286f4)",
        }}
      >
        <div className="text-center text-white z-10">
          <h1 className="text-5xl font-extrabold mb-4">Welcome to</h1>
          <div className="flex items-center justify-center space-x-2 mb-2">
            <IoFootsteps className="text-yellow-300 text-4xl" />
            <h1 className="text-5xl font-extrabold text-white">Sneaker</h1>
            <span className="text-yellow-300 font-bold text-2xl">Adda ✨</span>
          </div>
          <p className="text-lg font-medium text-gray-200 px-10">
            Step up your style game with our exclusive sneaker collection.
          </p>
        </div>
      </div>

      {/* Right Side - Register Form */}
      <div className="w-full md:w-1/2 flex flex-col justify-center items-center px-8 py-12 bg-white">
        <div className="w-full max-w-md">
          <h2 className="text-4xl font-bold text-gray-800 mb-6 text-center">
            Create Your Account
          </h2>

          <div className="space-y-6">
            {/* Full Name */}
            <div>
              <label className="block text-gray-700 font-semibold mb-1">
                Full Name
              </label>
              <input
                type="text"
                placeholder="Name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:outline-none"
              />
            </div>

            {/* Email */}
            <div>
              <label className="block text-gray-700 font-semibold mb-1">
                Email Address
              </label>
              <input
                type="email"
                placeholder="Email"
                value={formData.email}
                onChange={handleChange}
                name="email"
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:outline-none"
                required
              />
            </div>

            {/* Password */}
            <div>
              <label className="block text-gray-700 font-semibold mb-1">
                Password
              </label>
              <input
                type="password"
                placeholder="Password"
                value={formData.password}
                onChange={handleChange}
                name="password"
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:outline-none"
                required
              />
            </div>

            {/* Confirm Password */}
            <div>
              <label className="block text-gray-700 font-semibold mb-1">
                Confirm Password
              </label>
              <input
                type="password"
                placeholder="Confirm Password"
                value={formData.ConfirmPassword}
                onChange={handleChange}
                name="ConfirmPassword"
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:outline-none"
                required
              />
            </div>

            {/* Address */}
            <div>
              <label className="block text-gray-700 font-semibold mb-1">
                Address
              </label>
              <input
                type="text"
                placeholder="Address"
                value={formData.address}
                onChange={handleChange}
                name="address"
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:outline-none"
                required
              />
            </div>

            {/* Register Button */}
            <button
              type="submit"
              className="w-full bg-blue-600 text-white font-semibold py-2 rounded-md hover:bg-blue-700 transition duration-300"
              onClick={register}
            >
              Register
            </button>
          </div>

          {/* Footer */}
          <p className="text-center text-gray-600 mt-6 text-sm">
            Already have an account?{" "}
            <Link
              to="/login"
              className="text-blue-600 font-semibold hover:underline"
            >
              Login
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Register;
