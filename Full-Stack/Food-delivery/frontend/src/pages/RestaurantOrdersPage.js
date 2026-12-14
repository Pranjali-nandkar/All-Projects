import React, { useEffect, useState } from "react";
import RestaurantOrders from "../components/RestaurantOrders";
import axios from "axios";

const RestaurantOrdersPage = () => {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:3000/api/restaurants/orders", {
      headers: { Authorization: `Bearer ${localStorage.getItem("token")}` }
    })
      .then(res => setOrders(res.data))
      .catch(() => setOrders([]));
  }, []);

  return (
    <div className="p-4">
      <h2 className="text-xl font-bold mb-4">Customer Orders</h2>
      <RestaurantOrders orders={orders} />
    </div>
  );
};

export default RestaurantOrdersPage;