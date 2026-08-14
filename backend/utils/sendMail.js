const nodemail = require("nodemailer");

const sendemail= async(to,subject,text)=>{
    try{
       const transporter=  nodemail.createTransport({
            service:"Gmail", 
            auth:{
                user: process.env.Email_User,
                pass:process.env.Email_Pass,
            }
        });
        const emailOptions= {
            from : process.env.Email_User,
            to,
            subject,
            text
        }
         
await transporter.sendMail(emailOptions);
    }
    catch(error){
console.error("Error in handling email" , error);
    }
} ;

module.exports = sendemail;