import { createContext, useState, useContext } from "react";

const CartContext = createContext([]);

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState([]);

  const addToCart = (product, quantity) => {
    // Tìm sản phẩm trong giỏ hàng với cùng product_id
    const existingProduct = cart.find((item) => item.product.id === product.id);

    if (existingProduct) {
      // Nếu sản phẩm đã có trong giỏ hàng, tăng số lượng lên 1
      const updatedCart = cart.map((item) =>
        item.product.id === product.id
          ? { ...item, qty: parseInt(item.qty) + parseInt(quantity) }
          : item
      );
      setCart(updatedCart);
      localStorage.setItem("cart", JSON.stringify(updatedCart));
    } else {
      // Nếu sản phẩm chưa có trong giỏ hàng, thêm sản phẩm mới
      setCart([...cart, { product, qty: quantity }]);
      localStorage.setItem(
        "cart",
        JSON.stringify([...cart, { product, qty: quantity }])
      );
    }
  };
  const removeFromCart = (productId) => {
    const updatedCart = cart.filter((item) => item.product.id !== productId);
    setCart(updatedCart);
    localStorage.setItem("cart", JSON.stringify(updatedCart));
  };
  const removeAllFromCart = () => {
    const updateCart = [];
    setCart(updateCart);
    localStorage.setItem("cart", JSON.stringify(updateCart));
  };
  const updateCart = (productId, quantity) => {
    if(quantity > 0) {
        const updatedCart = cart.map((item) =>
            item.product.id === productId ? { ...item, qty: quantity } : item
          );
          setCart(updatedCart);
          localStorage.setItem("cart", JSON.stringify(updatedCart));
    } 
  };

  console.log(cart);
  return (
    <CartContext.Provider
      value={{ cart, addToCart, removeFromCart, removeAllFromCart , updateCart }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);
