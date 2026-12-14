const express = require('express');
const cors = require('cors');
const app = express();
const port = 3000;

// ✅ Enable CORS for frontend (localhost:3001)
app.use(cors({
  origin: 'http://localhost:3001',
  credentials: true
}));

// ✅ Parse incoming JSON
app.use(express.json());

// ✅ Mount auth routes (login/register)
const userAuthRoutes = require('./routes/userAuthRoutes');
app.use('/api/auth', userAuthRoutes);



// ✅ (Optional) Mount user profile routes (if needed)
const userRoutes = require('./routes/userRoutes');
app.use('/api/user', userRoutes);

// ✅ (Optional) Mount restaurant and order routes
const restaurantRoutes = require('./routes/restaurantRoutes');
app.use('/api/restaurants', restaurantRoutes);

const orderRoutes = require('./routes/orderRoutes');
app.use("/api/orders", require("./routes/orderRoutes"));


// ✅ Sample base route
app.get('/', (req, res) => {
  res.send('Food Delivery Backend');
});

// ✅ Start server
app.listen(port, () => {
  console.log(`✅ Server running at http://localhost:${port}`);
});
