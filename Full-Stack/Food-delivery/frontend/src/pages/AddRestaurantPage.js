import React from "react";
import RestaurantForm from "../components/RestaurantForm";
import axios from "axios";

const AddRestaurantPage = () => {
  const handleSubmit = (data) => {
    axios.post("http://localhost:3000/api/restaurants/add", data, {
      headers: { Authorization: `Bearer ${localStorage.getItem("token")}` }
    });
  };

  return (
    <div className="p-4">
      <h2 className="text-xl font-bold mb-4">Add Restaurant</h2>
      <RestaurantForm onSubmit={handleSubmit} />
    </div>
  );
};

export default AddRestaurantPage;