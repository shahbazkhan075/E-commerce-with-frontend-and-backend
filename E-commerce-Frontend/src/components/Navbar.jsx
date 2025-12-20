import React, { useRef, useState, useEffect } from "react";
import { IoSearch } from "react-icons/io5";
import { RiAccountCircleFill } from "react-icons/ri";
import { IoCart } from "react-icons/io5";
import { Link, useNavigate } from "react-router-dom";
import Cookies from 'js-cookie'
import Swal from "sweetalert2";
// ⭐ Import Global Cart Context
import { useCart } from "../context/CartContext";

const Navbar = ({setSearchText}) => {

  const { cartItems, clearCart } = useCart();

  const [showSearch, setShowSearch] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const menuRef = useRef(null);

  const navigate = useNavigate();

  const token = Cookies.get("userInfo");
  const isLoggedIn = !!token;


  const searchDisable=()=>{
    setShowSearch(false)
    setSearchText('')
  }

  const logout = () => {
    Swal.fire({
      title: "Logout?",
      icon: "warning",
      showCancelButton: true,
    }).then((r) => {
      if (r.isConfirmed) {
        Cookies.remove("userInfo");
        localStorage.removeItem('userId')
        clearCart();
        navigate("/");
      }
    });
  };



  return (
    <>
      <nav className="bg-white shadow-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto flex justify-evenly items-center px-8 py-3 relative">

          {/* Logo */}
          <Link to="/" className="flex items-center space-x-1 no-underline hover:no-underline">
            <h1 className="text-2xl font-extrabold text-blue-600">Sneaker</h1>
            <span className="text-yellow-400 text-sm font-semibold">Adda ✨</span>
          </Link>

          {/* Center Menu */}
          <ul className="hidden md:flex space-x-10 font-semibold text-gray-800">
            <li className="cursor-pointer hover:text-blue-600 transition">
              <Link to="/">HOME</Link>
            </li>
            <li className="cursor-pointer hover:text-blue-600 transition">
              <Link to="/category">ABOUT</Link>
            </li>
            <li className="cursor-pointer hover:text-blue-600 transition">
              <Link to="/category">CONTACT US</Link>
            </li>

          </ul>

          {/* Right Side Icons */}
          <div className="flex items-center space-x-6 text-gray-800 relative">

            {/* Profile Dropdown */}
            <div
              className="relative"
              ref={menuRef}
              onClick={() => setShowProfileMenu(!showProfileMenu)}
            >
              <RiAccountCircleFill className="text-3xl cursor-pointer hover:text-blue-600 transition" />

              {showProfileMenu && (
                <div className="absolute right-0 mt-2 w-40 bg-white shadow-lg rounded-md border border-gray-200">
                  <ul className="text-gray-700 text-sm font-medium">

                    {/* IF USER IS LOGGED IN */}
                    {isLoggedIn ? (
                      <>
                        <li className="px-4 py-2 hover:bg-gray-100 cursor-pointer">
                          <Link to="/myAccount">My Profile</Link>
                        </li>

                        <li className="px-4 py-2 hover:bg-gray-100 cursor-pointer">
                          <Link to="/order">My Orders</Link>
                        </li>

                        <li
                          className="px-4 py-2 hover:bg-gray-100 cursor-pointer text-red-500"
                          onClick={logout}
                        >
                          Logout
                        </li>
                      </>
                    ) : (
                      <>
                        {/* IF USER IS NOT LOGGED IN */}
                        <li className="px-4 py-2 hover:bg-gray-100 cursor-pointer">
                          <Link to="/login">Login</Link>
                        </li>

                        <li className="px-4 py-2 hover:bg-gray-100 cursor-pointer">
                          <Link to="/register">Register</Link>
                        </li>
                      </>
                    )}
                  </ul>
                </div>
              )}
            </div>


            <div
              className="cursor-pointer hover:text-blue-600 transition relative"
              onClick={() => navigate("/cart")}
            >
              <IoCart className="text-3xl" />

              {/*  Red Badge */}
              {cartItems.length > 0 && (
                <span className="absolute -top-2 -right-3 bg-red-500 text-white text-xs font-semibold rounded-full px-2 py-0.5 shadow-md">
                  {cartItems.length}
                </span>
              )}
            </div>

            {/* Search Icon */}
            <div
              className="cursor-pointer hover:text-blue-600 transition"
              onClick={() => setShowSearch(!showSearch)}
            >
              <IoSearch className="text-3xl" />
            </div>
          </div>

          {/* Overlay Search Bar */}
          {showSearch && (
            <div className="absolute inset-0 bg-white flex items-center justify-center px-6">
              <Link
                to="/"
                className="flex items-center space-x-1 mr-5 no-underline hover:no-underline"
              >
                <h1 className="text-2xl font-extrabold text-blue-600">Sneaker</h1>
                <span className="text-yellow-400 text-sm font-semibold">Adda ✨</span>
              </Link>

              <div className="flex items-center bg-slate-100 rounded-md px-3 py-2 w-[70%] shadow-md">
                <IoSearch className="text-gray-600 text-xl" />
                <input
                  type="text"
                  placeholder="Search for Products, Brands and More"
                  className="ml-2 bg-transparent outline-none text-sm w-full"
                  autoFocus
                  onChange={(e) => setSearchText(e.target.value)}
                />
                <button
                  onClick={searchDisable}
                  className="ml-3 text-gray-500 hover:text-red-500 font-semibold"
                >
                  ✕
                </button>
              </div>
            </div>
          )}
        </div>
      </nav>
    </>
  );
};

export default Navbar;
