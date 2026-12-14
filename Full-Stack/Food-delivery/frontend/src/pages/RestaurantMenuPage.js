
import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import { useCart } from "../components/CartContext";
import "./RestaurantMenuPage.css";

const RestaurantMenuPage = () => {
  const { restaurantName } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();

  // eslint-disable-next-line no-unused-vars
  const [restaurant, setRestaurant] = useState(null);
  const [menu, setMenu] = useState([]);

  const restaurantMap = {
    "pizza-hut": { restaurant_id: 2, name: "Pizza Hut" },
    "ming-yang": { restaurant_id: 3, name: "Ming Yang" },
    "sai-sagar": { restaurant_id: 4, name: "Sai Sagar" },
  };

  const imageMap = {
    "Margherita Pizza": "/pizza.jpg",
    "Veggie Supreme Pizza": "/veggies.jpg",
    "Masala Lemonade": "/lemonade.jpg",
    "Cheese Burst Pizza": "/cheese.jpg",
    "Cheese Bread": "/Bread.jpg",
    "Paneer Butter Masala": "/buttermasala.jpg",
    "Veg Biryani": "/biryani.jpg",
    "Manchurian Rice": "/Manchurian.jpg",
    "Fried Rice": "/Rice.jpg",
    "Paneer Tikka Appetizer": "/Paneer.jpg",
    "Mysore Masala Dosa": "/Dosa.jpg",
    "Hakka Noodles": "/noodles.jpg",
    "Manchurian Gravy": "/gravy.jpg",
    "Veg Manchow Soup": "/soup.jpg",
   "Chinese Seafood": "/Seafood.jpg"


  };

  const currentRestaurant = restaurantMap[restaurantName];

  // eslint-disable-next-line react-hooks/exhaustive-deps
  useEffect(() => {
    if (currentRestaurant) {
      setRestaurant(currentRestaurant);

      axios
        .get(`http://localhost:3000/api/restaurants/${currentRestaurant.restaurant_id}/menu`)
        .then((res) => {
          const menuWithImages = res.data.map((item) => ({
            ...item,
            image: imageMap[item.name] || "/placeholder.jpg",
          }));
          setMenu(menuWithImages);
        })
        .catch((err) => console.error("❌ Error loading menu:", err));
    }
  }, []);

  const handleAdd = (item) => {
    addToCart(item, currentRestaurant);
    navigate("/cart");
  };

  return (
    <div className="restaurant-menu-page">
      <h2 className="restaurant-title">
        Menu - {currentRestaurant?.name || restaurantName.replace("-", " ")}
      </h2>
      <div className="menu-items">
        {menu.length === 0 ? (
          <p>No items found for this restaurant.</p>
        ) : (
          menu.map((item) => (
            <div key={item.menu_id} className="menu-card">
              <img
                src={item.image}
                alt={item.name}
                style={{
                  width: "100%",
                  height: "150px",
                  objectFit: "cover",
                  borderRadius: "8px",
                }}
              />
              <h3>{item.name}</h3>
              <p>₹{item.price}</p>
              <button onClick={() => handleAdd(item)}>Add to Cart</button>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default RestaurantMenuPage;
