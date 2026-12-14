import React from "react";
import { useCart } from "../components/CartContext";
import axios from "axios";
import "./CartPage.css";

const CartPage = () => {
  const { cart, updateQuantity, removeFromCart, clearCart } = useCart();

  const calculateTotal = () => {
    return cart.reduce((total, group) => {
      const groupTotal = group.items.reduce((sum, item) => {
        const price = Number(item?.price);
        return sum + (isNaN(price) ? 0 : price * item.quantity);
      }, 0);
      return total + groupTotal;
    }, 0);
  };

  const handleCheckout = async () => {
    const token = localStorage.getItem("token");

    try {
      for (const group of cart) {
        const menuIds = group.items.flatMap((item) =>
          Array(item.quantity).fill(item.menu_id)
        );

        console.log("📦 Sending menuIds:", menuIds);

        if (!Array.isArray(menuIds) || menuIds.length === 0 || !menuIds.every(Number.isInteger)) {
          alert("❌ Invalid items in cart. Cannot proceed.");
          return;
        }

        // ✅ Final FIX: stringify array manually
        await axios.post(
          `http://localhost:3000/api/restaurants/${group.restaurant_id}/order`,
          JSON.stringify(menuIds),
          {
            headers: {
              Authorization: `Bearer ${token}`,
              "Content-Type": "application/json",
            },
          }
        );
      }

      alert("✅ Order(s) placed successfully!");
      clearCart();
      window.location.href = "/orders";
    } catch (err) {
      console.error("❌ Order error:", err);
      alert("Order failed: " + (err.response?.data?.message || err.message));
    }
  };

  return (
    <div className="cart-page">
      <h2>🛒 Your Cart</h2>

      {cart.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <>
          {cart.map((group, i) => (
            <div key={i} className="restaurant-cart">
              <h3>🍽️ {group.restaurant_name}</h3>
              <ul>
                {group.items.map((item, j) => {
                  const itemPrice = Number(item?.price);
                  const validPrice = !isNaN(itemPrice)
                    ? itemPrice.toFixed(2)
                    : "0.00";
                  const subtotal = !isNaN(itemPrice)
                    ? (itemPrice * item.quantity).toFixed(2)
                    : "0.00";

                  return (
                    <li key={j} className="cart-item">
                      {item.image && (
                        <img
                          src={item.image}
                          alt={item.name}
                          width="60"
                          height="60"
                        />
                      )}
                      <div>
                        <strong>{item.name}</strong> - ₹{validPrice} ×{" "}
                        <input
                          type="number"
                          min="1"
                          value={item.quantity}
                          onChange={(e) =>
                            updateQuantity(
                              group.restaurant_id,
                              item.menu_id,
                              parseInt(e.target.value)
                            )
                          }
                          style={{ width: "40px" }}
                        />
                        = ₹{subtotal}
                        <br />
                        <button
                          onClick={() =>
                            removeFromCart(group.restaurant_id, item.menu_id)
                          }
                          style={{ marginTop: "5px" }}
                        >
                          ❌ Remove
                        </button>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
          <div style={{ marginTop: "20px", fontWeight: "bold" }}>
            🧾 Total: ₹{calculateTotal().toFixed(2)}
          </div>
          <button
            onClick={handleCheckout}
            className="checkout-btn"
            style={{ marginTop: "15px" }}
          >
            ✅ Proceed to Payment
          </button>
        </>
      )}
    </div>
  );
};

export default CartPage;
