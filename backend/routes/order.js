const express = require("express");
const protect = require("../middleware/authMiddleware");
const admin = require("../middleware/adminMiddleware")

const {createOrder , getOrders , myorder , updateOrderStatus} = require("../controller/orderController");

const router = express.Router();

router.route('/').post(protect , createOrder).get(protect , admin ,getOrders )
router.route('/myorder').get(protect , myorder)
router.route('/:id/status').put(protect , admin , updateOrderStatus)


module.exports=router;