import React, { useState, useContext } from "react";
import { Link } from "react-router-dom";
import { AuthContext } from "../context/Authcontext";
import { authFetch, formatPrice, formatDate } from "../utils/api";

const styles = `
.tr-page { max-width: 780px; margin: 0 auto; padding: 48px 32px 88px; }
.tr-page h1 {
    font-size: clamp(28px, 4vw, 40px); font-weight: 700;
    letter-spacing: -0.02em; margin: 0 0 8px; color: #fff;
}
.tr-sub { margin: 0 0 32px; color: var(--color-muted); }

.tr-form {
    display: flex; gap: 12px; flex-wrap: wrap;
    padding: 24px; margin-bottom: 28px;
    background-color: var(--color-surface);
    border: 1px solid var(--color-border); border-radius: 12px;
}
.tr-form input {
    flex: 1; min-width: 240px; padding: 12px 14px;
    font-family: inherit; font-size: 15px; color: var(--color-text);
    background-color: #0f0f0f; border: 1px solid var(--color-border);
    border-radius: 8px; transition: border-color 0.2s, box-shadow 0.2s;
}
.tr-form input::placeholder { color: #5c5c66; }
.tr-form input:focus {
    outline: none; border-color: #6b6b76;
    box-shadow: 0 0 0 3px rgba(255,255,255,0.06);
}
.tr-form button {
    padding: 12px 26px; font-family: inherit; font-size: 15px; font-weight: 600;
    color: #0a0a0a; background-color: #fff; border: none; border-radius: 8px;
    cursor: pointer; transition: background-color 0.2s;
}
.tr-form button:hover:not(:disabled) { background-color: #e5e5e5; }
.tr-form button:disabled { opacity: 0.6; cursor: not-allowed; }

.tr-alert {
    padding: 14px 16px; margin-bottom: 24px; font-size: 14px; color: #f87171;
    background-color: rgba(248,113,113,0.1);
    border: 1px solid rgba(248,113,113,0.3); border-radius: 8px;
}

.tr-result {
    padding: 28px; background-color: var(--color-surface);
    border: 1px solid var(--color-border); border-radius: 12px;
}
.tr-result h2 { margin: 0 0 4px; font-size: 18px; color: #fff; }
.tr-oid { margin: 0 0 24px; font-family: monospace; font-size: 13px; color: var(--color-muted); }

/* progress steps */
.tr-steps { list-style: none; margin: 0 0 24px; padding: 0; }
.tr-step { position: relative; padding: 0 0 28px 40px; }
.tr-step:last-child { padding-bottom: 0; }
.tr-step::before {
    content: ""; position: absolute; left: 11px; top: 22px; bottom: 0;
    width: 2px; background-color: var(--color-border);
}
.tr-step:last-child::before { display: none; }
.tr-dot {
    position: absolute; left: 0; top: 2px;
    width: 24px; height: 24px; border-radius: 50%;
    border: 2px solid var(--color-border); background-color: var(--color-bg-alt);
    display: flex; align-items: center; justify-content: center;
    font-size: 12px; color: #0a0a0a;
}
.tr-step.done .tr-dot { background-color: #22c55e; border-color: #22c55e; }
.tr-step.done::before { background-color: #22c55e; }
.tr-step strong { display: block; font-size: 15px; color: var(--color-muted); }
.tr-step.done strong { color: #fff; }
.tr-step span { font-size: 13px; color: var(--color-muted); }

.tr-row {
    display: flex; justify-content: space-between; gap: 16px;
    padding: 10px 0; font-size: 14px; color: var(--color-muted);
    border-top: 1px solid var(--color-border);
}
.tr-row span:last-child { color: var(--color-text); }

.tr-hint { margin-top: 24px; font-size: 14px; color: var(--color-muted); }
.tr-hint a { color: #fff; }

@media (max-width: 640px) { .tr-page { padding: 32px 20px 64px; } }
`;

const STEPS = [
    { key: "pending", title: "Order placed", note: "We've received your order." },
    { key: "shipped", title: "Shipped", note: "Your parcel is on its way." },
    { key: "delivered", title: "Delivered", note: "Handed over at your address." },
];

const TrackOrder = () => {
    const { user } = useContext(AuthContext);
    const [orderId, setOrderId] = useState("");
    const [order, setOrder] = useState(null);
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");
        setOrder(null);

        const id = orderId.trim();
        if (!id) {
            setError("Please enter an order ID.");
            return;
        }

        setLoading(true);
        try {
            /* The API exposes the signed-in user's orders; we match the ID
               against that list rather than a public lookup endpoint. */
            const data = await authFetch("/api/order/myorder");
            const found = (Array.isArray(data) ? data : []).find(
                (o) => o._id === id || o._id.slice(-10) === id
            );
            if (!found) {
                setError("No order found with that ID on your account.");
            } else {
                setOrder(found);
            }
        } catch (err) {
            console.error(err);
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    const statusIndex = order
        ? STEPS.findIndex((s) => s.key === (order.status || "pending"))
        : -1;

    return (
        <div className="tr-page">
            <style>{styles}</style>

            <h1>Track your order</h1>
            <p className="tr-sub">
                Enter your order ID to see where your parcel has got to.
            </p>

            {!user ? (
                <div className="tr-alert">
                    Please <Link to="/login" state={{ from: "/track-order" }}
                        style={{ color: "#fff" }}>log in</Link> to track an order.
                </div>
            ) : (
                <form className="tr-form" onSubmit={handleSubmit}>
                    <input
                        type="text"
                        value={orderId}
                        onChange={(e) => setOrderId(e.target.value)}
                        placeholder="e.g. 68f2a91c4b0e7d3a91cc2f18"
                        aria-label="Order ID"
                    />
                    <button type="submit" disabled={loading}>
                        {loading ? "Checking..." : "Track"}
                    </button>
                </form>
            )}

            {error && <div className="tr-alert">{error}</div>}

            {order && (
                <div className="tr-result">
                    <h2>Order status</h2>
                    <p className="tr-oid">{order._id}</p>

                    <ul className="tr-steps">
                        {STEPS.map((step, i) => (
                            <li
                                key={step.key}
                                className={`tr-step ${i <= statusIndex ? "done" : ""}`}
                            >
                                <span className="tr-dot">{i <= statusIndex ? "✓" : ""}</span>
                                <strong>{step.title}</strong>
                                <span>{step.note}</span>
                            </li>
                        ))}
                    </ul>

                    <div className="tr-row">
                        <span>Placed on</span><span>{formatDate(order.createdAt)}</span>
                    </div>
                    <div className="tr-row">
                        <span>Items</span><span>{(order.products || []).length}</span>
                    </div>
                    <div className="tr-row">
                        <span>Order total</span><span>{formatPrice(order.totalAmount)}</span>
                    </div>
                    {order.address && (
                        <div className="tr-row">
                            <span>Delivering to</span>
                            <span>
                                {order.address.city} {order.address.postalCode}
                            </span>
                        </div>
                    )}
                </div>
            )}

            <p className="tr-hint">
                Can't find your order ID? It's in your confirmation email, or on your{" "}
                <Link to="/orders">orders page</Link>.
            </p>
        </div>
    );
};

export default TrackOrder;
