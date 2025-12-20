import {
    LineChart,
    Line,
    XAxis,
    YAxis,
    Tooltip,
    CartesianGrid,
    ResponsiveContainer,
} from "recharts";
import React, { useEffect, useState } from "react";
import {
    FaUsers,
    FaChartLine,
    FaListAlt,
    FaMoneyBillWave,
    FaSignOutAlt,
    FaPlusCircle,
    FaDownload,
} from "react-icons/fa";
import Cookies from "js-cookie";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import { BsBagDashFill } from "react-icons/bs";
import { useCart } from "../context/CartContext";
import { ArrowTrendingUpIcon } from '@heroicons/react/24/outline';


const AdminPanel = () => {
    const [activeMenu, setActiveMenu] = useState("users");
    const { clearCart } = useCart()
    const navigate = useNavigate();

    // Sidebar menu
    const menuItems = [
        { id: "users", label: "User Management", icon: <FaUsers /> },
        { id: "products", label: "Products", icon: <FaMoneyBillWave /> },
        { id: "reports", label: "Reports & Analytics", icon: <FaChartLine /> },
        { id: "categories", label: "Categories", icon: <FaListAlt /> },
        { id: "order", label: "Orders Management", icon: <BsBagDashFill /> },
    ];

    // ========================= CATEGORY ===========================
    const [formData, setFormData] = useState({ name: "" });
    const [allCategory, setAllCategory] = useState([]);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const addCategory = async () => {
        if (!formData.name.trim()) return Swal.fire("Error", "Category name required!", "warning");

        try {
            const response = await axios.post("http://localhost:4000/api/category", formData);
            setAllCategory((prev) => [...prev, response.data.category]);
            setFormData({ name: "" });
            Swal.fire("Success", "Category added!", "success");
        } catch (error) {
            Swal.fire("Error", error.response?.data?.message || "Something went wrong", "error");
        }
    };

    const getAllCategory = async () => {
        try {
            const res = await axios.get("http://localhost:4000/api/category");
            setAllCategory(res.data.category || []);
        } catch (error) {
            Swal.fire("Error", "Failed to load categories", "error");
        }
    };

    const deleteCategory = async (id) => {
        const confirm = await Swal.fire({
            title: "Are you sure?",
            icon: "warning",
            showCancelButton: true,
        });
        if (!confirm.isConfirmed) return;

        try {
            await axios.delete(`http://localhost:4000/api/category/${id}`);
            setAllCategory((prev) => prev.filter((c) => c._id !== id));
            Swal.fire("Deleted", "Category removed", "success");
        } catch (error) {
            Swal.fire("Error", "Failed to delete category", "error");
        }
    };

    // ========================= PRODUCT ===========================
    const [productData, setProductData] = useState({
        name: "",
        description: "",
        price: "",
        stock: "",
        categoryId: "",
        image: null,
    });

    const [allProduct, setAllProduct] = useState([]);
    const [editMode, setEditMode] = useState(false);
    const [editId, setEditId] = useState(null);

    const handleProductChange = (e) => {
        setProductData({ ...productData, [e.target.name]: e.target.value });
    };

    const handleImageChange = (e) => {
        setProductData({ ...productData, image: e.target.files[0] });
    };

    const addProduct = async () => {
    try {
        const fd = new FormData();
        fd.append("name", productData.name);
        fd.append("description", productData.description);
        fd.append("price", productData.price);
        fd.append("stock", productData.stock);
        fd.append("categoryId", productData.categoryId);

        if (productData.image) {
            fd.append("images", productData.image);  // file object
        }

        const res = await axios.post("http://localhost:4000/api/products", fd);

        // Assuming backend returns "product"
        setAllProduct((prev) => [...prev, res.data.product]);

        resetProductForm();
        Swal.fire("Success", "Product added!", "success");

    } catch (error) {
        Swal.fire("Error", "Failed to add product", "error");
    }
};


    const resetProductForm = () => {
        setProductData({
            name: "",
            description: "",
            price: "",
            stock: "",
            categoryId: "",
            image: null,
        });
        setEditMode(false);
        setEditId(null);
    };

    const getAllProducts = async () => {
        try {
            const res = await axios.get("http://localhost:4000/api/products");
            setAllProduct(res.data.products || []);
        } catch (err) {
            Swal.fire("Error", "Failed to load products", "error");
        }
    };

    const handleEdit = (product) => {
        setEditMode(true);
        setEditId(product._id);
        setProductData({
            name: product.name,
            description: product.description,
            price: product.price,
            stock: product.stock,
            categoryId: product.categoryId,
            image: null, // allow uploading new image
        });
    };

    const updateProduct = async () => {
        try {
            await axios.put(`http://localhost:4000/api/products/${editId}`, {
                description: productData.description,
                price: productData.price,
                stock: productData.stock,
            });

            resetProductForm();
            getAllProducts();

            Swal.fire("Updated", "Product updated successfully!", "success");
        } catch (error) {
            Swal.fire("Error", "Failed to update product", "error");
        }
    };

    const deleteProduct = async (id) => {
        const confirm = await Swal.fire({
            title: "Are you sure?",
            icon: "warning",
            showCancelButton: true,
        });

        if (!confirm.isConfirmed) return;

        try {
            await axios.delete(`http://localhost:4000/api/products/${id}`);
            setAllProduct((prev) => prev.filter((p) => p._id !== id));
            Swal.fire("Deleted", "Product removed", "success");
        } catch (error) {
            Swal.fire("Error", "Failed to delete", "error");
        }
    };

    // ========================= USERS ===========================
    const [users, setUsers] = useState([]);

    const getAllUsers = async () => {
        try {
            const res = await axios.get("http://localhost:4000/api/admin/users");
            setUsers(res.data.users?.filter((u) => u.role !== "admin") || []);
        } catch (error) {
            Swal.fire("Error", "Failed to load users", "error");
        }
    };

    const changeUserStatus = async (id, status) => {
        const newStatus = status === "active" ? "inactive" : "active";
        try {
            await axios.patch(`http://localhost:4000/api/admin/user/${id}/status`, {
                status: newStatus,
            });

            setUsers((prev) =>
                prev.map((u) => (u._id === id ? { ...u, status: newStatus } : u))
            );

            Swal.fire("Success", "Status updated", "success");
        } catch {
            Swal.fire("Error", "Failed to update status", "error");
        }
    };

    // ========================= ORDERS ===========================
    const [orders, setOrders] = useState([]);
    const [filterOrder, setFilterOrder] = useState([]);
    const [orderUser, setOrderUser] = useState({
        name: "",
        userId: "",
    });

    const handleOrders = (e) => {
        const value = e.target.value;
        const matched = users.find((u) => u.name === value);

        setOrderUser({
            name: value,
            userId: matched?._id || "",
        });
    };

    const filterOrdersByUserName = () => {
        if (!orderUser.userId) return setFilterOrder([...orders]);
        const filtered = orders.filter((o) => o.userId === orderUser.userId);
        setFilterOrder(filtered);
    };

   const clearFilter = () => {
      setOrderUser({name: "", userId: ""});
      setFilterOrder([...orders]);
   };

    const [page,setPage]=useState(1);
    const[nextPage,setNextPage]=useState(null);
    const[totalPages,setTotalPages]=useState(1);

    const fetchOrders = async () => {
        try {
            const res = await axios.get(`http://localhost:4000/api/orders?page=${page}`);
            setOrders(res.data.orders || []);
            setFilterOrder(res.data.orders || []);
            setPage(res.data.page);
            setNextPage(res.data.nextPage);
            setTotalPages(res.data.totalPages);

        } catch {
            Swal.fire("Error", "Failed to load orders", "error");
        }
    };


    const updateOrderStatus = async (orderId, status) => {
        const newStatus =
            status === 'Pending' ? 'Shipped' :
            status === 'Shipped' ? 'Delivered' :
            status === 'Delivered' ? 'Delivered' :
            status;
        try {
            const response = await axios.put(`http://localhost:4000/api/orders/${orderId}`, { status: newStatus })
            setOrders((prev) =>
                prev.map((o) => (o._id === orderId ? { ...o, status: newStatus } : o)))
            Swal.fire("Success", "Status updated", "success");
        } catch (error) {
            Swal.fire("Error", "Failed to update status", "error");
        }
    }


    // ================================ reports ======================

    const [summary, setSummary] = useState({});
    const [totalSalesByDate, setTotalSalesByDate] = useState([]);
    const [totalSalesByMonth, setTotalSalesByMonth] = useState([]);


    const [selectReport, setSelectReport] = useState('')

    const handleSelect = (e) => {
        setSelectReport(e.target.value)
    }

    const getSalesReport = async () => {
        try {
            const response = await axios.get('http://localhost:4000/api/admin/reports');
            console.log(response.data);

            setSummary(response.data.summary || {});
            const formattedDaily = response.data.dailySales.map(item => ({
                date: item._id,
                sales: item.totalOrders,
                revenue: item.totalRevenue,
            }));
            setTotalSalesByDate(formattedDaily)

            const formatSalesByMonth = response.data.monthlySales.map(item => ({
                date: item._id,
                sales: item.totalOrders,
                revenue: item.totalRevenue
            }))
            setTotalSalesByMonth(formatSalesByMonth);

        } catch (error) {
            Swal.fire("Error", "Failed to get sales reports", "error");
        }
    };


    const downloadReport = async () => {
        try {
            const currentDate = new Date().toISOString().split('T')[0];

            // Prepare CSV content with simple text
            let csvContent = "Sneaker Adda - Sales Report\n";
            csvContent += `Generated on: ${new Date().toLocaleDateString()}\n\n`;

            // Summary Section
            csvContent += "SUMMARY\n";
            csvContent += `Total Revenue,${summary.totalRevenue || 0}\n`;
            csvContent += `Total Orders,${summary.totalOrders || 0}\n`;
            csvContent += `Total Sales Quantity,${summary.totalSalesQuantity || 0}\n\n`;

            if (selectReport === "date") {
                // Daily Sales Section
                if (totalSalesByDate.length > 0) {
                    csvContent += "DAILY SALES\n";
                    csvContent += "Date,Orders,Revenue\n";
                    totalSalesByDate.forEach(item => {
                        csvContent += `${item.date},${item.sales},${item.revenue}\n`;
                    });
                    csvContent += "\n";
                }
            }else if(selectReport==="month"){
                    // Monthly Sales Section
            if (totalSalesByMonth.length > 0) {
                csvContent += "MONTHLY SALES\n";
                csvContent += "Month,Orders,Revenue\n";
                totalSalesByMonth.forEach(item => {
                    csvContent += `${item.date},${item.sales},${item.revenue}\n`;
                });
            }

            }else{
                return alert('select any one')
            }

            // Create CSV with proper encoding
            const blob = new Blob(['\uFEFF' + csvContent], { type: 'text/csv;charset=utf-8;' });
            const link = document.createElement('a');
            const url = URL.createObjectURL(blob);

            link.setAttribute('href', url);
            link.setAttribute('download', `sneaker-adda-sales-report-${currentDate}.csv`);

            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);

        } catch (error) {
            console.error('Download error:', error);
            Swal.fire({
                icon: 'error',
                title: 'Download Failed',
                text: 'Failed to download the report. Please try again.'
            });
        }
    };

    // ========================= FIRST LOAD ===========================
    useEffect(() => {
        getAllCategory();
        getAllProducts();
        getAllUsers();
        fetchOrders(page);
        getSalesReport()
    }, [page]);

    // ========================= LOGOUT ===========================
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

    // =========================== UI START ===========================
    return (
        <div className="flex h-screen bg-gray-100 overflow-hidden">
            {/* Sidebar */}
            <aside className="w-64 bg-gray-900 text-white fixed h-full">
                <div className="text-center py-6 border-b border-gray-700">
                    <h1 className="text-3xl font-bold">Sneaker</h1>
                    <span className="text-yellow-300 text-xl">Adda ✨</span>
                </div>

                <nav className="p-4 space-y-2 overflow-y-auto">
                    {menuItems.map((item) => (
                        <div
                            key={item.id}
                            onClick={() => setActiveMenu(item.id)}
                            className={`flex items-center gap-3 px-4 py-2 rounded-lg cursor-pointer 
                            ${activeMenu === item.id ? "bg-blue-600" : "hover:bg-gray-700"}
                        `}
                        >
                            {item.icon}
                            <span>{item.label}</span>
                        </div>
                    ))}
                </nav>

                <button
                    onClick={logout}
                    className="flex items-center gap-3 px-4 py-3 text-red-400 hover:bg-red-600 m-4 rounded-lg"
                >
                    <FaSignOutAlt /> Logout
                </button>
            </aside>

            {/* Main */}
            <main className="flex-1 ml-64 p-10 overflow-y-auto">
                <div className="bg-white shadow-lg rounded-xl p-8">
                    {/* ================= USERS ================= */}
                    {activeMenu === "users" && (
                        <div>
                            <h2 className="text-2xl font-semibold mb-4">User Management</h2>

                            <table className="min-w-full bg-white shadow rounded">
                                <thead className="bg-gray-100 uppercase text-sm">
                                    <tr>
                                        <th className="p-3 text-left">Name</th>
                                        <th className="p-3 text-left">Email</th>
                                        <th className="p-3 text-left">Role</th>
                                        <th className="p-3 text-left">Status</th>
                                    </tr>
                                </thead>

                                <tbody>
                                    {users.length > 0 ? (
                                        users.map((u) => (
                                            <tr key={u._id} className="border-t hover:bg-gray-50">
                                                <td className="p-3">{u.name}</td>
                                                <td className="p-3">{u.email}</td>
                                                <td className="p-3">{u.role}</td>
                                                <td className="p-3">
                                                    <span
                                                        onClick={() => changeUserStatus(u._id, u.status)}
                                                        className={`px-3 py-1 rounded-full cursor-pointer 
                                                        ${u.status === "active"
                                                                ? "bg-green-200 text-green-700"
                                                                : "bg-red-200 text-red-700"
                                                            }
                                                    `}
                                                    >
                                                        {u.status}
                                                    </span>
                                                </td>
                                            </tr>
                                        ))
                                    ) : (
                                        <tr>
                                            <td colSpan={4} className="p-4 text-center text-gray-500">
                                                No users found
                                            </td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>
                    )}

                    {/* ================= PRODUCTS ================= */}
                    {activeMenu === "products" && (
                        <>
                            <h2 className="text-2xl font-semibold text-center mb-6">
                                {editMode ? "Update Product" : "Add Product"}
                            </h2>

                            {/* PRODUCT FORM */}
                            <div className="bg-white shadow p-6 rounded-xl max-w-4xl mx-auto">
                                <div className="grid grid-cols-3 gap-6">
                                    <div>
                                        <label>Name</label>
                                        <input
                                            type="text"
                                            name="name"
                                            value={productData.name}
                                            onChange={handleProductChange}
                                            disabled={editMode}
                                            className="w-full border p-2 rounded"
                                        />
                                    </div>

                                    <div>
                                        <label>Price</label>
                                        <input
                                            type="number"
                                            name="price"
                                            value={productData.price}
                                            onChange={handleProductChange}
                                            className="w-full border p-2 rounded"
                                        />
                                    </div>

                                    <div>
                                        <label>Stock</label>
                                        <input
                                            type="number"
                                            name="stock"
                                            value={productData.stock}
                                            onChange={handleProductChange}
                                            className="w-full border p-2 rounded"
                                        />
                                    </div>

                                    <div>
                                        <label>Category</label>
                                        <select
                                            name="categoryId"
                                            value={productData.categoryId}
                                            onChange={handleProductChange}
                                            disabled={editMode}
                                            className="w-full border p-2 rounded"
                                        >
                                            <option value="">Select</option>
                                            {allCategory.map((c) => (
                                                <option key={c._id} value={c._id}>
                                                    {c.name}
                                                </option>
                                            ))}
                                        </select>
                                    </div>

                                    <div>
                                        <label>Image</label>
                                        <input
                                            type="file"
                                            accept="image/*"
                                            onChange={handleImageChange}
                                            disabled={editMode}
                                            className="w-full border p-2 rounded"
                                        />
                                    </div>

                                    <div>
                                        <label>Description</label>
                                        <textarea
                                            name="description"
                                            value={productData.description}
                                            onChange={handleProductChange}
                                            className="w-full border p-2 rounded"
                                        ></textarea>
                                    </div>
                                </div>

                                <div className="text-center mt-6">
                                    <button
                                        onClick={editMode ? updateProduct : addProduct}
                                        className="bg-blue-600 text-white px-6 py-2 rounded"
                                    >
                                        {editMode ? "Update" : "Add Product"}
                                    </button>

                                    {editMode && (
                                        <button
                                            onClick={resetProductForm}
                                            className="ml-3 bg-gray-400 text-white px-6 py-2 rounded"
                                        >
                                            Cancel
                                        </button>
                                    )}
                                </div>
                            </div>

                            {/* PRODUCT TABLE */}
                            <h2 className="text-xl font-semibold mt-10">Product List</h2>

                            <div className="overflow-x-auto mt-4">
                                <table className="min-w-full border">
                                    <thead className="bg-blue-600 text-white">
                                        <tr>
                                            <th className="p-2">Name</th>
                                            <th className="p-2">Price</th>
                                            <th className="p-2">Stock</th>
                                            <th className="p-2">Description</th>
                                            <th className="p-2">Image</th>
                                            <th className="p-2">Actions</th>
                                        </tr>
                                    </thead>

                                    <tbody>
                                        {allProduct.length > 0 ? (
                                            allProduct.map((p) => (
                                                <tr key={p._id} className="border-b">
                                                    <td className="p-2">{p.name}</td>
                                                    <td className="p-2">₹{p.price}</td>
                                                    <td className="p-2">{p.stock}</td>
                                                    <td className="p-2">{p.description}</td>
                                                    <td className="p-2">
                                                        <img
                                                            src={`http://localhost:4000/images/${p.image}`}
                                                            alt=""
                                                            className="w-12 h-12 rounded border"
                                                        />
                                                    </td>
                                                    <td className="p-2">
                                                        <button
                                                            onClick={() => handleEdit(p)}
                                                            className="bg-blue-500 text-white px-3 py-1 rounded"
                                                        >
                                                            Edit
                                                        </button>
                                                        <button
                                                            onClick={() => deleteProduct(p._id)}
                                                            className="bg-red-500 text-white px-3 py-1 rounded ml-2"
                                                        >
                                                            Delete
                                                        </button>
                                                    </td>
                                                </tr>
                                            ))
                                        ) : (
                                            <tr>
                                                <td colSpan={6} className="p-4 text-center">
                                                    No products found
                                                </td>
                                            </tr>
                                        )}
                                    </tbody>
                                </table>
                            </div>
                        </>
                    )}

                    {/* ================= REPORTS ================= */}
                    {activeMenu === "reports" && (
                        <div className="p-6">
                            {/* Header */}
                            <div className="mb-8">
                                <h2 className="text-3xl font-bold text-gray-800 mb-2">Reports & Analytics</h2>
                                <p className="text-gray-600">Track your business performance and insights</p>
                            </div>

                            {/* Summary Cards */}
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                                <div className="bg-gradient-to-br from-blue-500 to-blue-600 p-6 rounded-2xl shadow-lg transform hover:scale-105 transition-all duration-300">
                                    <div className="text-white">
                                        <div className="flex items-center justify-between mb-3">
                                            <span className="text-blue-100 text-sm font-medium">Total Revenue</span>
                                            <div className="w-8 h-8 bg-blue-400 rounded-full flex items-center justify-center">
                                                <span className="text-white">₹</span>
                                            </div>
                                        </div>
                                        <p className="text-2xl font-bold">₹{(summary.totalRevenue).toFixed(2)}</p>
                                        <div className="w-full bg-blue-400 h-1 rounded-full mt-3">
                                            <div className="bg-white h-1 rounded-full w-3/4"></div>
                                        </div>
                                    </div>
                                </div>

                                <div className="bg-gradient-to-br from-red-500 to-red-600 p-6 rounded-2xl shadow-lg transform hover:scale-105 transition-all duration-300">
                                    <div className="text-white">
                                        <div className="flex items-center justify-between mb-3">
                                            <span className="text-red-100 text-sm font-medium">Total Orders</span>
                                            <div className="w-8 h-8 bg-red-400 rounded-full flex items-center justify-center">
                                                <BsBagDashFill />
                                            </div>
                                        </div>
                                        <p className="text-2xl font-bold">{summary.totalOrders}</p>
                                        <div className="w-full bg-red-400 h-1 rounded-full mt-3">
                                            <div className="bg-white h-1 rounded-full w-2/3"></div>
                                        </div>
                                    </div>
                                </div>

                                <div className="bg-gradient-to-br from-green-500 to-green-600 p-6 rounded-2xl shadow-lg transform hover:scale-105 transition-all duration-300">
                                    <div className="text-white">
                                        <div className="flex items-center justify-between mb-3">
                                            <span className="text-green-100 text-sm font-medium">Total Sales</span>
                                            <div className="w-8 h-8 bg-green-400 rounded-full flex items-center justify-center">
                                                <ArrowTrendingUpIcon className="w-6 h-6 text-white" />

                                            </div>
                                        </div>
                                        <p className="text-2xl font-bold">{summary.totalSalesQuantity}</p>
                                        <div className="w-full bg-green-400 h-1 rounded-full mt-3">
                                            <div className="bg-white h-1 rounded-full w-4/5"></div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Report Selector */}
                            <div className="flex justify-between items-center mb-8 p-6 bg-gray-50 rounded-2xl shadow-sm">
                                <div>
                                    <h3 className="text-xl font-semibold text-gray-800">Sales Analytics</h3>
                                    <p className="text-gray-600 text-sm">Visualize your sales performance over time</p>
                                </div>
                                <div className="relative">
                                    <select
                                        className="
          border border-gray-200 p-3 px-6 rounded-xl 
          shadow-sm bg-white text-gray-800 focus:outline-none 
          focus:ring-2 focus:ring-blue-500 focus:border-blue-500 
          transition-all cursor-pointer appearance-none
          font-medium pr-10
        "
                                        value={selectReport}
                                        onChange={handleSelect}
                                    >
                                        <option value="">Get Reports By</option>
                                        <option value="date">Get Sales By Date</option>
                                        <option value="month">Get Sales By Month</option>
                                    </select>

                                </div>
                            </div>

                            {/* Chart Section */}
                            <div className="bg-white p-6 rounded-2xl shadow-lg border border-gray-100 mb-6">
                                <div className="flex items-center justify-between mb-6">
                                    <h3 className="text-lg font-semibold text-gray-800">
                                        {selectReport === 'date' ? 'Daily Sales Trend' :
                                            selectReport === 'month' ? 'Monthly Sales Trend' : 'Sales Overview'}
                                    </h3>
                                    <div className="flex items-center gap-4 text-sm">
                                        <div className="flex items-center gap-2">
                                            <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                                            <span className="text-gray-600">Sales Quantity</span>
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                                            <span className="text-gray-600">Revenue</span>
                                        </div>
                                    </div>
                                </div>

                                <div className="h-80">
                                    <ResponsiveContainer width="100%" height="100%">
                                        <LineChart data={selectReport === 'date' ? totalSalesByDate : totalSalesByMonth}>
                                            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                                            <XAxis
                                                dataKey="date"
                                                stroke="#666"
                                                fontSize={12}
                                                tickLine={false}
                                            />
                                            <YAxis
                                                stroke="#666"
                                                fontSize={12}
                                                tickLine={false}
                                            />
                                            <Tooltip
                                                contentStyle={{
                                                    backgroundColor: 'white',
                                                    border: 'none',
                                                    borderRadius: '12px',
                                                    boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
                                                }}
                                            />
                                            <Line
                                                type="monotone"
                                                dataKey="sales"
                                                stroke="#2563eb"
                                                strokeWidth={3}
                                                dot={{ fill: '#2563eb', strokeWidth: 2, r: 4 }}
                                                activeDot={{ r: 6, stroke: '#2563eb', strokeWidth: 2 }}
                                            />
                                            <Line
                                                type="monotone"
                                                dataKey="revenue"
                                                stroke="#ef4444"
                                                strokeWidth={3}
                                                dot={{ fill: '#ef4444', strokeWidth: 2, r: 4 }}
                                                activeDot={{ r: 6, stroke: '#ef4444', strokeWidth: 2 }}
                                            />
                                        </LineChart>
                                    </ResponsiveContainer>
                                </div>
                            </div>

                            {/* Download Button */}
                            <button
                                onClick={downloadReport}
                                className="
    bg-gradient-to-r from-blue-600 to-blue-700 
    text-white px-6 py-3 rounded-xl 
    flex items-center gap-3 
    shadow-lg hover:shadow-xl 
    transform hover:scale-105 
    transition-all duration-300 
    font-semibold
    hover:from-blue-700 hover:to-blue-800
    disabled:opacity-50 disabled:cursor-not-allowed
  "
                                disabled={!summary.totalRevenue} // Disable if no data
                            >
                                <FaDownload className="w-4 h-4" />
                                Download Report
                            </button>
                        </div>
                    )}

                    {/* ================= CATEGORIES ================= */}
                    {activeMenu === "categories" && (
                        <div>
                            <h2 className="text-2xl font-semibold mb-4">Manage Categories</h2>

                            <div className="flex gap-3 mb-6">
                                <input
                                    type="text"
                                    name="name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    placeholder="Enter category"
                                    className="border p-2 rounded w-64"
                                />
                                <button
                                    onClick={addCategory}
                                    className="bg-green-600 text-white px-4 py-2 rounded"
                                >
                                    <FaPlusCircle /> Add
                                </button>
                            </div>

                            <ul className="rounded shadow divide-y">
                                {allCategory.length > 0 ? (
                                    allCategory.map((c) => (
                                        <li
                                            key={c._id}
                                            className="p-3 flex justify-between items-center"
                                        >
                                            {c.name}
                                            <button
                                                onClick={() => deleteCategory(c._id)}
                                                className="text-red-500"
                                            >
                                                Delete
                                            </button>
                                        </li>
                                    ))
                                ) : (
                                    <li className="p-3 text-center text-gray-500">
                                        No categories found
                                    </li>
                                )}
                            </ul>
                        </div>
                    )}

                    {/* ================= ORDERS ================= */}
                    {activeMenu === "order" && (
                        <>
                        <div className="bg-gray-50 min-h-screen p-6">
                            <div className="max-w-6xl mx-auto">
                                {/* Header */}
                                <div className="flex justify-between items-center mb-6 pb-4 border-b border-gray-200">
                                    <h2 className="text-2xl font-semibold text-blue-600">Orders Management</h2>
                                </div>

                                {/* Search Section */}
                                <div className="bg-white rounded-lg shadow-sm p-6 mb-6 border border-gray-100">
                                    <p className="text-gray-700 font-medium mb-3">Search Orders by User Name</p>

                                    <div className="flex flex-col md:flex-row gap-4 md:gap-6 items-start md:items-center">
                                        <div className="flex-1 w-full">
                                            <input
                                                list="user-list"
                                                value={orderUser.name}
                                                onChange={handleOrders}
                                                className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                                                placeholder="Enter user name"
                                            />

                                            <datalist id="user-list">
                                                {users.map((u) => (
                                                    <option key={u._id} value={u.name} />
                                                ))}
                                            </datalist>
                                        </div>

                                        <button
                                            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-md font-medium transition-colors duration-200 shadow-sm hover:shadow-md whitespace-nowrap"
                                            onClick={filterOrdersByUserName}
                                        >
                                            Filter Orders
                                        </button>
                                    </div>
                                </div>

                                {/* Orders Count */}
                                <h3 className="text-lg font-semibold text-gray-800 mb-4">
                                    Orders ({filterOrder.length})
                                </h3>

                                {/* Orders List */}
                                {filterOrder.length > 0 ? (
                                    <div className="space-y-4">
                                        {filterOrder.map((item) => (
                                            <div
                                                key={item._id}
                                                className="bg-white rounded-xl shadow-sm hover:shadow-md transition-all duration-300 border border-gray-100 overflow-hidden"
                                            >
                                                <div className="p-6">
                                                    <div className="flex flex-col lg:flex-row lg:items-center gap-6">
                                                        {/* Product Image + Quantity */}
                                                        <div className="flex items-center gap-4 lg:w-1/4">
                                                            <div className="relative">
                                                                <img
                                                                    src={`http://localhost:4000/images/${item.products[0]?.productImage}`}
                                                                    alt="Product"
                                                                    className="w-20 h-20 lg:w-24 lg:h-24 object-cover rounded-lg border-2 border-gray-100"
                                                                />
                                                            </div>
                                                        </div>

                                                        {/* Product Info */}
                                                        <div className="flex-1 lg:w-1/3">
                                                            <p className="text-lg font-semibold text-gray-900 mb-1 line-clamp-1">
                                                                {item.products[0]?.productName}
                                                            </p>
                                                            <p className="text-gray-500 text-sm">
                                                                <span className="font-medium text-gray-700">Order ID: </span>
                                                                {item._id}
                                                            </p>
                                                            <div className="mt-2 flex items-center gap-2">
                                                                <span className="text-xs font-medium px-2 py-1 bg-green-100 text-green-800 rounded-full">
                                                                    Qty: {item.products[0]?.quantity}
                                                                </span>
                                                            </div>
                                                        </div>

                                                        {/* Price */}
                                                        <div className="lg:w-1/6">
                                                            <p className="text-2xl font-bold text-green-600 tracking-wide bg-green-50 px-4 py-2 rounded-lg inline-block">
                                                                ₹{item.totalAmount.toFixed(2)}
                                                            </p>
                                                        </div>

                                                        {/* Date + Status */}
                                                        <div className="lg:w-1/4 text-right">
                                                            <p className="text-gray-600 text-sm mb-2">
                                                                <span className="font-medium text-gray-800">Order Date: </span>
                                                                {new Date(item.createdAt).toLocaleDateString('en-IN', {
                                                                    day: 'numeric',
                                                                    month: 'short',
                                                                    year: 'numeric'
                                                                })}
                                                            </p>
                                                            <span
                                                                onClick={() => updateOrderStatus(item._id, item.status)}
                                                                className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${item.status === 'Delivered'
                                                                        ? 'bg-green-100 text-green-800'
                                                                        : item.status === 'Shipped'
                                                                            ? 'bg-blue-100 text-blue-800'
                                                                            : item.status === 'Pending'
                                                                                ? 'bg-yellow-100 text-yellow-800'
                                                                                : item.status === 'Cancelled'
                                                                                    ? 'bg-red-100 text-red-800'
                                                                                    : 'bg-gray-100 text-gray-800'
                                                                    }`}
                                                            >
                                                                {item.status}
                                                            </span>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                ) : (
                                    /* No Orders State */
                                    <div className="bg-white rounded-xl shadow-sm p-12 text-center">
                                        <div className="max-w-md mx-auto">
                                            <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                                                <BsBagDashFill className="text-5xl" />
                                            </div>
                                            <h3 className="text-xl font-semibold text-gray-700 mb-2">No orders found</h3>
                                            <p className="text-gray-500 mb-6">
                                                {`No orders found for "${orderUser.name}"`}
                                            </p>
                                            {orderUser.name && (
                                                <button
                                                    onClick={clearFilter}
                                                    className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-md font-medium transition-colors"
                                                >
                                                    Clear Filter
                                                </button>
                                            )}
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>
<div className="flex justify-center mt-5 mb-10 gap-3 ">

  {/* Previous Button */}
  <button
    disabled={page === 1}
    onClick={() => setPage(page - 1)}
    className={`px-4 py-2 rounded-lg border 
    ${page === 1 ? "bg-gray-300 cursor-not-allowed" : "bg-blue-950 text-white"}`}
  >
    Previous
  </button>

  {/* Current Page Indicator */}
  <span className="font-bold text-lg">
    Page {page} of {totalPages}
  </span>

  {/* Next Button */}
  <button
    disabled={!nextPage}
    onClick={() => setPage(nextPage)}
    className={`px-4 py-2 rounded-lg border 
    ${!nextPage ? "bg-gray-300 cursor-not-allowed" : "bg-blue-950 text-white"}`}
  >
    Next
  </button>

</div>
                        </>
                    )}
                    
                </div>
                
            </main>
        </div>
    );
}

export default AdminPanel;