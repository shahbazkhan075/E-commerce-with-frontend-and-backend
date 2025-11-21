import React, { useState, useEffect } from "react";
import { useLocation,useNavigate } from "react-router-dom";
import axios from "axios";
import { useCart } from "../context/CartContext";

const Orders = () => {

  const {deleteCart}=useCart()
  const navigate=useNavigate()
  const location = useLocation();
  const product = location.state;
  console.log(product);
  const userId = localStorage.getItem('userId');

  const [orders, setOrders] = useState([]);

  const unitPrice = product ? product.price / product.quantity : 0;
  const totalPrice = unitPrice * (product ? product.quantity : 0);
  const shipping = 40;
  const tax = totalPrice * 0.18;
  const finalTotal = totalPrice + shipping + tax;

  const fetchOrders = async () => {
    if (!userId) return;
    try {
      const response = await axios.get(`http://localhost:4000/api/orders/${userId}`);
      console.log(response.data.orders);

      setOrders(response.data.orders);
    } catch (error) {
      console.error("Error fetching orders:", error?.response?.data?.message);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, [userId]);

  const confirmOrder = async (product) => {
    try {
      if (!userId) {
        return alert("Please login first to continue with your order");
      }

      const actualPrice = product.price / product.quantity;
      const newOrder = {
        userId,
        products: [
          {
            productId: product.productId,
            quantity: product.quantity,
            price: actualPrice,
            productImage: product.cartImage,
            productDescription: product.description,
            productName: product.name
          }
        ],
        totalAmount: finalTotal
      };

      await axios.post("http://localhost:4000/api/orders", newOrder);
      alert("Order confirmed successfully");
      deleteCart(product._id)
      navigate('/')
      fetchOrders();
    } catch (error) {
      alert(error?.response?.data?.message || "Something went wrong");
    }
  };



  return (
    <div className="bg-gradient-to-br from-blue-50 to-purple-50 py-8 px-4 sm:px-6 lg:px-8">

      {/* Header */}
      <div className="max-w-4xl mx-auto text-center mb-12">
        <h1 className="text-4xl font-bold text-gray-800 mb-4">Complete Your Order</h1>
        <p className="text-xl text-gray-600">Review your product and confirm purchase</p>
      </div>

      {/* Current Order */}
      {!product ? (
        <p className="text-red-600 text-center text-2xl font-semibold">
          No product selected for order!
        </p>
      ) : (
        <div className="max-w-8xl mx-auto mb-16">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

            {/* Order Details */}
            <div className="lg:col-span-2">
              <div className="bg-white rounded-2xl shadow-xl p-8">
                <h2 className="text-3xl font-bold text-gray-800 mb-8 border-b pb-4">Order Details</h2>

                <div className="flex flex-col md:flex-row gap-8">
                  <div className="flex-shrink-0">
                    <div className="w-48 h-48 rounded-xl overflow-hidden border-4 border-purple-100 shadow-lg">
                      <img
                        src={`http://localhost:4000/images/${product.cartImage}`}
                        alt={product.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </div>

                  <div className="flex-grow">
                    <h3 className="text-2xl font-bold text-gray-800 mb-3">{product.name}</h3>
                    <p className="text-gray-600 mb-6">{product.description}</p>

                    <div className="bg-gradient-to-r from-purple-50 to-blue-50 rounded-xl p-6 mb-6">
                      <div className="flex justify-between items-center mb-4">
                        <span className="text-lg font-semibold text-gray-700">Unit Price:</span>
                        <span className="text-xl font-bold text-purple-600">₹{unitPrice.toFixed(2)}</span>
                      </div>

                      <div className="flex justify-between items-center mb-4">
                        <span className="text-lg font-semibold text-gray-700">Quantity:</span>
                        <span className="text-xl font-bold text-purple-600">{product.quantity}</span>
                      </div>
                    </div>

                    <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-4 mb-6">
                      <div className="flex justify-between items-center">
                        <span className="text-lg font-semibold text-gray-800">Subtotal:</span>
                        <span className="text-2xl font-bold text-green-600">₹{totalPrice.toFixed(2)}</span>
                      </div>
                    </div>
                  </div>
                </div>

              </div>
            </div>

            {/* Summary */}
            <div className="lg:col-span-1">
              <div className="bg-white rounded-2xl shadow-xl p-6 sticky top-8">

                <h3 className="text-2xl font-bold text-gray-800 mb-6 text-center border-b pb-4">
                  Order Summary
                </h3>

                <div className="space-y-4 mb-6">
                  <div className="flex justify-between text-gray-600">
                    <span>Product Price</span>
                    <span>₹{totalPrice.toFixed(2)}</span>
                  </div>

                  <div className="flex justify-between text-gray-600">
                    <span>Shipping</span>
                    <span>₹{shipping}</span>
                  </div>

                  <div className="flex justify-between text-gray-600">
                    <span>Tax (18%)</span>
                    <span>₹{tax.toFixed(2)}</span>
                  </div>

                  <div className="border-t my-4"></div>

                  <div className="flex justify-between text-xl font-bold text-gray-800">
                    <span>Total Amount</span>
                    <span className="text-green-600">₹{finalTotal.toFixed(2)}</span>
                  </div>
                </div>

                <button
                  className="w-full bg-gradient-to-r from-pink-600 to-purple-600 text-white font-bold py-4 px-6 rounded-xl"
                  onClick={() => confirmOrder(product)}
                >
                  Confirm Order
                </button>

                <button
                  onClick={() => window.history.back()}
                  className="w-full bg-gray-200 mt-4 text-gray-800 font-semibold py-3 px-6 rounded-xl"
                >
                  Back to Product
                </button>

              </div>
            </div>

          </div>
        </div>
      )}

      {/* Orders List */}
      <div className="max-w-4xl mx-auto p-4">
        <h2 className="text-2xl font-bold text-gray-800 mb-6">My Orders</h2>

        {orders.length === 0 ? (
          <p className="text-center text-gray-600 py-6">
            No orders yet.
          </p>
        ) : (
          <div className="space-y-4">
            {orders.map((item) => (
              <div
                key={item._id}
                className="flex items-center justify-between bg-white p-4 rounded-xl shadow-md mb-4 hover:shadow-lg transition"
              >
                {/* Image + Quantity */}
                <div className="flex items-center gap-4 w-1/4">
                  <img
                    src={`http://localhost:4000/images/${item.products[0]?.productImage}`}
                    alt="Product"
                    className="w-20 h-20 object-cover rounded-lg border"
                  />
                  <p className="text-gray-600 font-semibold">
                    Qty: {item.products[0]?.quantity}
                  </p>
                </div>

                {/* Name + Description */}
                <div className="w-1/4">
                  <p className="text-lg font-bold text-gray-800">
                    {item.products[0]?.productName}
                  </p>
                  <p className="text-gray-500 text-sm">{item.products[0]?.productDescription}</p>
                </div>

                {/* Price */}
                <div className="w-1/6 text-right">
                  <span className="text-sm font-medium text-gray-500 block mb-1">
                    Price With (18%) GST
                  </span>

                  <p className="text-2xl font-bold text-blue-600 tracking-wide 
                bg-blue-50 px-3 py-1 rounded-lg inline-block shadow-sm">
                    ₹{item.totalAmount.toFixed(2)}
                  </p>
                </div>


                {/* Date + Status */}
                <div className="w-1/6 text-right">
                  <p className="text-gray-500 text-sm">
                    {new Date(item.createdAt).toLocaleDateString()}
                  </p>
                  <p className="text-green-600 font-semibold">{item.status}</p>
                </div>
              </div>
            ))}
          </div>

        )}
      </div>

    </div>

  );
};

export default Orders;
