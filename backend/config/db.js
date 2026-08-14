const mongoose = require("mongoose");
const connectDB = async () => {
    try {
        const connect = await mongoose.connect(process.env.MONGO_URI);
        console.log("DB is connected successfully !!");
    }
    catch (error) {
        console.error("Error in connecting database", error.message);
        process.exit(1);

    }
};

module.exports = connectDB;