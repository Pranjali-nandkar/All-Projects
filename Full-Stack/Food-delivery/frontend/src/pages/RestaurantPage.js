import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import MenuItem from "../components/MenuItem";
import axios from "axios";

const RestaurantPage = () => {
  const { id } = useParams();
  const [menu, setMenu] = useState([]);

  useEffect(() => {
    axios.get(`http://localhost:3000/api/restaurants/${id}/menu`)
      .then(res => setMenu(res.data))
      .catch(() => setMenu([]));
  }, [id]);

  return (
    <div className="p-4">
      <h2 className="text-xl font-bold mb-4">Menu</h2>
      {menu.map(item => (
        <MenuItem key={item.menu_id} name={item.name} price={item.price} />
      ))}
    </div>
  );
};

export default RestaurantPage;