const express = require("express");
const loginLimiter = require("../Middleware/LoginLimiter.js");
const {loginCustomer} = require("../Controllers/customerController.js");

const router = express.Router();

router.post("/login",loginLimiter,loginCustomer);

module.exports = router;