import axios from "axios";
import RestaurantCard from "../components/RestaurantCard";
import React, { useEffect, useState } from "react";
import MenuPage from "./MenuPage";
import "./HomePage.css";

const HomePage = () => {
  const [restaurants, setRestaurants] = useState([]);

  useEffect(() => {
    axios
      .get("http://localhost:3000/api/restaurants")
      .then((res) => setRestaurants(res.data))
      .catch((err) => {
        console.error("Error fetching restaurants:", err);
        setRestaurants([]);
      });
  }, []);

  return (
    <div className="homepage-container">
      <div className="menu-title">
        <h2>CHECK OUT MENU</h2>
        
      </div>

      <MenuPage />

      
      <div className="restaurant-list">
        {restaurants.map((rest) => (
          <RestaurantCard key={rest.restaurant_id} {...rest} />
        ))}
      </div>
    </div>
  );
};

export default HomePage;
