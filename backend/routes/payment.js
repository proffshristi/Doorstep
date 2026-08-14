const express = require("express");
const protect = require("../middleware/authMiddleware");
const { createdOder , verifyPayment } = require('../controller/paymentController')

const router = express.Router();

//only signed-in users can create or verify a payment
router.post('/order' , protect , createdOder);
router.post("/verify" , protect , verifyPayment);

module.exports = router;
