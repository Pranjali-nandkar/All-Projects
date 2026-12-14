const user = require("../models/userModel");
const bcrypt = require("bcrypt");
const emailvalidator = require("email-validator");
const jwt = require("../config/jwt");
require("dotenv").config();

const userRegister = (req, res) => {
  const { fname, lname, email, password, user_type, address } = req.body;

  if (!fname || !lname || !email || !password || !address) {
    return res.status(400).json({ message: "Please fill in all fields" });
  }

  console.log("📥 Incoming registration data:", req.body);

  if (!emailvalidator.validate(email)) {
    return res.status(400).json({ message: "Invalid email" });
  }

  bcrypt.hash(password, 10, (err, hash) => {
    if (err) {
      console.error("❌ Error hashing password:", err);
      return res.status(500).json({ message: "Error hashing password" });
    }

    user.add(fname, lname, email, hash, user_type || 0, address, (err, results) => {
      if (err) {
        console.error("❌ Registration DB error:", err); // Detailed log here
        if (err.errno === 1062) {
          return res.status(400).json({ message: "Email already registered" });
        }
        return res.status(500).json({ message: "Error occurred" });
      }

      return res.status(200).json({ message: "Registration successful" });
    });
  });
};

const userLogin = (req, res) => {
  const { email, password } = req.body;

  if (!emailvalidator.validate(email) || !password) {
    return res.status(401).json({ message: "Invalid credentials" });
  }

  user.getByEmail(email, (err, results) => {
    if (err) return res.status(500).json({ message: "Error occurred" });
    if (results.length === 0) return res.status(401).json({ message: "Invalid credentials" });

    bcrypt.compare(password, results[0].password.toString(), (err, result) => {
      if (err) return res.status(500).json({ message: "Error occurred" });
      if (!result) return res.status(401).json({ message: "Invalid credentials" });

      const token = jwt.generateToken(results[0].user_id, results[0].user_type);
      return res.status(200).json({ message: "Login successful", token });
    });
  });
};

const userProfile = (req, res) => {
  user.getById(req.userId, (err, results) => {
    if (err) return res.status(500).json({ message: "Error occurred" });

    if (results.length === 0) {
      return res.status(400).json({ message: "No user data was found for that user id" });
    }

    delete results[0].user_id;
    delete results[0].password;

    res.json(results[0]);
  });
};

// Delete user profile
const deleteProfile = (req, res) => {
  user.deleteById(req.userId, (err, results) => {
    if (err) return res.status(500).json({ message: "Error occurred" });

    if (results.affectedRows === 1) {
      return res.json({ message: "User deleted" });
    } else {
      return res.status(400).json({ message: "Unable to delete user" });
    }
  });
};

// ✅ Update user profile
const updateUserProfile = async (req, res) => {
  const userId = req.userId;
  const { fname, lname, email, password, address } = req.body;

  if (email && !emailvalidator.validate(email)) {
    return res.status(400).json({ message: "Invalid email" });
  }

  if (password && password.length < 1) {
    return res.status(400).json({ message: "Password too short" });
  }

  try {
    let hashedPassword = null;
    if (password) {
      hashedPassword = await bcrypt.hash(password, 10);
    }

    const updateFields = {
      fname,
      lname,
      address,
      ...(email && { email }),
      ...(hashedPassword && { password: hashedPassword }),
    };

    const result = await user.updateUserById(userId, updateFields);

    if (result.changedRows === 1) {
      return res.json({ message: "Profile updated" });
    } else if (result.changedRows === 0 && result.affectedRows === 1) {
      return res.json({ message: "Everything up to date" });
    } else {
      return res.status(400).json({ message: "Unable to update profile" });
    }
  } catch (err) {
    if (err.errno === 1062) {
      return res.status(500).json({ message: "Email address is already in use" });
    }

    console.error("❌ Update error:", err);
    return res.status(500).json({ message: "Error occurred" });
  }
};

const updateBalance = (req, res) => {
  // Extract balance value from the request body
  const { balance } = req.body;

  // Check if the balance value is a number
  if (typeof balance != "number") {
    // If not, respond with a 400 status code and error message
    return res.status(400).json({ message: "Not a number" });
  }

  // Prepare the data object to be passed to the user model
  const data = {
    balance: balance,
    userId: req.userId,
  };

  // Function to update a user's balance
  user.updateBalance(data, (err, results) => {
    if (err) {
      console.log(err);
      return res.status(500).json({
        message: "Error occured",
      });
    }

    // If one row has been changed, the balance was successfully updated
    if (results.changedRows === 1) {
      return res.json({ message: "Balance updated" });
    }
    // If no rows were changed but one row was affected, the balance was already up-to-date
    else if (results.changedRows === 0 && results.affectedRows === 1) {
      return res.json({ message: "Everything up to date" });
    }
    // In any other case, respond with a 400 status code and an error message
    else {
      res.status(400).json({
        message: "Unable to add balance",
      });
    }
  });
};

module.exports = {
  userLogin,
  userRegister,
  userProfile,
  updateUserProfile,
  updateBalance,
  deleteProfile,
};
