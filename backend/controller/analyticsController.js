const Order = require("../model/Order")
const Product = require("../model/Products")
const User = require("../model/user")

const getadminStats = async(req,res)=>{
    try{
        const totalUsers = await User.countDocuments({role:'user'});
        const totalProduct = await Product.countDocuments({});
        const totalOrder = await Order.countDocuments({});
        const order = await  Order.find();

        const totalRevenue = order.reduce((acc,order)=> acc+order.totalAmount , 0)

        res.json({
            totalOrder,
            totalProduct,
            totalUsers,
            totalRevenue
        })

    }
    catch(error){
        res.status(500).json({message: error.message})
    }
}

module.exports={getadminStats}