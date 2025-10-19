import { createContext, useContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { dummyProducts } from "../assets/assets";
import toast from "react-hot-toast";

export const AppContext = createContext();

export const AppContextProvider = ({ children }) => {
  //const currency = import.meta.env.VITE_CURRENCY || "₦";
  const currency = "₦";
  const navigate = useNavigate();

  const [user, setUser] = useState(null);
  const [isSeller, setIsSeller] = useState(false);
  const [showUserLogin, setShowUserLogin] = useState(false);
  const [products, setProducts] = useState([]);
  const [cartItems, setCartItems] = useState({});
  const [searchQuery, setSearchQuery] = useState("");

  // Fetch All Products
  const fetchProducts = async () => {
    setProducts(dummyProducts);
  };

  // ✅ Add Product to Cart
  const addToCart = (itemId) => {
    const id = itemId.toString();
    const updatedCart = { ...cartItems };

    updatedCart[id] = (updatedCart[id] || 0) + 1;
    setCartItems(updatedCart);
    toast.success("Added to Cart");
  };

  // ✅ Update Cart Item Quantity
  const updateCartItem = (itemId, quantity) => {
    const id = itemId.toString();
    const updatedCart = { ...cartItems };
    updatedCart[id] = quantity;
    setCartItems(updatedCart);
    toast.success("Cart Updated");
  };

  // ✅ Remove Product from Cart
  const removeFromCart = (itemId) => {
    const id = itemId.toString();
    const updatedCart = { ...cartItems };

    if (updatedCart[id]) {
      updatedCart[id] -= 1;
      if (updatedCart[id] <= 0) {
        delete updatedCart[id];
      }
      setCartItems(updatedCart);
      toast.success("Removed from Cart");
    }
  };

  // ✅ Get Cart Item Count
  const getCartCount = () => {
    return Object.values(cartItems).reduce((acc, qty) => acc + qty, 0);
  };

  // ✅ Get Cart Total Amount
  const getCartAmount = () => {
    let totalAmount = 0;
    for (const id in cartItems) {
      const itemInfo = products.find(
        (product) => product._id === id || product._id.toString() === id
      );
      if (itemInfo && cartItems[id] > 0) {
        totalAmount += itemInfo.offerPrice * cartItems[id];
      }
    }
    return Math.floor(totalAmount * 100) / 100;
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const value = {
    navigate,
    user,
    setUser,
    isSeller,
    setIsSeller,
    showUserLogin,
    setShowUserLogin,
    products,
    currency,
    addToCart,
    updateCartItem,
    removeFromCart,
    cartItems,
    getCartAmount,
    getCartCount,
    searchQuery,
    setSearchQuery,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

export const useAppContext = () => useContext(AppContext);
