const express = require("express");
const path = require("path");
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
        //in monolith mode the frontend is served from this same origin ,
        //so cors only matters for local development
        origin:['http://localhost:3000' , 'http://127.0.0.1:3000' , process.env.FRONTEND_URL].filter(Boolean),
        
        credentials:true
    }
));
app.use(express.json());
app.use(express.urlencoded({extended: true}));


//health check for uptime monitoring .
//NOT on "/" — in production that path must fall through to the react app .
app.get("/api/health" , (req,res)=>{
    res.json({ status: "ok" });
})

app.use("/api/auth" , router);
app.use("/api/product" , productRouter);
 app.use("/api/payment" , paymentRouter);
 app.use("/api/order" , orderRouter);
 app.use("/api/analytics" , analyticsRouter);

//server in production 

if(process.env.NODE_ENV === 'production'){
    const buildPath = path.join(__dirname , '../frontend/my-app/build');

    //serve the compiled react app
    app.use(express.static(buildPath));

    //anything that did not match an /api route above is a client-side route ,
    //so hand it index.html and let react router take over .
    //(express 5 rejects app.get("*") , a plain middleware does the same job)
    app.use((req , res)=>{
        res.sendFile(path.join(buildPath , 'index.html'));
    });

}
else{
    //in development the react dev server serves the ui on :3000 ,
    //so this only ever shows if you open the api port directly
    app.get('/' , (req,res)=>{
        res.send("Doorstep API is running in development mode");
    })
}



const PORT = process.env.PORT||5001; 
app.listen(PORT , ()=>{
    console.log(`PORT is listening ${PORT} !!`);
})