import Swal from "sweetalert2";
import axios from "axios";
import { createContext, useContext, useEffect, useState } from "react";
import { toast } from "react-toastify";

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState([]);

  const [userId, setUserId] = useState(localStorage.getItem("userId"));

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

  // Add Item to Cart
  const addToCart = async (product) => {
    if (!userId) {
      return alert('please login first')
    }
    console.log(product.productId);
    try {
      const newCart = {
        name: product.name,
        description: product.description,
        price: product.price,
        quantity: 1,
        productId:product.productId || product._id ,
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

      toast.success(response.data.message)

    } catch (error) {
      await showError(error.response?.data?.message || "Something went wrong");
    }
  };

  const getCartItem = async (userId) => {
    try {
      if (!userId) {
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
    const interval = setInterval(() => {
      const storedId = localStorage.getItem('userId')
      if (storedId !== userId) {
        setUserId(storedId)
      }
    }, 500)
    getCartItem(userId);
    return () => clearInterval(interval)
  }, [userId]);


  // Remove Item from Cart with confirmation
  const removeFromCart = async (id) => {
  try {
    const response = await axios.delete(`http://localhost:4000/api/cart/remove/${id}`);

    if (response.data.cartItem) {
      setCartItems((prev) =>
        prev.map((item) =>
          item._id === id ? { ...item, quantity: response.data.cartItem.quantity } : item
        )
      );
       return toast.warn("Quantity updated");
    }

    setCartItems((prev) => prev.filter((item) => item._id !== id));
    toast.error("Product removed from cart");

  } catch (error) {
    console.error(error);
    showError(error.response?.data?.message || "Something went wrong");
  }
};


  const deleteCart = async (cartId) => {
    try {
      const response = await axios.delete(`http://localhost:4000/api/cart/delete/${cartId}`);
       Swal.fire({
            title: "Remove Cart",
            icon: "warning",
            showCancelButton: true,
          }).then((r) => {
            if (r.isConfirmed) {
              setCartItems((prev) => prev.filter((item) => item._id !== cartId));
            }
          });
    } catch (error) {
      console.error(error?.data?.message);
    }
  }

  const deleteAll = async (userId) => {
    try {
      const response = await axios.delete(`http://localhost:4000/api/cart/deleteAll/${userId}`)
      setCartItems((prev) => prev.filter((item) => item.userId !== userId));
       toast.success(`cart has been cleared from your cart section`);
    } catch (error) {
      console.error(error?.data?.message);
    }
  }
  const clearCart = () => {
    return setCartItems([])
  }

  return (
    <CartContext.Provider value={{
      cartItems,
      addToCart,
      removeFromCart,
      deleteCart,
      getCartItem,
      clearCart,
      deleteAll
    }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);