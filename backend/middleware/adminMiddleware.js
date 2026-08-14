const admin = (req,res,next)=>{
    if(req.user && req.user.role==="admin"){
       return next();
    }
    else{
        res.status(400).json({message: "Permission denied , requested admin role"});
    }
}

module.exports = admin;