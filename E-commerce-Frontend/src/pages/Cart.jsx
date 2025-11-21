import { useCart } from "../context/CartContext";
import { RxCross1 } from "react-icons/rx";
import { useNavigate } from "react-router-dom";

const Cart = () => {
  const { cartItems, removeFromCart,addToCart } = useCart();
  const navigate = useNavigate()
  const totalAmount = cartItems.reduce((sum, item) => sum + (Number(item.price)), 0);
  const platFormFee = 200;
  const grandTotal = totalAmount + platFormFee;

  console.log(cartItems);

  const OrderNow = (item) => {
    navigate('/order', { state: item })
  };

  return (
    <div className="p-6">
      <h2 className="text-4xl font-extrabold text-gray-800 mb-6">Your Cart</h2>

      {cartItems.length === 0 ? (
        <p className="mt-4 text-gray-600 text-lg">No items added yet!</p>
      ) : (
        <div className="flex flex-col gap-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-1 gap-6">
            {cartItems.map((item, i) => (
              <div key={item._id || i} className="bg-white shadow-2xl border rounded-xl p-6 hover:shadow-lg transition-shadow">
                <div className="flex flex-col lg:flex-row gap-6">
                  <div className="flex-shrink-0">
                    <img
                      src={`http://localhost:4000/images/${item.cartImage}`}
                      className="w-32 h-32 rounded-lg object-cover shadow-md"
                      alt={item.name}
                    />
                  </div>

                  <div className="flex-grow">
                    <div className="flex justify-between items-start">
                      <div>
                        <h3 className="text-xl font-bold text-gray-800 mb-2">{item.name}</h3>
                        <p className="text-gray-600 mb-3 line-clamp-2">{item.description}</p>
                      </div>
                      <button
                        className="p-2 bg-red-100 rounded-full hover:bg-red-200 transition ml-4"
                        onClick={() => removeFromCart(item._id)}
                      >
                        <RxCross1 className="text-red-600 text-xl font-extrabold" />
                      </button>
                    </div>

                    <div className="flex flex-wrap items-center justify-between mt-4">
                      <div className="flex items-center gap-6">
                        <div className="text-lg font-semibold text-gray-800">
                          ₹{item.price / item.quantity} × {item.quantity}
                        </div>
                        <div className="text-xl font-bold text-blue-600">
                          Total: ₹{Number(item.price / item.quantity) * item.quantity}
                        </div>
                      </div>


                      {/* quantity controll */}

                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-4">
                          <button
                            className="w-12 h-12 bg-gray-200 hover:bg-gray-300 rounded-full flex items-center justify-center text-2xl font-bold transition-colors duration-200"
                          >
                            −
                          </button>

                          <span className="text-2xl font-bold text-gray-800 min-w-12 text-center">
                            {item.quantity}
                          </span>

                          <button
                            onClick={()=>addToCart(item)}
                            className="w-12 h-12 bg-gray-200 hover:bg-gray-300 rounded-full flex items-center justify-center text-2xl font-bold transition-colors duration-200"
                          >
                            +
                          </button>
                        </div>
                      </div>


                      <button
                        onClick={() => OrderNow(item)}
                        className="bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded-lg font-semibold transition shadow-md"
                      >
                        Order Now
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* PRICE DETAILS SECTION - MOVED TO BOTTOM */}
          <div className="bg-white shadow-2xl rounded-2xl p-8 border mt-8">
            <h3 className="text-2xl font-bold text-gray-800 border-b pb-3 mb-6">
              Order Summary
            </h3>

            <div className="space-y-4 text-gray-700">
              <div className="flex justify-between">
                <p className="font-medium">Subtotal ({cartItems.length} items)</p>
                <p className="font-semibold">₹ {totalAmount}</p>
              </div>

              <div className="flex justify-between">
                <p className="font-medium">Platform Fee</p>
                <p className="font-semibold">₹ {platFormFee}</p>
              </div>

              <div className="flex justify-between">
                <p className="font-medium">Delivery Fee</p>
                <p className="font-semibold text-green-600">FREE</p>
              </div>

              <div className="border-t pt-4 mt-4 flex justify-between text-xl font-bold text-gray-900">
                <h2>Grand Total</h2>
                <h2>₹ {grandTotal}</h2>
              </div>
            </div>

            <button className="w-full bg-blue-600 text-white py-3 mt-6 rounded-xl font-semibold text-lg hover:bg-blue-700 transition shadow-md">
              Place All Orders
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Cart;