const Order = require("../model/Order");
const Oder = require("../model/Order");
const sendemail = require("../utils/sendMail");


//create new ORDER 

const createOrder = async (req, res) => {

   try {
      const { items, totalAmount, address, paymentId } = req.body
      if (!items) {
         res.status(400).json({ message: "Please enter the number of items" })
      }
      else if (!totalAmount || !paymentId) {
         res.status(400).json({ message: "Invalid order data " })
      }
      else if (!address) {
         res.status(400).json({ message: "enter correct data " })
      }
      else {
         const order = new Order({
            user: req.user._id,
            products: items.map(i => ({
               productID: i.productID,
               quantity: i.quantity,
               price: i.price
            })),
            totalAmount,
            address,
            paymentId
         });
         await order.save();
         const message = `Congratulations !! you have successfully placed the order . Your Order Id is : ${order._id} `;
         await sendemail(req.user.email, "Successfully Odered!!", message);
         res.status(200).json({ message: "oder created successfully ", order })
      }

   }
   catch (error) {
      res.status(500).json({ message: error.message });
   }
}

const myorder = async (req, res) => {
   try {
      const orders = await Order.find({ user: req.user._id }).populate('products.productID', 'name  price');
      res.json(orders);


   }
   catch (error) {
      res.status(500).json({ message: error.message })
   }
}

const getOrders = async (req, res) => {
   try {
      const order = await Order.find({}).populate('user', 'id name')
      res.json(order);
   }
   catch (error) {
      res.json(500).json({ message: error.message });
   }
}

const updateOrderStatus = async(req,res) =>{
try{
   const { status } = req.body;
   const order = await Order.findById(req.params.id);
if(order){
   order.status= status;
   await order.save();
   res.json("status updated successfully ")
}
else{
   res.json(404).json({message:"Order not found"});
}
}
catch(error){
 res.status(500).json({message:error.message});
}
}

module.exports = { myorder , createOrder , getOrders ,updateOrderStatus};

