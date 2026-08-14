const user =require("../model/user");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const sendemail = require("../utils/sendMail");

const gentoken = (id)=>{
    return jwt.sign({id} , process.env.JWT_SECRET , {expiresIn : "30d"});
}
//register new user 
const registerUser = async(req , res) =>{
    const {name , email , password} = req.body;
    try{
        const exsistingUser = await user.findOne({email});
        if(exsistingUser){
            return res.status(400).json({message: "The user already exsist!!"});
        }
        else{
            const salt = await bcrypt.genSalt(10);
            const hashpass = await bcrypt.hash(password , salt);
            const newUser =  await user.create({name , email , password:hashpass});
            if(newUser){
                const otp = Math.floor(1000+Math.random()*9000).toString();
                const message = `welcome to Doorstep ${name} , Your Otp is ${otp}`;

                await sendemail(email ,"doorstep OTP" ,  message);
                res.status(200).json({
                    _id:newUser._id,
                    name: newUser.name,
                    email:newUser.email,
                    role:newUser.role,
                    token:gentoken(newUser._id)


                });
            }

            else{
                res.status(400).json({message:"invalid credentials"});
            }
           // res.status(201).json({massage: "User had registered successfully!!"});
        }
    }
    catch(error){
        res.status(500).json({message: error.message})
    }
} 


//login exsisting user 

const loginUser = async(req , res) =>{
    const {email , password} = req.body;

    try{
        const newuser = await  user.findOne({email});
        if(newuser && (await bcrypt.compare(password , newuser.password))){
            return res.json({
                _id : newuser._id,
                name : newuser.name,
                email : newuser.email,
                role : newuser.role,
                token:gentoken(newuser._id)

            })
        }
        else{
            return res.status(400).json({message : "invalid credentials"});
        }

    }
    catch(error){
      res.status(500).json({message : error.message});
    }

}
//get user

const getUser = async(req,res)=>{
    try{
        const users = await user.findOne({}).select('-password');
        res.json(users);

    }
    catch(error){
        res.status(500).json({message: error.message});
    }
}

module.exports = {
    getUser,loginUser,registerUser
}