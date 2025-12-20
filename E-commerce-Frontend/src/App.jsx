import React, { useState } from "react";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
  useLocation,
} from "react-router-dom";
import Cookies from "js-cookie";
import Navbar from "./components/Navbar.jsx";
import Register from "./pages/Register.jsx";
import Login from "./pages/Login.jsx";
import Home from "./pages/Home.jsx";
import AdminPanel from "./pages/AdminPanel.jsx";
import Cart from "./pages/Cart.jsx";
import Orders from "./pages/Orders.jsx";
import Profile from "./pages/Profile.jsx";

//  Protected Route Component
const ProtectedRoute = ({ element }) => {
  const userInfo = Cookies.get("userInfo"); 
  return userInfo ? element : <Navigate to="/" replace />;
};

const AppContent = () => {
  const location = useLocation();
  const hideNavbar = location.pathname === "/adminPanel"; 

  const [search, setSearchText]=useState('')
  return (
    <>
      {!hideNavbar && <Navbar setSearchText={setSearchText} />}

      <Routes>
        <Route path="/" element={<Home search={search} />} />
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
        <Route path="/myAccount" element={<Profile />} />
        <Route path="/cart" element={<ProtectedRoute element={<Cart />} />}/>
        <Route path="/order" element={<ProtectedRoute element={<Orders />} />}/>

        <Route path="/adminPanel"
        element={<ProtectedRoute element={<AdminPanel />} />}/>

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
       <ToastContainer />
    </>
  );
};

const App = () => {
  return (
    <Router>
      <AppContent />
    </Router>
  );
};

export default App;
