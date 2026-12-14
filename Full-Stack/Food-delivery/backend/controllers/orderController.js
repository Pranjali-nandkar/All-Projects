const orderModel = require("../models/orderModel");

const getOrders = (req, res) => {
  const orderMap = new Map();

  orderModel.getOrders(req.userId, (err, results) => {
    if (err) return res.status(500).json({ message: "Error occurred", error: err });

    if (results.length === 0) {
      return res.status(404).json({ message: "No orders found" });
    }

    results.forEach((entry) => {
      const {
        order_id, date, price, restaurant_name,
        item_name, item_price, fname, lname, address,
      } = entry;

      if (!orderMap.has(order_id)) {
        orderMap.set(order_id, {
          order_id,
          date,
          price,
          restaurant_name,
          status: "successful", // force status
          customer: `${fname} ${lname}`,
          address,
          items: [],
        });
      }

      orderMap.get(order_id).items.push({
        item_name,
        item_price,
      });
    });

    const formatted = Array.from(orderMap.values())
      .sort((a, b) => a.order_id - b.order_id)
      .map((order, index) => ({
        ...order,
        display_id: index + 1,
      }));

    return res.status(200).json(formatted);
  });
};

module.exports = { getOrders };
