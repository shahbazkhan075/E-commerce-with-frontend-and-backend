import axios from 'axios';
import React, { useEffect, useState } from 'react';
import { CgPassword, CgProfile } from "react-icons/cg";
import { RiLockPasswordLine } from "react-icons/ri";
import { FiMail, FiMapPin, FiLock, FiUser } from "react-icons/fi";
import { toast } from 'react-toastify'
import { AiOutlineLoading3Quarters } from "react-icons/ai";
import Cookies from 'js-cookie'
const Profile = () => {

    const [errors, setErrors] = useState({});
    const [loginUser, setLoginUser] = useState({});
    const [profile, setProfile] = useState({
        name: "",
        email: "",
        address: "",
    });

    // reset password state
    const [resetPass, setResetPass] = useState({
        lastPassword: "",
        newPassword: "",
        confirmNewPassword: "",
    })

    const handleResetPass = (e) => {
        const { name, value } = e.target;
        setResetPass({ ...resetPass, [name]: value })
        setErrors((prev) => ({ ...prev, [name]: '' }))
    }
    const handleChange = (e) => {
        const { name, value } = e.target
        setProfile({ ...profile, [name]: value });

        setErrors((prev) => ({ ...prev, [name]: "" }));
    };

    const userId = localStorage.getItem('userId');
    const token = Cookies.get('userInfo')

    const getLoginUserDetails = async () => {
        try {
            const response = await axios.get(`http://localhost:4000/api/auth/profile/${userId}`, {
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            });
            setLoginUser(response.data.user);
        } catch (error) {
            console.error("Failed to fetch user details:", error);
        }
    };

    const updateLoginUserInfo = async () => {
        try {
            const { name, email, address } = profile;
            let newErrors = {}
            if (!email.trim()) newErrors.email = "Email is required!";
            else {
                const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                if (!emailRegex.test(email)) newErrors.email = "Invalid email address!";
            }
            if (!name) {
                newErrors.name = 'Name is required'
            }
            // if (newpassword.length < 6) newErrors.newpassword = "Password must be at least 6 characters!";
            // if (/\s/.test(newpassword)) newErrors.newpassword = "Password should not contain spaces!";

            if (Object.keys(newErrors).length > 0) {
                setErrors(newErrors);
                return; // Stop form submission
            }
            const response = await axios.put(
                `http://localhost:4000/api/auth/update/${userId}`,
                { name, email, address }, {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            }
            );
            setLoginUser(response.data.user);
            alert(response.data.message);
            // setProfile(prev => ({ ...prev, newpassword: "" }));
        } catch (error) {
            console.error("Update failed:", error?.data?.message);
            alert("Update failed. Please try again.");
        }
    };

    const resetPassword = async () => {
        try {
            const { lastPassword, newPassword, confirmNewPassword } = resetPass;
            let passwordError = {}

            if (newPassword.length < 6) passwordError.newPassword = "Password must be at least 6 characters!";
            if (/\s/.test(newPassword)) passwordError.newPassword = "Password should not contain spaces!";

            if (newPassword !== confirmNewPassword) {
                passwordError.confirmNewPassword = "newPassword and confirmPassword must be same"
            }
            if (Object.keys(passwordError).length > 0) {
                setErrors(passwordError);
                return;
            }
            console.log(resetPass)
            const response = await axios.put(`http://localhost:4000/api/auth/changePassword/${userId}`, { lastPassword, newPassword, confirmNewPassword }, {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            })
            setLoginUser(response.data.user)
            setResetPass({
                lastPassword: "",
                newPassword: "",
                confirmNewPassword: "",
            })
            toast.success(response.data.message)
        } catch (error) {
            console.error("Update failed:", error?.response?.data?.message || error.message);
            alert("Update failed. Please try again.");
        }
    }
    useEffect(() => {
        getLoginUserDetails();
    }, []);

    console.log(loginUser);

    useEffect(() => {
        if (loginUser) {
            setProfile({
                name: loginUser.name || '',
                email: loginUser.email || '',
                address: loginUser.address || ''
            });
        }
    }, [loginUser]);

    const [edit, setEdit] = useState(false);
    const changePassword = () => {
        setEdit((edit) => !edit)
    }

    return (
        <div className="min-h-screen container bg-white py-8 px-4">
            <div className="max-w-6xl mx-auto">
                {/* Header */}
                <div className="text-center mb-10">
                    <div className="flex justify-center mb-4">
                        <div className="flex items-center justify-center w-24 h-24 bg-gradient-to-r from-purple-700 to-blue-500 rounded-full shadow-lg">
                            <span className="text-5xl font-bold text-white select-none">
                                {loginUser?.name?.charAt(0)?.toUpperCase() || ""}
                            </span>

                        </div>

                    </div>
                    <h1 className="text-3xl md:text-4xl font-bold text-gray-800 mb-2">{loginUser.name}</h1>
                    <p className="text-gray-600">View and update your personal information</p>
                </div>

                <div className="flex flex-col lg:flex-row gap-8">
                    {/* Profile Details Card */}
                    <div className="lg:w-2/5">
                        <div className=" rounded-2xl shadow-xl p-6 md:p-8 h-full">
                            <h3 className="text-2xl font-bold text-gray-800 mb-6 pb-4 border-b border-gray-200">
                                Profile Details
                            </h3>

                            <div className="space-y-6">
                                <div className="flex items-start space-x-4">
                                    <div className="p-3 bg-blue-50 rounded-lg">
                                        <FiUser className="text-xl text-blue-600" />
                                    </div>
                                    <div>
                                        <p className="text-sm text-gray-500 font-medium">Name</p>
                                        <p className="text-lg font-semibold text-gray-800 mt-1">
                                            {loginUser.name || "Not provided"}
                                        </p>
                                    </div>
                                </div>

                                <div className="flex items-start space-x-4">
                                    <div className="p-3 bg-green-50 rounded-lg">
                                        <FiMail className="text-xl text-green-600" />
                                    </div>
                                    <div>
                                        <p className="text-sm text-gray-500 font-medium">Email</p>
                                        <p className="text-lg font-semibold text-gray-800 mt-1">
                                            {loginUser.email || "Not provided"}
                                        </p>
                                    </div>
                                </div>

                                <div className="flex items-start space-x-4">
                                    <div className="p-3 bg-purple-50 rounded-lg">
                                        <FiMapPin className="text-xl text-purple-600" />
                                    </div>
                                    <div>
                                        <p className="text-sm text-gray-500 font-medium">Address</p>
                                        <p className="text-lg font-semibold text-gray-800 mt-1">
                                            {loginUser.address || "Not provided"}
                                        </p>
                                    </div>
                                </div>
                                <div>
                                    <div className="p-3 bg-green-100 rounded-lg flex gap-8">
                                        <RiLockPasswordLine className="text-xl text-red-600" />
                                        <button className='font-semibold text-2xl ' onClick={changePassword}>{!edit ? 'Change Password' : 'Change Profile'}</button>
                                    </div>
                                </div>

                                <div className="mt-8 pt-6 border-t border-gray-200">
                                    <div className="bg-blue-50 rounded-xl p-4">
                                        <p className="text-sm text-blue-800">
                                            <span className="font-semibold">Note:</span> Your information is secure and will only be used for account management purposes.
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    {/* form section for update profile and password */}
                    {!edit ? (
                        <div className="lg:w-3/5">
                            <div className=" rounded-2xl shadow-xl p-6 md:p-8">
                                <h3 className="text-2xl font-bold text-gray-800 mb-6 pb-4 border-b border-gray-200">
                                    Update Profile
                                </h3>

                                <div className="space-y-6">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">
                                            <div className="flex items-center space-x-2">
                                                <FiUser className="text-gray-500" />
                                                <span>Full Name</span>
                                            </div>
                                        </label>
                                        <input
                                            type="text"
                                            placeholder="Enter your full name"
                                            name="name"
                                            value={profile.name}
                                            onChange={handleChange}
                                            className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
                                        />
                                        {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name}</p>}
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">
                                            <div className="flex items-center space-x-2">
                                                <FiMail className="text-gray-500" />
                                                <span>Email Address</span>
                                            </div>
                                        </label>
                                        <input
                                            type="email"
                                            placeholder="Enter your email"
                                            name="email"
                                            value={profile.email}
                                            onChange={handleChange}
                                            className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
                                        />
                                        {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email}</p>}
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">
                                            <div className="flex items-center space-x-2">
                                                <FiMapPin className="text-gray-500" />
                                                <span>Address</span>
                                            </div>
                                        </label>
                                        <textarea
                                            placeholder="Enter your complete address"
                                            name="address"
                                            value={profile.address}
                                            onChange={handleChange}
                                            rows="3"
                                            className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition resize-none"
                                        />
                                    </div>
                                    <button
                                        onClick={updateLoginUserInfo}
                                        className="w-full bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-semibold py-3 rounded-xl transition-all duration-300 transform hover:-translate-y-0.5 shadow-md hover:shadow-lg flex items-center justify-center disabled:opacity-70 disabled:cursor-not-allowed"
                                    > Update Profile
                                    </button>
                                </div>
                            </div>
                        </div>
                    ) : (
                        <div className="lg:w-3/5">
                         <div className=" rounded-2xl shadow-xl p-6 md:p-8">
                            <h3 className="text-2xl font-bold text-gray-800 mb-6 pb-4 border-b border-gray-200">
                                Update Password
                            </h3>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    <div className="flex items-center space-x-2">
                                        <FiLock className="text-gray-500" />
                                        <span>Old Password</span>
                                    </div>
                                </label>
                                <input
                                    type="password"
                                    placeholder="Enter Your Last Password"
                                    name="lastPassword"
                                    value={resetPass.lastPassword}
                                    onChange={handleResetPass}
                                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
                                />
                                {/* {errors.lastPassword && <p className="text-red-500 text-sm mt-1">{errors.lastPassword}</p>} */}
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    <div className="flex items-center space-x-2">
                                        <FiLock className="text-gray-500" />
                                        <span>New Password</span>
                                    </div>
                                </label>
                                <input
                                    type="password"
                                    placeholder="Enter new password"
                                    name="newPassword"
                                    value={resetPass.newPassword}
                                    onChange={handleResetPass}
                                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
                                />
                                {errors.newPassword && <p className="text-red-500 text-sm mt-1">{errors.newPassword}</p>}
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    <div className="flex items-center space-x-2">
                                        <FiLock className="text-gray-500" />
                                        <span>Confirm New Password</span>
                                    </div>
                                </label>
                                <input
                                    type="password"
                                    placeholder="Confirm new password"
                                    name="confirmNewPassword"
                                    value={resetPass.confirmNewPassword}
                                    onChange={handleResetPass}
                                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
                                />
                                {errors.confirmNewPassword && <p className="text-red-500 text-sm mt-1">{errors.confirmNewPassword}</p>}
                            </div>
                            <button
                                onClick={resetPassword}
                                className="w-full bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-semibold py-3 rounded-xl transition-all duration-300 transform hover:-translate-y-0.5 shadow-md hover:shadow-lg flex items-center justify-center disabled:opacity-70 disabled:cursor-not-allowed mt-4"
                            > Update password
                            </button>
                        </div>
                </div>
                        )}
                        </div>

                {/* Additional Info */}
                <div className="mt-8 text-center text-gray-500 text-sm">
                    <p>User ID: {userId} • Last updated: {new Date().toLocaleDateString()}</p>
                </div>
            </div>
        </div>
    );
};

export default Profile;