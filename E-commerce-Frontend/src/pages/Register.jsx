import React, { useState } from "react";
import { Link } from "react-router-dom";
import { IoFootsteps } from "react-icons/io5";
import axios from "axios";
import Swal from "sweetalert2";

const Register = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    address: "",
    password: "",
    ConfirmPassword: "",
  });

  //  State to track errors
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });

    // Clear error when user types
    setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const register = async () => {
    const { name, email, address, password, ConfirmPassword } = formData;

    //  Inline Validation
    let newErrors = {};

    if (!email.trim()) newErrors.email = "Email is required!";
    else {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email)) newErrors.email = "Invalid email address!";
    }

    if (!address.trim()) newErrors.address = "Address is required!";
    if (password.length < 6) newErrors.password = "Password must be at least 6 characters!";
    if (/\s/.test(password)) newErrors.password = "Password should not contain spaces!";
    if (password !== ConfirmPassword) newErrors.ConfirmPassword = "Passwords do not match!";

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return; // Stop form submission
    }

    try {
      const response = await axios.post(
        "http://localhost:4000/api/auth/register",
        { name, email, address, password, ConfirmPassword }
      );

      Swal.fire({
        icon: "success",
        title: "Registration Successful 🎉",
        text: response.data.message || "User registered successfully!",
      });

      setFormData({
        name: "",
        email: "",
        address: "",
        password: "",
        ConfirmPassword: "",
      });
      setErrors({});
    } catch (error) {
      Swal.fire({
        icon: "error",
        title: "Registration Failed 😞",
        text: error.response?.data?.message || "Something went wrong!",
      });
    }
  };

  return (
    <div className="flex min-h-screen">
      {/* Left Side */}
      <div
        className="hidden md:flex w-1/2 justify-center items-center relative overflow-hidden"
        style={{ background: "linear-gradient(to right, #373b44, #4286f4)" }}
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

      {/* Right Side - Form */}
      <div className="w-full md:w-1/2 flex flex-col justify-center items-center px-8 py-12 bg-white">
        <div className="w-full max-w-md">
          <h2 className="text-4xl font-bold text-gray-800 mb-6 text-center">
            Create Your Account
          </h2>

          <div className="space-y-6">
            {/* Name */}
            <div>
              <label className="block text-gray-700 font-semibold mb-1">Full Name</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:outline-none"
              />
              {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name}</p>}
            </div>

            {/* Email */}
            <div>
              <label className="block text-gray-700 font-semibold mb-1">Email Address</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:outline-none"
              />
              {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email}</p>}
            </div>

            {/* Password */}
            <div>
              <label className="block text-gray-700 font-semibold mb-1">Password</label>
              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:outline-none"
              />
              {errors.password && <p className="text-red-500 text-sm mt-1">{errors.password}</p>}
            </div>

            {/* Confirm Password */}
            <div>
              <label className="block text-gray-700 font-semibold mb-1">Confirm Password</label>
              <input
                type="password"
                name="ConfirmPassword"
                value={formData.ConfirmPassword}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:outline-none"
              />
              {errors.ConfirmPassword && (
                <p className="text-red-500 text-sm mt-1">{errors.ConfirmPassword}</p>
              )}
            </div>

            {/* Address */}
            <div>
              <label className="block text-gray-700 font-semibold mb-1">Address</label>
              <input
                type="text"
                name="address"
                value={formData.address}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:outline-none"
              />
              {errors.address && <p className="text-red-500 text-sm mt-1">{errors.address}</p>}
            </div>

            {/* Register Button */}
            <button
              onClick={register}
              className="w-full bg-blue-600 text-white font-semibold py-2 rounded-md hover:bg-blue-700 transition duration-300"
            >
              Register
            </button>
          </div>

          <p className="text-center text-gray-600 mt-6 text-sm">
            Already have an account?{" "}
            <Link to="/login" className="text-blue-600 font-semibold hover:underline">
              Login
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Register;
