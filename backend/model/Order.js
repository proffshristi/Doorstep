const mongoose = require("mongoose");
const Products = require("./Products");

const orderSchema = new mongoose.Schema({

    user:{
        type: mongoose.Schema.Types.ObjectId , ref:'user' , required:true
    },
    products : [{
        productID:{type:mongoose.Schema.Types.ObjectId , ref:'Product' , required:true} , 
        quantity : {type:Number , min:1},
        price:{type:Number , required:true}

    }],
    totalAmount : {
        type:Number, 
        required:true
    }, 
    address:{
      name : {type :String , required:true},
      street: {type:String ,required :true},
      city : {type:String , required:true},
      postalCode: {type :Number , required:true},
      country: {type :String ,required:true}
    },
    paymentId :{
    type :String 
    },
    status:{ type : String , enum:["pending" , "shipped" , "delivered" ] , default:"pending"},
},
{timestamps: true});

const Order = mongoose.model("Order" , orderSchema )
module.exports = Order;