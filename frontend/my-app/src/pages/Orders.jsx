import React, { useState, useEffect, useContext } from "react";
import { Link, Navigate, useLocation } from "react-router-dom";
import { AuthContext } from "../context/Authcontext";
import { authFetch, formatPrice, formatDate } from "../utils/api";

const styles = `
.ord-page { max-width: 950px; margin: 0 auto; padding: 48px 32px 88px; }
.ord-page h1 {
    font-size: clamp(28px, 4vw, 40px); font-weight: 700;
    letter-spacing: -0.02em; margin: 0 0 8px; color: #fff;
}
.ord-sub { margin: 0 0 32px; color: var(--color-muted); }

.ord-placed {
    margin: 0 0 28px; padding: 14px 16px; font-size: 14px; color: #86efac;
    background-color: rgba(34,197,94,0.1);
    border: 1px solid rgba(34,197,94,0.3); border-radius: 8px;
}

.ord-card {
    padding: 22px 24px; margin-bottom: 18px;
    background-color: var(--color-surface);
    border: 1px solid var(--color-border); border-radius: 12px;
}
.ord-top {
    display: flex; flex-wrap: wrap; align-items: center;
    justify-content: space-between; gap: 12px;
    padding-bottom: 16px; margin-bottom: 16px;
    border-bottom: 1px solid var(--color-border);
}
.ord-id { margin: 0; font-size: 14px; color: var(--color-muted); }
.ord-id strong { display: block; font-size: 15px; color: #fff; font-family: monospace; }

.ord-status {
    padding: 5px 12px; font-size: 13px; font-weight: 500;
    border-radius: 999px; text-transform: capitalize;
}
.ord-status.pending {
    color: #fcd34d; background-color: rgba(245,158,11,0.12);
    border: 1px solid rgba(245,158,11,0.3);
}
.ord-status.shipped {
    color: #93c5fd; background-color: rgba(59,130,246,0.12);
    border: 1px solid rgba(59,130,246,0.3);
}
.ord-status.delivered {
    color: #86efac; background-color: rgba(34,197,94,0.12);
    border: 1px solid rgba(34,197,94,0.3);
}

.ord-line {
    display: flex; justify-content: space-between; gap: 16px;
    margin-bottom: 8px; font-size: 14px; color: var(--color-muted);
}
.ord-line span:first-child { color: var(--color-text); }

.ord-foot {
    display: flex; flex-wrap: wrap; align-items: center;
    justify-content: space-between; gap: 12px;
    padding-top: 16px; margin-top: 16px;
    border-top: 1px solid var(--color-border);
}
.ord-total { font-size: 17px; font-weight: 700; color: #fff; }
.ord-date { font-size: 13px; color: var(--color-muted); }
.ord-addr { margin: 8px 0 0; font-size: 13px; line-height: 1.6; color: var(--color-muted); }

.ord-empty, .ord-error {
    padding: 64px 24px; text-align: center;
    background-color: var(--color-surface);
    border: 1px solid var(--color-border); border-radius: 12px;
}
.ord-empty h2, .ord-error h2 { margin: 0 0 10px; font-size: 20px; color: #fff; }
.ord-empty p, .ord-error p { margin: 0 0 24px; color: var(--color-muted); }

@media (max-width: 640px) { .ord-page { padding: 32px 20px 64px; } }
`;

const Orders = () => {
    const { user } = useContext(AuthContext);
    const location = useLocation();
    const justPlaced = location.state?.placed;

    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        if (!user) return;
        const load = async () => {
            try {
                const data = await authFetch("/api/order/myorder");
                setOrders(Array.isArray(data) ? data : []);
            } catch (err) {
                console.error(err);
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };
        load();
    }, [user]);

    if (!user) {
        return <Navigate to="/login" state={{ from: "/orders" }} replace />;
    }

    return (
        <div className="ord-page">
            <style>{styles}</style>

            <h1>My orders</h1>
            <p className="ord-sub">Everything you've ordered, newest first.</p>

            {justPlaced && (
                <p className="ord-placed">
                    Order placed. Your order ID is <strong>{justPlaced}</strong> — a
                    confirmation email is on its way.
                </p>
            )}

            {loading && <div className="spinner" />}

            {!loading && error && (
                <div className="ord-error">
                    <h2>Couldn't load your orders</h2>
                    <p>{error}</p>
                </div>
            )}

            {!loading && !error && orders.length === 0 && (
                <div className="ord-empty">
                    <h2>No orders yet</h2>
                    <p>When you place an order it'll show up here.</p>
                    <Link to="/shop" className="btn">Start shopping</Link>
                </div>
            )}

            {!loading && !error && [...orders].reverse().map((order) => (
                <div className="ord-card" key={order._id}>
                    <div className="ord-top">
                        <p className="ord-id">
                            Order ID
                            <strong>{order._id}</strong>
                        </p>
                        <span className={`ord-status ${order.status || "pending"}`}>
                            {order.status || "pending"}
                        </span>
                    </div>

                    {(order.products || []).map((p, i) => (
                        <div className="ord-line" key={p._id || i}>
                            <span>
                                {p.productID?.name || "Product"} × {p.quantity}
                            </span>
                            <span>{formatPrice(p.price * p.quantity)}</span>
                        </div>
                    ))}

                    {order.address && (
                        <p className="ord-addr">
                            Delivering to: {order.address.name}, {order.address.street},{" "}
                            {order.address.city} {order.address.postalCode},{" "}
                            {order.address.country}
                        </p>
                    )}

                    <div className="ord-foot">
                        <span className="ord-date">
                            Placed on {formatDate(order.createdAt)}
                        </span>
                        <span className="ord-total">{formatPrice(order.totalAmount)}</span>
                    </div>
                </div>
            ))}
        </div>
    );
};

export default Orders;
