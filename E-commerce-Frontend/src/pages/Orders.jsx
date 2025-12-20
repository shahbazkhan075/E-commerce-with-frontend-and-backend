import React, { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import axios from "axios";
import { useCart } from "../context/CartContext";
import { toast } from "react-toastify";

const Orders = () => {
  const { deleteCart, deleteAll } = useCart();
  const navigate = useNavigate();
  const location = useLocation();

  const { products = [], orderType = 'single' } = location.state || {};

  console.log("Order Type:", orderType);
  console.log("Products:", products);

  const userId = localStorage.getItem('userId');
  const [orders, setOrders] = useState([]);

  // Calculate totals function
  const calculateOrderTotal = (item) => {
    const unitPrice = item.price;
    const subtotal = unitPrice * item.quantity;
    const shipping = 40;
    return {
      unitPrice: unitPrice,
      subtotal: subtotal,
      shipping: shipping,
      finalTotal: subtotal
    };
  };

  // All products grand total calculate
  const calculateGrandTotal = () => {
    return products.reduce((total, item) => {
      const { finalTotal } = calculateOrderTotal(item);
      return total + finalTotal;
    }, 0);
  };

  const fetchOrders = async () => {
    if (!userId) return;
    try {
      const response = await axios.get(`http://localhost:4000/api/orders/${userId}`);
      setOrders(response.data.orders || []);
    } catch (error) {
      console.error("Error fetching orders:", error?.response?.data?.message);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, [userId]);

  // Single order confirm
  const confirmSingleOrder = async (product) => {
    try {
      if (!userId) {
        return alert("Please login first to continue with your order");
      }
      const { unitPrice, finalTotal } = calculateOrderTotal(product);
      const newOrder = {
        userId,
        products: [
          {
            productId: product.productId || product._id,
            quantity: product.quantity,
            price: unitPrice,
            productImage: product.cartImage,
            productDescription: product.description,
            productName: product.name
          }
        ],
        totalAmount: finalTotal
      };

      await axios.post("http://localhost:4000/api/orders", newOrder);
      alert("Order confirmed successfully!");
      // Remove from cart
      if (product._id) {
        deleteCart(product._id);
      }
      navigate('/');
      fetchOrders();
    } catch (error) {
      alert(error?.response?.data?.message || "Something went wrong");
    }
  };

  // All orders confirm - products order
  const confirmAllOrders = async () => {
    try {
      if (!userId) {
        return alert("Please login first to continue with your order");
      }
      if (products.length === 0) {
        alert("No products to order!");
        return;
      }

      const allProducts = products.map(product => {
        const { unitPrice } = calculateOrderTotal(product);

        return {
          productId: product.productId || product._id,
          quantity: product.quantity,
          price: unitPrice,
          productImage: product.cartImage,
          productDescription: product.description,
          productName: product.name
        };
      });

      // Grand total calculate 
      const grandTotal = calculateGrandTotal();

      await axios.post("http://localhost:4000/api/orders", {
        userId,
        products: allProducts,
        totalAmount: grandTotal
      });
      // Clear entire cart
      if (userId) {
        await deleteAll(userId);
      }
      alert(`Order placed successfully with ${products.length} products!`);
      navigate('/');
      fetchOrders();
    } catch (error) {
      console.error("Error placing order:", error);
      alert(error?.response?.data?.message || "Something went wrong while placing order");
    }
  };

  const cancelOrder=async (curStatus,orderId)=>{
     try {
            let newStatus=''
            if(curStatus==='Shipped' || curStatus==='Delivered'){
                return toast.warn('Cancelation not allowed')
            }else{
              newStatus='Cancelled'
            }
            const response = await axios.put(`http://localhost:4000/api/orders/${orderId}`, { status: newStatus })
            setOrders((prev)=>prev.map(o=>(o._id===orderId?{...o,status:newStatus}:o)))
     } catch (error) {
      console.error("Error cancellation order:", error);
      alert(error?.response?.data?.message || "Something went wrong while cancel order");
     }
  }
  return (
    <div className="py-8 px-4 sm:px-6 lg:px-8 container w-7xl">
      {/* Header - Show different title based on order type */}
      <div className="max-w-4xl mx-auto text-center mb-12">
        <h1 className="text-4xl font-bold text-gray-800 mb-4">
          {orderType === 'bulk'
            ? `Complete Your Order (${products.length} items)`
            : 'Complete Your Order'}
        </h1>
        <p className="text-xl text-gray-600">
          {orderType === 'bulk'
            ? 'Review all your products and confirm purchase'
            : 'Review your product and confirm purchase'}
        </p>
      </div>

      {/* Current Order(s) */}
      {products.length === 0 ? (
        <p className="text-red-600 text-center text-2xl font-semibold">
          No products selected for order!
        </p>
      ) : (
        <div className="max-w-8xl mx-auto mb-16">
          {orderType === 'bulk' ? (
            // BULK ORDER VIEW - Show all products
            <div className="space-y-8">
              {products.map((product, index) => (
                <div key={index} className="bg-white rounded-2xl shadow-xl p-6">
                  <div className="flex flex-col md:flex-row gap-6">
                    <div className="flex-shrink-0">
                      <div className="w-32 h-32 rounded-xl overflow-hidden border-4 border-purple-100 shadow-lg">
                        <img
                          src={`http://localhost:4000/images/${product.cartImage}`}
                          alt={product.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                    </div>

                    <div className="flex-grow">
                      <div className="">
                        <h3 className="text-xl font-bold text-gray-800 mb-2">{product.name}</h3>
                        <p className="text-gray-600 mb-4 line-clamp-2">{product.description}</p>
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mt-4">
                        <div className="bg-gray-50 p-3 rounded-lg">
                          <p className="text-sm text-gray-500">Quantity</p>
                          <p className="text-lg font-bold text-purple-600">{product.quantity}</p>
                        </div>
                        <div className="bg-gray-50 p-3 rounded-lg">
                          <p className="text-sm text-gray-500">Unit Price</p>
                          <p className="text-lg font-bold text-purple-600">₹{calculateOrderTotal(product).unitPrice.toFixed(2)}</p>
                        </div>
                        <div className="bg-gray-50 p-3 rounded-lg">
                          <p className="text-sm text-gray-500">Item Total</p>
                          <p className="text-lg font-bold text-green-600">₹{calculateOrderTotal(product).finalTotal.toFixed(2)}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}

              {/* Bulk Order Summary */}
              <div className="bg-white rounded-2xl shadow-xl p-6 sticky top-8">
                <h3 className="text-2xl font-bold text-gray-800 mb-6 text-center border-b pb-4">
                  Order Summary ({products.length} items)
                </h3>

                <div className="space-y-4 mb-6">
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600">Total Items</span>
                    <span className="font-semibold">{products.length} items</span>
                  </div>

                  {products.map((product, index) => (
                    <div key={index} className="flex justify-between items-center border-b pb-2">
                      <div className="flex items-center gap-2">
                        <span className="text-gray-600">{product.name}</span>
                        <span className="text-sm text-gray-400">(x{product.quantity})</span>
                      </div>
                      <span className="font-medium">₹{calculateOrderTotal(product).finalTotal.toFixed(2)}</span>
                    </div>
                  ))}
                  <div className="flex justify-between">
                    <p className="text-gray-600">Shipping</p>
                    <p className="text-black font-semibold">₹ 40.00</p>
                  </div>
                  <div className="border-t  pt-2">
                    <div className="flex justify-between text-xl font-bold text-gray-800">
                      <span>Grand Total</span>
                      <span className="text-green-600">
                        ₹{(Number(calculateGrandTotal().toFixed(2)) + 40).toFixed(2)}
                      </span>

                    </div>
                  </div>
                </div>

                <button
                  className="w-100 bg-gradient-to-r from-pink-600 to-purple-600 text-white font-bold py-4 px-6 rounded-xl hover:from-pink-700 hover:to-purple-700 transition-all"
                  onClick={confirmAllOrders}
                >
                  Place All Items
                </button>

                <button
                  onClick={() => navigate(-1)}
                  className="w-full bg-gray-200 mt-4 text-gray-800 font-semibold py-3 px-6 rounded-xl hover:bg-gray-300 transition"
                >
                  Back to Cart
                </button>
              </div>
            </div>
          ) : (
            // SINGLE ORDER VIEW - Original layout
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Order Details */}
              <div className="lg:col-span-2">
                <div className="bg-white rounded-2xl shadow-xl p-8">
                  <h2 className="text-3xl font-bold text-gray-800 mb-8 border-b pb-4">Order Details</h2>
                  {products.map((product, index) => (
                    <div key={index} className="flex flex-col md:flex-row gap-8">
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
                            <span className="text-xl font-bold text-purple-600">
                              ₹{calculateOrderTotal(product).unitPrice.toFixed(2)}
                            </span>
                          </div>

                          <div className="flex justify-between items-center mb-4">
                            <span className="text-lg font-semibold text-gray-700">Quantity:</span>
                            <span className="text-xl font-bold text-purple-600">{product.quantity}</span>
                          </div>
                        </div>

                        <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-4 mb-6">
                          <div className="flex justify-between items-center">
                            <span className="text-lg font-semibold text-gray-800">Subtotal:</span>
                            <span className="text-2xl font-bold text-green-600">
                              ₹{calculateOrderTotal(product).subtotal.toFixed(2)}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Summary */}
              <div className="lg:col-span-1">
                <div className="bg-white rounded-2xl shadow-xl p-6 sticky top-8">
                  <h3 className="text-2xl font-bold text-gray-800 mb-6 text-center border-b pb-4">
                    Order Summary
                  </h3>

                  <div className="space-y-4 mb-6">
                    {products.map((product) => {
                      const { subtotal, shipping, finalTotal } = calculateOrderTotal(product);
                      return (
                        <div key={products._id}>
                          <div className="flex justify-between text-gray-600">
                            <span>Product Price</span>
                            <span>₹{subtotal.toFixed(2)}</span>
                          </div>

                          <div className="flex justify-between text-gray-600">
                            <span>Shipping</span>
                            <span>₹{shipping}</span>
                          </div>

                          <div className="flex justify-between text-gray-600">
                            <span>Tax (0%)</span>
                            <span>₹ 00.00</span>
                          </div>

                          <div className="border-t my-4"></div>

                          <div className="flex justify-between text-xl font-bold text-gray-800">
                            <span>Total Amount</span>
                            <span className="text-green-600">₹{finalTotal.toFixed(2)}</span>
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  <button
                    className="w-full bg-gradient-to-r from-pink-600 to-purple-600 text-white font-bold py-4 px-6 rounded-xl hover:from-pink-700 hover:to-purple-700 transition-all"
                    onClick={() => confirmSingleOrder(products[0])}
                  >
                    Confirm Order
                  </button>

                  <button
                    onClick={() => navigate(-1)}
                    className="w-full bg-gray-200 mt-4 text-gray-800 font-semibold py-3 px-6 rounded-xl hover:bg-gray-300 transition"
                  >
                    Back to Cart
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Orders History */}
      <div className="">
        <h2 className="text-2xl font-bold text-gray-800 mb-6">My Orders</h2>

        {orders.length === 0 ? (
          <p className="text-center text-gray-600 py-6">
            No orders yet.
          </p>
        ) : (
          <div className="space-y-6">
            {orders.map((order) => (
              <div
                key={order._id}
                className="bg-white rounded-lg shadow-sm border border-gray-200 hover:shadow-md transition-shadow"
              >
                {/* Order Products - Multiple Products Display */}
                <div className="p-4">
                  <div className="mb-4">
                    <p className="text-sm font-medium text-gray-700 mb-2">
                      {order.products.length} Item{order.products.length > 1 ? 's' : ''} in this order
                    </p>
                  </div>

                  {/* Products Details List */}
                  <div className="space-y-4">
                    {order.products.map((product, index) => (
                      <div key={index} className={`${index !== order.products.length - 1 ? 'border-b border-gray-100 pb-4' : ''}`}>
                        <div className="flex gap-4">
                          {/* Product Image (Individual) */}
                          {order.products.length === 1 ? (
                            <div className="flex-shrink-0">
                              <div className="w-24 h-24 border border-gray-200 rounded-lg overflow-hidden">
                                <img
                                  src={`http://localhost:4000/images/${product.productImage}`}
                                  alt={product.productName}
                                  className="w-full h-full object-contain p-2"
                                />
                              </div>
                            </div>
                          ) : (
                            <div className="flex-shrink-0">
                              <div className="w-16 h-16 border border-gray-200 rounded-lg overflow-hidden">
                                <img
                                  src={`http://localhost:4000/images/${product.productImage}`}
                                  alt={product.productName}
                                  className="w-full h-full object-contain p-1"
                                />
                              </div>
                            </div>
                          )}

                          {/* Product Details */}
                          <div className="flex-grow">
                            <div className="flex justify-between items-start">
                              <div className="flex-grow">
                                <h3 className="text-gray-800 font-medium text-base mb-1">
                                  {product.productName}
                                </h3>
                                <p className="text-gray-500 text-sm mb-2 line-clamp-2">
                                  {product.productDescription}
                                </p>

                                {/* Product Specifications */}
                                <div className="flex flex-wrap gap-3 mt-2">
                                  <div className="flex items-center gap-1">
                                    <span className="text-gray-500 text-sm">Quantity:</span>
                                    <span className="font-medium text-gray-700">{product.quantity}</span>
                                  </div>

                                  {/* Add more specs if available */}
                                  <div className="flex items-center gap-1">
                                    <span className="text-gray-500 text-sm">Order Id:</span>
                                    <span className="font-medium text-gray-700">{order._id.slice(-8)}</span>
                                  </div>
                                  <div className="flex items-center gap-1">
                                    <span className="text-gray-500 text-sm">Date:</span>
                                    <span className="font-medium text-gray-700">
                                      {new Date(order.createdAt).toLocaleDateString('en-IN', {
                                        day: 'numeric',
                                        month: 'short',
                                        year: 'numeric'
                                      })}
                                    </span>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* status and price */}

                <div className="flex items-center justify-between px-6 py-3 bg-white rounded-lg shadow-sm">

                  {/* LEFT SIDE: Status + Amount */}
                  <div className="flex items-center gap-6">

                    {/* Status */}
                    <div className="flex items-center gap-2 text-lg">
                      <p className="font-medium text-gray-700">Status:</p>
                      <p
                        className={`font-semibold ${order.status === "Delivered"
                          ? "text-green-600"
                          : order.status === "Cancelled"
                            ? "text-red-600"
                            : order.status === "Shipped"
                              ? "text-blue-600"
                              : order.status === "Pending"
                                ? "text-yellow-600"
                                : "text-gray-600"
                          }`}
                      >
                        {order.status}
                      </p>
                    </div>

                    {/* Amount */}
                    <p className="text-xl font-bold text-green-700">
                      ₹{order.totalAmount.toFixed(2)}
                    </p>
                  </div>

                  {/* RIGHT SIDE: Actions */}
                  <div>
                    <button
                    onClick={()=>cancelOrder(order.status,order._id)}
                    disabled={order.status==='Cancelled'}
                     className={`px-4 py-2 text-sm font-semibold 
                      ${order.status==='Cancelled'?'cursor-not-allowed':'text-red-600 border border-red-600 rounded-lg hover:bg-red-50 transition'}
                      `}
                    >
                      Cancel Order
                    </button>
                  </div>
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