import React, { useState, useEffect } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { addToCart } from "../redux/cartSlice";

/* Page-local styles, same pattern as the other pages. */
const styles = `
.pd-page {
    max-width: 1150px;
    margin: 0 auto;
    padding: 40px 32px 88px;
}

.pd-back {
    display: inline-block;
    margin-bottom: 28px;
    font-size: 14px;
    color: var(--color-muted);
    text-decoration: none;
}

.pd-back:hover {
    color: #fff;
}

/* two columns: image left, details right */
.pd-layout {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 56px;
    align-items: start;
}

/* ---- left: images ---- */
.pd-gallery {
    position: sticky;
    top: 100px;
}

.pd-main-image {
    width: 100%;
    aspect-ratio: 1 / 1;
    object-fit: cover;
    background-color: var(--color-bg-alt);
    border: 1px solid var(--color-border);
    border-radius: 12px;
    display: block;
}

.pd-thumbs {
    display: flex;
    flex-wrap: wrap;
    gap: 12px;
    margin-top: 14px;
}

.pd-thumbs button {
    width: 68px;
    height: 68px;
    padding: 0;
    background: none;
    border: 1px solid var(--color-border);
    border-radius: 8px;
    overflow: hidden;
    cursor: pointer;
    transition: border-color 0.2s;
}

.pd-thumbs button.is-active,
.pd-thumbs button:hover {
    border-color: #fff;
}

.pd-thumbs img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
}

/* ---- right: details ---- */
.pd-category {
    font-size: 13px;
    text-transform: uppercase;
    letter-spacing: 0.08em;
    color: var(--color-muted);
    margin: 0 0 10px;
}

.pd-title {
    font-size: clamp(28px, 4vw, 40px);
    font-weight: 700;
    letter-spacing: -0.02em;
    line-height: 1.2;
    margin: 0 0 14px;
    color: #fff;
}

.pd-rating {
    display: flex;
    align-items: center;
    gap: 8px;
    margin-bottom: 20px;
    font-size: 14px;
    color: var(--color-muted);
}

.pd-stars {
    color: var(--color-accent);
    letter-spacing: 2px;
}

.pd-price {
    font-size: 34px;
    font-weight: 700;
    color: #fff;
    margin: 0 0 6px;
}

.pd-tax-note {
    font-size: 13px;
    color: var(--color-muted);
    margin: 0 0 24px;
}

.pd-stock {
    display: inline-block;
    padding: 5px 12px;
    margin-bottom: 24px;
    font-size: 13px;
    font-weight: 500;
    border-radius: 999px;
}

.pd-stock.in {
    color: #86efac;
    background-color: rgba(34, 197, 94, 0.12);
    border: 1px solid rgba(34, 197, 94, 0.3);
}

.pd-stock.low {
    color: #fcd34d;
    background-color: rgba(245, 158, 11, 0.12);
    border: 1px solid rgba(245, 158, 11, 0.3);
}

.pd-stock.out {
    color: #f87171;
    background-color: rgba(248, 113, 113, 0.12);
    border: 1px solid rgba(248, 113, 113, 0.3);
}

.pd-description {
    font-size: 15px;
    line-height: 1.8;
    color: var(--color-muted);
    margin: 0 0 32px;
    padding-bottom: 32px;
    border-bottom: 1px solid var(--color-border);
}

/* ---- quantity + add to cart ---- */
.pd-actions {
    display: flex;
    flex-wrap: wrap;
    gap: 14px;
    align-items: center;
}

.pd-qty {
    display: flex;
    align-items: center;
    border: 1px solid var(--color-border);
    border-radius: 8px;
    overflow: hidden;
}

.pd-qty button {
    width: 42px;
    height: 48px;
    font-size: 18px;
    color: #fff;
    background-color: var(--color-surface);
    border: none;
    cursor: pointer;
    transition: background-color 0.2s;
}

.pd-qty button:hover:not(:disabled) {
    background-color: #262626;
}

.pd-qty button:disabled {
    opacity: 0.4;
    cursor: not-allowed;
}

.pd-qty span {
    min-width: 46px;
    text-align: center;
    font-size: 16px;
    font-weight: 600;
    color: #fff;
}

.pd-add {
    flex: 1;
    min-width: 200px;
    height: 48px;
    padding: 0 28px;
    font-family: inherit;
    font-size: 15px;
    font-weight: 600;
    color: #0a0a0a;
    background-color: #fff;
    border: none;
    border-radius: 8px;
    cursor: pointer;
    transition: background-color 0.2s, transform 0.2s;
}

.pd-add:hover:not(:disabled) {
    background-color: #e5e5e5;
    transform: translateY(-2px);
}

.pd-add:disabled {
    opacity: 0.5;
    cursor: not-allowed;
    transform: none;
}

.pd-added {
    margin: 18px 0 0;
    padding: 12px 16px;
    font-size: 14px;
    color: #86efac;
    background-color: rgba(34, 197, 94, 0.1);
    border: 1px solid rgba(34, 197, 94, 0.3);
    border-radius: 8px;
}

.pd-added a {
    color: #fff;
    text-decoration: underline;
    text-underline-offset: 3px;
}

/* ---- states ---- */
.pd-message {
    max-width: 1150px;
    margin: 0 auto;
    padding: 80px 32px;
    text-align: center;
    color: var(--color-muted);
}

.pd-message h2 {
    color: #fff;
    margin: 0 0 12px;
}

@media (max-width: 860px) {
    .pd-layout {
        grid-template-columns: 1fr;
        gap: 32px;
    }

    .pd-gallery {
        position: static;
    }

    .pd-page {
        padding: 24px 20px 64px;
    }
}
`;

const ProductDetail = () => {
    const { id } = useParams();
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [qty, setQty] = useState(1);
    const [activeImage, setActiveImage] = useState(0);
    const [added, setAdded] = useState(false);

    useEffect(() => {
        const fetchProduct = async () => {
            setLoading(true);
            setError('');
            try {
                const res = await fetch(`/api/product/${id}`);
                if (!res.ok) {
                    throw new Error(res.status === 404
                        ? "We couldn't find that product."
                        : `Request failed: ${res.status}`);
                }
                const data = await res.json();
                setProduct(data);
            } catch (err) {
                console.error(err);
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };
        fetchProduct();
    }, [id]);

    const handleAddToCart = () => {
        dispatch(addToCart({
            _id: product._id,
            name: product.name,
            price: product.price,
            imagesurl: product.imagesurl,
            qty,
        }));
        setAdded(true);
    };

    if (loading) {
        return (
            <div className="pd-page">
                <style>{styles}</style>
                <div className="spinner" />
            </div>
        );
    }

    if (error || !product) {
        return (
            <div className="pd-message">
                <style>{styles}</style>
                <h2>Product not available</h2>
                <p>{error || "This product could not be loaded."}</p>
                <p><Link to="/shop" className="btn">Back to shop</Link></p>
            </div>
        );
    }

    const images = Array.isArray(product.imagesurl) ? product.imagesurl : [];
    const inStock = product.stock > 0;
    const lowStock = inStock && product.stock <= 5;
    const rating = Math.round(product.rating || 0);

    return (
        <div className="pd-page">
            <style>{styles}</style>

            <button className="pd-back" onClick={() => navigate(-1)}>← Back</button>

            <div className="pd-layout">
                {/* left: images */}
                <div className="pd-gallery">
                    <img
                        className="pd-main-image"
                        src={images[activeImage] || images[0]}
                        alt={product.name}
                    />

                    {images.length > 1 && (
                        <div className="pd-thumbs">
                            {images.map((url, i) => (
                                <button
                                    key={url + i}
                                    type="button"
                                    className={i === activeImage ? "is-active" : ""}
                                    onClick={() => setActiveImage(i)}
                                    aria-label={`View image ${i + 1}`}
                                >
                                    <img src={url} alt="" />
                                </button>
                            ))}
                        </div>
                    )}
                </div>

                {/* right: details */}
                <div className="pd-details">
                    {product.category && (
                        <p className="pd-category">{product.category}</p>
                    )}

                    <h1 className="pd-title">{product.name}</h1>

                    <div className="pd-rating">
                        <span className="pd-stars">
                            {"★".repeat(rating)}{"☆".repeat(5 - rating)}
                        </span>
                        <span>
                            {product.rating ? product.rating.toFixed(1) : "No rating"}
                            {product.reviews ? ` · ${product.reviews} reviews` : ""}
                        </span>
                    </div>

                    <p className="pd-price">₹{product.price?.toFixed(2)}</p>
                    <p className="pd-tax-note">Inclusive of all taxes</p>

                    <div>
                        <span className={`pd-stock ${!inStock ? "out" : lowStock ? "low" : "in"}`}>
                            {!inStock
                                ? "Out of stock"
                                : lowStock
                                    ? `Only ${product.stock} left`
                                    : "In stock"}
                        </span>
                    </div>

                    <p className="pd-description">{product.description}</p>

                    <div className="pd-actions">
                        <div className="pd-qty">
                            <button
                                type="button"
                                onClick={() => setQty((q) => Math.max(1, q - 1))}
                                disabled={qty <= 1}
                                aria-label="Decrease quantity"
                            >−</button>
                            <span>{qty}</span>
                            <button
                                type="button"
                                onClick={() => setQty((q) => Math.min(product.stock, q + 1))}
                                disabled={qty >= product.stock}
                                aria-label="Increase quantity"
                            >+</button>
                        </div>

                        <button
                            type="button"
                            className="pd-add"
                            onClick={handleAddToCart}
                            disabled={!inStock}
                        >
                            {inStock ? "Add to cart" : "Out of stock"}
                        </button>
                    </div>

                    {added && (
                        <p className="pd-added">
                            Added to your cart. <Link to="/cart">View cart</Link>
                        </p>
                    )}
                </div>
            </div>
        </div>
    );
};

export default ProductDetail;
