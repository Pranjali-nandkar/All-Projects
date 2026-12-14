import React from "react";

const RestaurantCard = ({ name, description, image }) => (
  <div className="border rounded-lg p-4 shadow mb-4">
    <img
      src={image || "https://via.placeholder.com/300x200"}
      alt={name}
      className="w-full h-48 object-cover rounded"
    />
    <h2 className="text-xl font-semibold mt-2">{name}</h2>
    <p className="text-sm text-gray-600">{description}</p>
  </div>
);

export default RestaurantCard;
