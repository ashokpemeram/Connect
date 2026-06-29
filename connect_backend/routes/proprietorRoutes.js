const express = require("express");
const loginLimiter = require("../Middleware/LoginLimiter.js");
const {Login, Register, getCustomers, addCustomer} = require("../Controllers/proprietorController.js")

const router = express.Router();

router.post("/register",Register);
router.post("/login", loginLimiter, Login);
router.get("/customers/:networkId", getCustomers);
router.post("/add-customer", addCustomer);

module.exports = router;