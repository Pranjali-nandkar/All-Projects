const db = require("../config/db");

const getOrders = (userId, callback) => {
  const sql = `
    SELECT 
      o.order_id, o.date, o.price, o.status,
      r.name AS restaurant_name,
      u.fname, u.lname, u.address,
      m.name AS item_name, m.price AS item_price
    FROM orders o
    JOIN restaurants r ON o.restaurant_id = r.restaurant_id
    JOIN users u ON o.user_id = u.user_id
    JOIN order_menus om ON o.order_id = om.order_id
    JOIN menus m ON om.menu_id = m.menu_id
    WHERE o.user_id = ?
    ORDER BY o.order_id DESC
  `;
  db.query(sql, [userId], callback);
};

module.exports = { getOrders };
