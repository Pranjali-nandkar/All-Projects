// frontend/src/pages/MenuPage.js
import React from "react";
import { useNavigate } from "react-router-dom";
import "./MenuPage.css";

const MenuPage = () => {
  const navigate = useNavigate();

  return (
    <div className="menu-page">
      <h2 className="menu-heading">Choose Your Restaurant</h2>
      <div className="cards-container">
        <div className="menu-card">
          <img
            src="/pizzahut.jpg"
            alt="Pizza Hut"
            style={{ width: "100%", borderRadius: "10px" }}
          />
          <h3>Pizza Hut</h3>
          <p>Hot and cheesy pizzas</p>
          <p className="price">₹100 - ₹1000</p>
          <button onClick={() => navigate("/menu/pizza-hut")}>Menu</button>
        </div>

        <div className="menu-card">
          <img
            src="/saisagar.jpg"
            alt="Sai Sagar Hotel"
            style={{ width: "100%", borderRadius: "10px" }}
          />
          <h3>Sai Sagar</h3>
          <p>Pure veg Indian delights</p>
          <p className="price">₹150 - ₹800</p>
          <button onClick={() => navigate("/menu/sai-sagar")}>Menu</button>
        </div>

        <div className="menu-card">
          <img
            src="/chinese.jpg"
            alt="Ming Yang"
            style={{ width: "100%", borderRadius: "10px" }}
          />
          <h3>Ming Yang</h3>
          <p>Spicy Chinese combos</p>
          <p className="price">₹100 - ₹700</p>
          <button onClick={() => navigate("/menu/ming-yang")}>Menu</button>
        </div>
      </div>
    </div>
  );
};

export default MenuPage;
