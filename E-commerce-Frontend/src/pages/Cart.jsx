import { useCart } from "../context/CartContext";
import { RxCross1 } from "react-icons/rx";
import { useNavigate } from "react-router-dom";

const Cart = () => {
  const { cartItems, removeFromCart, addToCart, deleteCart, deleteAll } = useCart();
  const navigate = useNavigate();

  // Correct total calculation (unit price × quantity)
  const totalAmount = cartItems.reduce(
    (sum, item) => sum + (Number(item.price) * Number(item.quantity)),
    0
  );

  const grandTotal = totalAmount;

  const userId = localStorage.getItem("userId");

  // Individual product order
  const orderNowSingle = (item) => {
    navigate("/order", {
      state: {
        products: [item],
        orderType: "single",
      },
    });
  };

  // All products order
  const orderNowAll = () => {
    if (cartItems.length === 0) {
      alert("Your cart is empty!");
      return;
    }
    navigate("/order", {
      state: {
        products: cartItems,
        orderType: "bulk",
      },
    });
  };

  return (
    <div className="p-6 container w-7xl">

      {/* Clear cart button */}
      <div className="flex justify-between">
        <h2 className="text-4xl font-extrabold text-gray-800 mb-6">Your Cart</h2>

        <button
          onClick={() => deleteAll(userId)}
          disabled={cartItems.length===0}
          className={`px-4 py-2 text-white font-bold rounded-md 
            ${cartItems.length===0?'':'bg-red-400 hover:bg-red-500 transition-all'}
            `}
         
        >
          Clear All
        </button>
      </div>

      {/* If cart empty */}
      {cartItems.length === 0 ? (
        <p className="mt-4 text-gray-600 text-lg">No items added yet!</p>
      ) : (
        <div>
          <div className="flex flex-col gap-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-1 gap-6">

              {cartItems.map((item, i) => {
                const unitPrice = Number(item.price);
                const totalPrice = unitPrice * item.quantity;

                return (
                  <div
                    key={item._id || i}
                    className="bg-white shadow-2xl border rounded-xl p-6 hover:shadow-lg transition-shadow"
                  >
                    <div className="flex flex-col lg:flex-row gap-6">

                      {/* Product image */}
                      <div className="flex-shrink-0">
                        <img
                          src={`http://localhost:4000/images/${item.cartImage}`}
                          className="w-32 h-32 rounded-lg object-cover shadow-md"
                          alt={item.name}
                        />
                      </div>

                      {/* Product info */}
                      <div className="flex-grow">
                        <div className="flex justify-between items-start">
                          <div>
                            <h3 className="text-xl font-bold text-gray-800 mb-2">
                              {item.name}
                            </h3>
                            <p className="text-gray-600 mb-3 line-clamp-2">
                              {item.description}
                            </p>
                          </div>

                          {/* Delete item */}
                          <button
                            className="p-2 bg-red-100 rounded-full hover:bg-red-200 transition ml-4"
                            onClick={() => {
                              deleteCart(item._id);
                            }}
                          >
                            <RxCross1 className="text-red-600 text-xl font-extrabold" />
                          </button>
                        </div>

                        {/* Price + quantity controls */}
                        <div className="flex flex-wrap items-center justify-between mt-4">

                          {/* Pricing */}
                          <div className="flex items-center gap-6">
                            <div className="text-lg font-semibold text-gray-800">
                              ₹{unitPrice.toFixed(2)} × {item.quantity}
                            </div>

                            <div className="text-xl font-bold text-blue-600">
                              Total: ₹{totalPrice.toFixed(2)}
                            </div>
                          </div>

                          {/* Quantity controls */}
                          <div className="flex items-center gap-4">
                            <button
                              className="w-12 h-12 bg-gray-200 hover:bg-gray-300 rounded-full flex items-center justify-center text-2xl font-bold transition-colors"
                              onClick={() => removeFromCart(item._id)}
                            >
                              −
                            </button>

                            <span className="text-2xl font-bold text-gray-800 min-w-12 text-center">
                              {item.quantity}
                            </span>

                            <button
                              onClick={() => addToCart(item)}
                              className="w-12 h-12 bg-gray-200 hover:bg-gray-300 rounded-full flex items-center justify-center text-2xl font-bold transition-colors"
                            >
                              +
                            </button>
                          </div>

                          {/* Order Now */}
                          <button
                            onClick={() => orderNowSingle(item)}
                            className="bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded-lg font-semibold transition shadow-md"
                          >
                            Order Now
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}

            </div>
          </div>
        </div>
      )}

      {/* Cart Summary */}
      <div className="mt-10 bg-white rounded-xl shadow-lg p-6">
        <div className="space-y-6">
          <h3 className="text-2xl font-bold text-gray-800 border-b pb-3">
            Cart Summary
          </h3>

          <div>
            {/* Price row */}
            <div className="flex justify-between items-center py-2">
              <p className="text-gray-600">Price ({cartItems.length} items)</p>
              <p className="font-medium text-gray-800">
                ₹{totalAmount.toFixed(2)}
              </p>
            </div>

            {/* Discount row */}
            <div className="flex justify-between items-center py-2 border-t border-gray-100">
              <p className="text-gray-600">Discount (0%)</p>
              <p className="font-medium text-green-600">
                -₹ 00.00
              </p>
            </div>

            {/* Total Amount */}
            <div className="flex justify-between items-center py-4 border-t border-gray-200">
              <p className="text-lg font-semibold text-gray-800">
                Total Amount
              </p>
              <p className="text-2xl font-bold text-gray-900">
                ₹{grandTotal.toFixed(2)}
              </p>
            </div>
          </div>

          {/* Savings message */}
          <div className="bg-green-50 border border-green-100 rounded-lg p-4">
            <p className="text-green-700 font-medium text-center">
              🎉 You will save ₹ 00.00 on this order
            </p>
          </div>

          {/* Place ALL orders button */}
          <button
            onClick={orderNowAll}
            className="w-full bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 
            text-white font-semibold py-3 px-4 rounded-lg shadow-md hover:shadow-lg 
            transition-all duration-200 transform hover:-translate-y-0.5 
            focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            Place All Orders ({cartItems.length} items)
          </button>
        </div>
      </div>
    </div>
  );
};

export default Cart;
