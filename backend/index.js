const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const connectDB = require("./config/db");//importing the database
const router = require("./routes/auth");
const productRouter = require("./routes/products");
const orderRouter = require("./routes/order");
const paymentRouter = require("./routes/payment");
const analyticsRouter = require("./routes/analytics");


dotenv.config();//require the config file of env .
connectDB();//using the databse 
const app = express();
app.use(cors(
    {
        origin:['http://localhoast:3000' , 'http://127.0.0.3000' , process.env.FRONTEND_URL],
        
        credentials:true
    }
));
app.use(express.json());
app.use(express.urlencoded({extended: true}));


app.get("/" , (req,res)=>{
res.send("backend is working!!");
})

app.use("/api/auth" , router);
app.use("/api/product" , productRouter);
 app.use("/api/payment" , paymentRouter);
 app.use("/api/order" , orderRouter);
 app.use("/api/analytics" , analyticsRouter);

//server in production 

if(process.env.NODE_ENV === 'production'){
    app.use(express.static(path.join(_dirname, '../frontend/my-app/build')))

    app.get("*" , (req,res)=>{
        res.sendFile(path.resolve(-diename , '../fromtend/my-app/build/index.html' ))
    })

}
else{
    app.get('/' , (req,res)=>{
        res.send("App is running in deployemnt mode");
        
    })
}



const PORT = process.env.PORT||5001; 
app.listen(PORT , ()=>{
    console.log(`PORT is listening ${PORT} !!`);
})