const express = require("express");
const protect = require("../middleware/authMiddleware")
const admin = require("../middleware/adminMiddleware");
const {processPayment , getpaymentStatus} = require("../controller/paymentController");
const {getadminStats} = require("../controller/analyticsController")

const router = express.Router();

router.get("/" , protect , admin ,  getadminStats)

module.exports = router;