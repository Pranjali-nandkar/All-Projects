const express = require("express");
const router = express.Router();
const userController = require("../controllers/userController");

router.post("/login", userController.userLogin);
router.post("/register", userController.userRegister);

router.get("/", userController.userProfile);
router.put("/", userController.updateUserProfile);
router.put("/balance", userController.updateBalance);
router.delete("/", userController.deleteProfile);

module.exports = router;
