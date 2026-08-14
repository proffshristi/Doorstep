const express = require("express");

const protect =require('../middleware/authMiddleware');
const admin = require('../middleware/adminMiddleware');
const { getProducts , getProductsById , addProducts , updateProduct , deleteProduct} = require('../controller/productController')
const multer = require('multer')//helps in uploading file form desktop basically picks file from form data and uploads it . 
const upload = multer({dest:'upload/'});

const router = express.Router();

router.route('/').get(getProducts).post(protect , admin ,upload.single('image') ,addProducts)
router.route('/:id').get(getProductsById).put(protect , admin , updateProduct).delete(protect , admin , deleteProduct)

module.exports = router;