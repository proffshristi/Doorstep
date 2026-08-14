const express = require("express");
const router = express.Router();
const protect =require('../middleware/authMiddleware');
const admin = require('../middleware/adminMiddleware');

const {registerUser , loginUser , getUser } = require("../controller/authcontroller");


//protect=middleware , properly logged in or not 
router.post("/register" , registerUser);
router.post("/login" , loginUser);
router.get("/users" ,protect,admin, getUser);

module.exports = router;