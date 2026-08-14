const Product = require('../model/Products');
const cloudinary = require('../config/cloudinary');
const { json } = require('node:stream/consumers');


const getProducts = async(req,res)=>{
    try{
        const products = await Product.find({});
        res.json(products);

    }
    catch(error){
        res.status(500).json({message:error.message});
    }
}

const getProductsById = async(req,res)=>{
   try{
     const product = await Product.findById(req.params.id);
     if(product)
    return res.json(product);

     else{
        return res.status(404).json({message:"product not found"});
     }
   }
   catch(error){
    res.status(500).json({message:error.message});
   }
}

const addProducts = async(req,res)=>{
    try{
        const {name , description , price , category , stock  } = req.body ;
         const imagesurl = [];

       if(req.file){
        const result = await cloudinary.uploader.upload(req.file.path);
        imagesurl.push(result.secure_url);
       }
       const product = new Product({
        name ,
        description ,
        price ,
        category ,
        stock ,
        imagesurl
       })

       const saveProduct  = await product.save();
        res.status(201).json(saveProduct);
      

    }
    catch(error){
        res.status(500).json({message:error.message});
    }
}


const updateProduct = async(req , res)=>{
    try{
        const {name , description , price , category , stock } = req.body;
        const product= await Product.findById(req.params.id);

        if(!product){
            return res.status(404).json({message: "product not found"});
        }

        product.name = name || product.name;//name=req.body se aaya ,  product.name = database se aaya
        product.description = description || product.description;
        product.price = price || product.price
        product.category = category || product.category
        product.stock = stock || product.stock;
        if(req.file){
            const result = await cloudinary.uploader.upload(req.file.path);
            product.imagesurl = [result.secure_url];
        }

        const updatedProduct = await product.save();
        res.status(200).json(updatedProduct)
    }
    catch(error){
        res.status(500).json({message : error.message});
    }
}

const  deleteProduct = async(req,res)=>{
    try{
    const productId = await Product.findById(req.params.id);
    if(productId){
     await productId.deleteOne();
     return res.status(200).json({message:"Product deleted successfully"})
    }
    else{
        return res.status(404).json({message:"product not found"});
    }
}
catch(error){
    res.status(500).json({message:error.message})
}
}


module.exports ={
    getProducts,
    addProducts,
    deleteProduct,
    updateProduct,
    getProductsById
}