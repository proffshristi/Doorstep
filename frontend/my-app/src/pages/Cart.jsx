import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { updateQty, removefromCart, clearCart } from "../redux/cartSlice";

/* Page-local styles, same pattern as the other pages. */
const styles = `
.cart-page {
    max-width: 1150px;
    margin: 0 auto;
    padding: 48px 32px 88px;
}

.cart-head {
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    gap: 16px;
    flex-wrap: wrap;
    margin-bottom: 32px;
}

.cart-head h1 {
    font-size: clamp(28px, 4vw, 40px);
    font-weight: 700;
    letter-spacing: -0.02em;
    margin: 0;
    color: #fff;
}

.cart-clear {
    font-family: inherit;
    font-size: 14px;
    color: var(--color-muted);
    background: none;
    border: none;
    cursor: pointer;
    text-decoration: underline;
    text-underline-offset: 3px;
}

.cart-clear:hover {
    color: #f87171;
}

/* items left, summary right */
.cart-layout {
    display: grid;
    grid-template-columns: 1fr 340px;
    gap: 40px;
    align-items: start;
}

/* ---- line items ---- */
.cart-item {
    display: grid;
    grid-template-columns: 96px 1fr auto;
    gap: 20px;
    padding: 20px 0;
    border-bottom: 1px solid var(--color-border);
}

.cart-item:first-child {
    padding-top: 0;
}

.cart-item img {
    width: 96px;
    height: 96px;
    object-fit: cover;
    background-color: var(--color-bg-alt);
    border: 1px solid var(--color-border);
    border-radius: 8px;
}

.cart-item-info h3 {
    margin: 0 0 6px;
    font-size: 16px;
    font-weight: 600;
}

.cart-item-info h3 a {
    color: #fff;
    text-decoration: none;
}

.cart-item-info h3 a:hover {
    text-decoration: underline;
}

.cart-unit-price {
    margin: 0 0 12px;
    font-size: 14px;
    color: var(--color-muted);
}

.cart-item-actions {
    display: flex;
    align-items: center;
    gap: 16px;
    flex-wrap: wrap;
}

.cart-qty {
    display: flex;
    align-items: center;
    border: 1px solid var(--color-border);
    border-radius: 8px;
    overflow: hidden;
}

.cart-qty button {
    width: 34px;
    height: 36px;
    font-size: 16px;
    color: #fff;
    background-color: var(--color-surface);
    border: none;
    cursor: pointer;
    transition: background-color 0.2s;
}

.cart-qty button:hover:not(:disabled) {
    background-color: #262626;
}

.cart-qty button:disabled {
    opacity: 0.4;
    cursor: not-allowed;
}

.cart-qty span {
    min-width: 40px;
    text-align: center;
    font-size: 15px;
    font-weight: 600;
    color: #fff;
}

.cart-remove {
    font-family: inherit;
    font-size: 14px;
    color: var(--color-muted);
    background: none;
    border: none;
    cursor: pointer;
}

.cart-remove:hover {
    color: #f87171;
    text-decoration: underline;
}

.cart-line-total {
    font-size: 18px;
    font-weight: 700;
    color: #fff;
    white-space: nowrap;
}

/* ---- summary ---- */
.cart-summary {
    position: sticky;
    top: 100px;
    padding: 24px;
    background-color: var(--color-surface);
    border: 1px solid var(--color-border);
    border-radius: 12px;
}

.cart-summary h2 {
    margin: 0 0 20px;
    font-size: 18px;
    font-weight: 600;
    color: #fff;
}

.cart-row {
    display: flex;
    justify-content: space-between;
    gap: 16px;
    margin-bottom: 12px;
    font-size: 15px;
    color: var(--color-muted);
}

.cart-row.total {
    margin: 20px 0 0;
    padding-top: 16px;
    border-top: 1px solid var(--color-border);
    font-size: 19px;
    font-weight: 700;
    color: #fff;
}

.cart-free-note {
    margin: 12px 0 0;
    font-size: 13px;
    line-height: 1.6;
    color: var(--color-accent);
}

.cart-checkout {
    width: 100%;
    margin-top: 22px;
    padding: 13px 20px;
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

.cart-checkout:hover {
    background-color: #e5e5e5;
    transform: translateY(-2px);
}

.cart-continue {
    display: block;
    margin-top: 14px;
    font-size: 14px;
    text-align: center;
    color: var(--color-muted);
    text-decoration: none;
}

.cart-continue:hover {
    color: #fff;
}

/* ---- empty state ---- */
.cart-empty {
    padding: 72px 24px;
    text-align: center;
    background-color: var(--color-surface);
    border: 1px solid var(--color-border);
    border-radius: 12px;
}

.cart-empty h2 {
    margin: 0 0 10px;
    font-size: 22px;
    color: #fff;
}

.cart-empty p {
    margin: 0 0 24px;
    color: var(--color-muted);
}

@media (max-width: 860px) {
    .cart-layout {
        grid-template-columns: 1fr;
        gap: 32px;
    }

    .cart-summary {
        position: static;
    }

    .cart-page {
        padding: 32px 20px 64px;
    }

    .cart-item {
        grid-template-columns: 72px 1fr;
    }

    .cart-item img {
        width: 72px;
        height: 72px;
    }

    .cart-line-total {
        grid-column: 2;
    }
}
`;

const FREE_DELIVERY_OVER = 999;
const DELIVERY_CHARGE = 49;

const Cart = () => {
    const cartItems = useSelector((state) => state.cart.cartItems);
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const subtotal = cartItems.reduce(
        (sum, item) => sum + item.price * item.qty,
        0
    );
    const delivery = subtotal >= FREE_DELIVERY_OVER || subtotal === 0 ? 0 : DELIVERY_CHARGE;
    const total = subtotal + delivery;
    const itemCount = cartItems.reduce((sum, item) => sum + item.qty, 0);

    if (cartItems.length === 0) {
        return (
            <div className="cart-page">
                <style>{styles}</style>
                <div className="cart-head">
                    <h1>Your cart</h1>
                </div>
                <div className="cart-empty">
                    <h2>Your cart is empty</h2>
                    <p>Browse the shop and add something you like.</p>
                    <Link to="/shop" className="btn">Start shopping</Link>
                </div>
            </div>
        );
    }

    return (
        <div className="cart-page">
            <style>{styles}</style>

            <div className="cart-head">
                <h1>Your cart ({itemCount} {itemCount === 1 ? "item" : "items"})</h1>
                <button className="cart-clear" onClick={() => dispatch(clearCart())}>
                    Clear cart
                </button>
            </div>

            <div className="cart-layout">
                <div className="cart-items">
                    {cartItems.map((item) => (
                        <div className="cart-item" key={item._id}>
                            <img
                                src={Array.isArray(item.imagesurl) ? item.imagesurl[0] : item.imagesurl}
                                alt={item.name}
                            />

                            <div className="cart-item-info">
                                <h3>
                                    <Link to={`/product/${item._id}`}>{item.name}</Link>
                                </h3>
                                <p className="cart-unit-price">
                                    ₹{item.price?.toFixed(2)} each
                                </p>

                                <div className="cart-item-actions">
                                    <div className="cart-qty">
                                        <button
                                            type="button"
                                            onClick={() => dispatch(updateQty({ _id: item._id, qty: item.qty - 1 }))}
                                            disabled={item.qty <= 1}
                                            aria-label="Decrease quantity"
                                        >−</button>
                                        <span>{item.qty}</span>
                                        <button
                                            type="button"
                                            onClick={() => dispatch(updateQty({ _id: item._id, qty: item.qty + 1 }))}
                                            aria-label="Increase quantity"
                                        >+</button>
                                    </div>

                                    <button
                                        className="cart-remove"
                                        onClick={() => dispatch(removefromCart(item._id))}
                                    >
                                        Remove
                                    </button>
                                </div>
                            </div>

                            <div className="cart-line-total">
                                ₹{(item.price * item.qty).toFixed(2)}
                            </div>
                        </div>
                    ))}
                </div>

                <aside className="cart-summary">
                    <h2>Order summary</h2>

                    <div className="cart-row">
                        <span>Subtotal</span>
                        <span>₹{subtotal.toFixed(2)}</span>
                    </div>
                    <div className="cart-row">
                        <span>Delivery</span>
                        <span>{delivery === 0 ? "Free" : `₹${delivery.toFixed(2)}`}</span>
                    </div>

                    {delivery > 0 && (
                        <p className="cart-free-note">
                            Add ₹{(FREE_DELIVERY_OVER - subtotal).toFixed(2)} more for free delivery.
                        </p>
                    )}

                    <div className="cart-row total">
                        <span>Total</span>
                        <span>₹{total.toFixed(2)}</span>
                    </div>

                    <button
                        className="cart-checkout"
                        onClick={() => navigate('/checkout')}
                    >
                        Proceed to checkout
                    </button>

                    <Link to="/shop" className="cart-continue">Continue shopping</Link>
                </aside>
            </div>
        </div>
    );
};

export default Cart;
