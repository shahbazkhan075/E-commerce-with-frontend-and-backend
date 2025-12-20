import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { IoFootsteps } from "react-icons/io5";
import axios from "axios";
import Swal from "sweetalert2";
import Cookies from 'js-cookie'
import { toast } from "react-toastify";

const Login = () => {

  const navigate = useNavigate();

  const [error, setErrors] = useState({})
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
    setErrors((prev) => ({ ...prev, [name]: '' }))
  };

  const login = async () => {
     const { email, password } = formData;

      let newErrors = {};

      //  Password Space Validation
      if (/\s/.test(password)) newErrors.password = 'Password should not contain spaces!'
      //  Email Validation
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email)) newErrors.email='Please enter a valid email address!'

      if(Object.keys(newErrors).length>0){
        setErrors(newErrors)
        return;
      }
    try {
      const response = await axios.post('http://localhost:4000/api/auth/login', {
        email,
        password
      });

      if (response.data.data.status !== "active") {
        Swal.fire({
          icon: "warning",
          text: " Account Deactivated Please contact Admin!",
        });
        return;
      }
      const { token, data } = response.data;
      const { _id, role } = data;

      console.log("User ID:", _id);

      //  Token Save
      if (token) {
        Cookies.set("userInfo", token, { expires: 1 });
        localStorage.setItem("userId", _id);
      }



      //  Role-Based Routing
      if (role === "user") {
        toast.success('User Login Successfully')
        navigate("/");
      }

      else if (role === "admin") {
        toast.success('Admin Login Successfully')
        navigate("/adminPanel")
      }

      else {
        Swal.fire({
          icon: "warning",
          title: "Login Failed",
          text: "Invalid role!",
        });
      }

    } catch (error) {
      console.error("Login Error:", error.response?.data || error.message);

      Swal.fire({
        icon: 'error',
        title: 'Login Failed 😞',
        text: error.response?.data?.message || "Something went wrong while logging in!",
      });
    }
  };


  return (
    <div className="flex min-h-screen">
      {/* Left Side - Branding Section */}
      <div
        className="hidden md:flex w-1/2 justify-center items-center relative overflow-hidden"
        style={{
          background: "linear-gradient(to right, #373b44, #4286f4)",
        }}
      >
        <div className="text-center text-white z-10">
          <h1 className="text-5xl font-extrabold mb-4">Welcome Back</h1>
          <div className="flex items-center justify-center space-x-2 mb-2">
            <IoFootsteps className="text-yellow-300 text-4xl" />
            <h1 className="text-5xl font-extrabold text-white">Sneaker</h1>
            <span className="text-yellow-300 font-bold text-2xl">Adda ✨</span>
          </div>
          <p className="text-lg font-medium text-gray-200 px-10">
            Step in style — your sneaker journey continues here!
          </p>
        </div>
      </div>

      {/* Right Side - Login Form */}
      <div className="w-full md:w-1/2 flex flex-col justify-center items-center px-8 py-12 bg-white">
        <div className="w-full max-w-md">
          <h2 className="text-4xl font-bold text-gray-800 mb-6 text-center">
            Welcome Back 👋
          </h2>

          <div className="space-y-6">
            <div>
              <label className="block text-gray-700 font-semibold mb-1">
                Email Address
              </label>
              <input
                type="email"
                placeholder="Email"
                name="email"
                onChange={handleChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:outline-none"
              />
              {error.email && <p className="text-red-500 text-sm mt-1">{error.email}</p>}
            </div>

            <div>
              <label className="block text-gray-700 font-semibold mb-1">
                Password
              </label>
              <input
                type="password"
                placeholder="Password"
                name="password"
                onChange={handleChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:outline-none"
                required
              />
              {error.password && <p className="text-red-500 text-sm mt-1">{error.password}</p>}
            </div>

            <button
              type="submit"
              className="w-full bg-blue-600 text-white font-semibold py-2 rounded-md hover:bg-blue-700 transition duration-300"
              onClick={login}
            >
              Login
            </button>
          </div>

          <p className="text-center text-gray-600 mt-6 text-sm">
            Don’t have an account?{" "}
            <Link
              to="/register"
              className="text-blue-600 font-semibold hover:underline"
            >
              Sign Up
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
