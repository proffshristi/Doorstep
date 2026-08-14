import React, { useState , useEffect } from "react";
import { Link } from "react-router-dom";
import ProductCard from "../components/ProductCard"
const Home = () => {
    const [products , setProducts] = useState([]);
    const[loading , setLoading] = useState(true);

    useEffect(()=>{
        const fetchProduct = async ()=>{
            try{
                const res = await fetch('/api/product');
                if(!res.ok) throw new Error(`Request failed: ${res.status}`);
                const data = await res.json();
                setProducts(Array.isArray(data) ? data.slice(0,4) : []);

            }catch(error){
                console.error(error);

            }
            finally{
                setLoading(false);

            }

        };
        fetchProduct() ;
    } , [])
    return (
        <div className="Home">
            <section className="hero">
                <span className="hero-badge">Free delivery over ₹999</span>
                <h1>Welcome to Doorstep</h1>
                <p>Discover the best products at unbeatable prices.</p>
                <div className="hero-actions">
                    <Link to ="/shop" className="btn">Start shopping</Link>
                    <Link to ="/shipping" className="btn-outline">Delivery &amp; returns</Link>
                </div>
            </section>

            <section className="section">
                <div className="section-head">
                    <h2 className="section-title">Featured Products</h2>
                    <Link to="/shop" className="section-link">View all →</Link>
                </div>

             {loading?(<div className="spinner" />) : (<div className="product-grid">
                {products.map((product)=>(
                    <ProductCard key = {product._id} product={product}></ProductCard>
                ))}
             </div> )}
            </section>
        </div>
    )
}

export default Home;