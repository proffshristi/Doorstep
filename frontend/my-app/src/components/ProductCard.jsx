import React from "react";
import { Link } from "react-router-dom";
import "../styles/product.css"

const ProductCard = ({product})=>{

    /* imagesurl is an array in the schema — take the first image */
    const image = Array.isArray(product.imagesurl)
        ? product.imagesurl[0]
        : product.imagesurl;

    return(
        <div className="product-card">
            <Link to={`/product/${product._id}`} className="product-image-link">
                <img src={image} alt={product.name} className="product-image" />
            </Link>
            <div className="product-info">
                <h3 className="product-name">{product.name}</h3>
                <h3 className="product-price">₹{product.price?.toFixed(2)}</h3>
                <Link to={`/product/${product._id}`} className="view-details-button">View details</Link>
            </div>
        </div>
    )
}

export default ProductCard
