const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
    name : {
        type:"string" , 
        required:true
    },
    email:{
        type:"string",
        required: true,
        unique:true
    },
    password : {
       type:"string" , 
       required: true,
        
    },
    role : {
        type:"string", 
        enum : ['user' , 'admin'], 
        required : true,
        default : 'user'
    },
    verified: {
        type:"boolean" , 
        default:false
    }


})


module.exports = mongoose.model("user" , userSchema);