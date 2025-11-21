import Swal from "sweetalert2";
import axios from "axios";
import { createContext, useContext, useEffect, useState } from "react";

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState([]);

  const userId = localStorage.getItem("userId");

  // SweetAlert configuration
  const showAlert = (icon, title, text, confirmButtonText = "OK") => {
    return Swal.fire({
      icon,
      title,
      text,
      confirmButtonText,
      confirmButtonColor: "#3085d6",
    });
  };

  const showSuccess = (message) => showAlert("success", "Success!", message);
  const showError = (message) => showAlert("error", "Error!", message);
  const showWarning = (message) => showAlert("warning", "Warning!", message);
  const showInfo = (message) => showAlert("info", "Information", message);

  // Add Item to Cart
  const addToCart = async (product) => {
    console.log(userId);
    try {
      const newCart = {
        name: product.name,
        description: product.description,
        price: product.price,
        quantity: 1,
        productId: product._id,
        userId,
        cartImage: product.image
      };

      const response = await axios.post("http://localhost:4000/api/cart", newCart);
      const updatedItem = response.data.cart;

      // Update cart state properly
      setCartItems((prev) => {
        const exist = prev.find((item) => item.productId === updatedItem.productId);

        if (exist) {
          return prev.map((item) =>
            item.productId === updatedItem.productId ? updatedItem : item
          );
        } else {
          return [...prev, updatedItem];
        }
      });

      await showSuccess(response.data.message);

    } catch (error) {
      await showError(error.response?.data?.message || "Something went wrong");
    }
  };

  const getCartItem = async (userId) => {
    try {
      if (!userId) {
        await showWarning('Please login first to view your cart');
        return;
      }
      const response = await axios.get(`http://localhost:4000/api/cart/${userId}`)
      const data = response.data.cart ? response.data.cart : []
      setCartItems(data);
    } catch (error) {
      console.error(error?.data?.message);
      await showError(error.response?.data?.message || "Something went wrong");
    }
  }

  useEffect(() => {
    if (!userId) {
      showInfo('Please login to access your shopping cart');
      return;
    }
    getCartItem(userId);
  }, [userId]);

  // Remove Item from Cart with confirmation
  const removeFromCart = async (id) => {
    try {
      const result = await Swal.fire({
        title: 'Are you sure?',
        text: `Do you want to remove this product from your cart?`,
        icon: 'warning',
        showCancelButton: true,
        confirmButtonColor: '#d33',
        cancelButtonColor: '#3085d6',
        confirmButtonText: 'Yes, remove it!',
        cancelButtonText: 'Cancel'
      });

      if (!result.isConfirmed) return;

      const response = await axios.delete(`http://localhost:4000/api/cart/${id}`);

      // CASE 1 → Quantity reduced
      if (response.data.cartItem) {
        setCartItems((prev) =>
          prev.map((item) =>
            item._id === id ? { ...item, quantity: response.data.cartItem.quantity } : item
          )
        );
        return await showSuccess(`Quantity updated`);
      }

      // CASE 2 → Item removed (no cartItem in backend)
      setCartItems((prev) => prev.filter((item) => item._id !== id));
      return await showSuccess(`Product has been removed from your cart`);

    } catch (error) {
      console.error(error);
      await showError(error.response?.data?.message || "Something went wrong");
    }
  };

  const deleteCart=async(cartId)=>{
    try {
      const response = await axios.delete(`http://localhost:4000/api/cart/${cartId}`);
      setCartItems((prev) => prev.filter((item) => item._id !== cartId));
    } catch (error) {
      console.error(error?.data?.message);
    }
  }


  return (
    <CartContext.Provider value={{
      cartItems,
      addToCart,
      removeFromCart,
      deleteCart,
      getCartItem
    }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);