const express = require("express");
const {getCustomers} = require("../Controllers/adminController.js");

const router = express.Router();

router.get("/customers/:page/:limit",getCustomers);

module.exports = router;

