const mongoose = require("mongoose");

const productSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,

    },
    description: {
        type: String,
        required: true,

    },
    price: {
        type: Number,
        required: true
    },
    category: {
        type: String,

    },
    stock: {
        type: Number,
        required: true
    },
    createdAt: {
        type: Date,
        required: true,
        default: Date.now
    }
    ,
    imagesurl: [{
        type: String,
        required: true
    }],
    reviews: {
        type: "Number", default: 0
    },
    rating: {
        type: Number, default: 0
    }

});

const Products = mongoose.model('Product', productSchema);
module.exports = Products;