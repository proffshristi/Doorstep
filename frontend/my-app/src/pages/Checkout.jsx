import React, { useState, useContext } from "react";
import { useNavigate, Link, Navigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { AuthContext } from "../context/Authcontext";
import { clearCart } from "../redux/cartSlice";
import { authFetch, formatPrice, loadRazorpayScript } from "../utils/api";

const styles = `
.co-page { max-width: 1100px; margin: 0 auto; padding: 48px 32px 88px; }
.co-page h1 {
    font-size: clamp(28px, 4vw, 40px); font-weight: 700;
    letter-spacing: -0.02em; margin: 0 0 32px; color: #fff;
}
.co-layout { display: grid; grid-template-columns: 1fr 340px; gap: 40px; align-items: start; }

.co-card {
    padding: 28px; background-color: var(--color-surface);
    border: 1px solid var(--color-border); border-radius: 12px;
}
.co-card h2 { margin: 0 0 20px; font-size: 18px; font-weight: 600; color: #fff; }

.co-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }
.co-field { margin-bottom: 16px; }
.co-field.full { grid-column: 1 / -1; }
.co-field label {
    display: block; margin-bottom: 8px; font-size: 14px;
    font-weight: 500; color: #fff;
}
.co-field input {
    width: 100%; padding: 12px 14px; font-family: inherit; font-size: 15px;
    color: var(--color-text); background-color: #0f0f0f;
    border: 1px solid var(--color-border); border-radius: 8px;
    transition: border-color 0.2s, box-shadow 0.2s;
}
.co-field input::placeholder { color: #5c5c66; }
.co-field input:focus {
    outline: none; border-color: #6b6b76;
    box-shadow: 0 0 0 3px rgba(255,255,255,0.06);
}
.co-error { margin: 6px 0 0; font-size: 13px; color: #f87171; }

.co-pay { display: flex; flex-direction: column; gap: 12px; margin-top: 8px; }
.co-pay label {
    display: flex; align-items: flex-start; gap: 12px; padding: 14px 16px;
    border: 1px solid var(--color-border); border-radius: 8px;
    cursor: pointer; transition: border-color 0.2s, background-color 0.2s;
}
.co-pay label:hover { border-color: #6b6b76; }
.co-pay label.is-selected { border-color: #fff; background-color: #1c1c1c; }
.co-pay input { margin-top: 3px; accent-color: #fff; }
.co-pay strong { display: block; font-size: 15px; color: #fff; font-weight: 600; }
.co-pay span { font-size: 13px; color: var(--color-muted); }
.co-pay label.is-disabled { opacity: 0.5; cursor: not-allowed; }

/* test / bypass option - visually distinct so it can't be mistaken for a real one */
.co-pay label.co-test { border-style: dashed; }
.co-pay label.co-test.is-selected {
    border-color: var(--color-accent); background-color: rgba(245,158,11,0.08);
}
.co-badge {
    display: inline-block; margin-left: 8px; padding: 2px 8px;
    font-size: 11px; font-style: normal; font-weight: 600;
    text-transform: uppercase; letter-spacing: 0.06em;
    color: var(--color-accent); background-color: rgba(245,158,11,0.14);
    border: 1px solid rgba(245,158,11,0.35); border-radius: 999px;
    vertical-align: middle;
}

.co-summary { position: sticky; top: 100px; }
.co-line {
    display: flex; justify-content: space-between; gap: 12px;
    margin-bottom: 10px; font-size: 14px; color: var(--color-muted);
}
.co-line-name { color: var(--color-text); }
.co-row {
    display: flex; justify-content: space-between; gap: 16px;
    margin-bottom: 10px; font-size: 15px; color: var(--color-muted);
}
.co-row.total {
    margin: 16px 0 0; padding-top: 14px; border-top: 1px solid var(--color-border);
    font-size: 19px; font-weight: 700; color: #fff;
}
.co-items { padding-bottom: 14px; margin-bottom: 14px; border-bottom: 1px solid var(--color-border); }

.co-submit {
    width: 100%; margin-top: 22px; padding: 13px 20px; font-family: inherit;
    font-size: 15px; font-weight: 600; color: #0a0a0a; background-color: #fff;
    border: none; border-radius: 8px; cursor: pointer;
    transition: background-color 0.2s, transform 0.2s;
}
.co-submit:hover:not(:disabled) { background-color: #e5e5e5; transform: translateY(-2px); }
.co-submit:disabled { opacity: 0.6; cursor: not-allowed; transform: none; }

.co-alert {
    margin: 0 0 20px; padding: 12px 14px; font-size: 14px; color: #f87171;
    background-color: rgba(248,113,113,0.1);
    border: 1px solid rgba(248,113,113,0.3); border-radius: 8px;
}

@media (max-width: 860px) {
    .co-layout { grid-template-columns: 1fr; gap: 28px; }
    .co-summary { position: static; }
    .co-grid { grid-template-columns: 1fr; }
    .co-page { padding: 32px 20px 64px; }
}
`;

const Checkout = () => {
    const cartItems = useSelector((state) => state.cart.cartItems);
    const { user } = useContext(AuthContext);
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const [address, setAddress] = useState({
        name: user?.name || "",
        street: "",
        city: "",
        postalCode: "",
        country: "India",
    });
    const [payment, setPayment] = useState("cod");
    const [errors, setErrors] = useState({});
    const [submitError, setSubmitError] = useState("");
    const [placing, setPlacing] = useState(false);

    const subtotal = cartItems.reduce((s, i) => s + i.price * i.qty, 0);
    const delivery = subtotal >= 999 ? 0 : 49;
    const total = subtotal + delivery;

    /* Not logged in? The order endpoint requires a token. */
    if (!user) {
        return <Navigate to="/login" state={{ from: "/checkout" }} replace />;
    }

    if (cartItems.length === 0 && !placing) {
        return (
            <div className="co-page">
                <style>{styles}</style>
                <h1>Checkout</h1>
                <div className="co-card">
                    <p>Your cart is empty.</p>
                    <Link to="/shop" className="btn">Back to shop</Link>
                </div>
            </div>
        );
    }

    const handleChange = (e) => {
        const { name, value } = e.target;
        setAddress((prev) => ({ ...prev, [name]: value }));
        setErrors((prev) => ({ ...prev, [name]: null }));
    };

    const validate = () => {
        const next = {};
        if (!address.name.trim()) next.name = "Required";
        if (!address.street.trim()) next.street = "Required";
        if (!address.city.trim()) next.city = "Required";
        if (!/^\d{6}$/.test(String(address.postalCode))) {
            next.postalCode = "Enter a 6-digit PIN code";
        }
        if (!address.country.trim()) next.country = "Required";
        return next;
    };

    /* Creates the order in our database once we have a payment reference. */
    const placeOrder = async (paymentId) => {
        const data = await authFetch("/api/order", {
            method: "POST",
            body: JSON.stringify({
                items: cartItems.map((i) => ({
                    productID: i._id,
                    quantity: i.qty,
                    price: i.price,
                })),
                totalAmount: total,
                address: { ...address, postalCode: Number(address.postalCode) },
                paymentId,
            }),
        });

        dispatch(clearCart());
        navigate("/orders", { state: { placed: data?.order?._id } });
    };

    /* Manual check of the response Razorpay hands back, done here in the page
       instead of calling /api/payment/verify.

       NOTE: this only confirms the three fields came back and look sane. It is
       NOT a signature check — that requires the key secret and can only be done
       on the server. Fine while developing; switch back to /api/payment/verify
       before taking real payments. */
    const verifyResponse = (response) => {
        const { razorpay_order_id, razorpay_payment_id, razorpay_signature } = response || {};

        if (!razorpay_payment_id) {
            throw new Error("No payment ID came back from Razorpay.");
        }
        if (!razorpay_order_id) {
            throw new Error("No order ID came back from Razorpay.");
        }
        if (!razorpay_signature) {
            throw new Error("No signature came back from Razorpay.");
        }

        console.log("Razorpay response (verified manually):", response);
        return razorpay_payment_id;
    };

    /* Razorpay: create an order on their side, open the widget, then place
       the order once the response passes the manual check above. */
    const payOnline = async () => {
        const ok = await loadRazorpayScript();
        if (!ok) {
            throw new Error("Could not load the payment window. Check your connection.");
        }

        const rzpOrder = await authFetch("/api/payment/order", {
            method: "POST",
            body: JSON.stringify({ amount: total }),
        });

        return new Promise((resolve, reject) => {
            const rzp = new window.Razorpay({
                key: rzpOrder.key,
                amount: rzpOrder.amount,
                currency: rzpOrder.currency,
                order_id: rzpOrder.id,
                name: "Doorstep",
                description: `Order for ${cartItems.length} item(s)`,
                prefill: {
                    name: address.name,
                    email: user?.email || "",
                },
                theme: { color: "#0a0a0a" },
                handler: async (response) => {
                    try {
                        const paymentId = verifyResponse(response);
                        await placeOrder(paymentId);
                        resolve();
                    } catch (err) {
                        reject(err);
                    }
                },
                modal: {
                    ondismiss: () => reject(new Error("Payment cancelled.")),
                },
            });

            rzp.on("payment.failed", (resp) => {
                reject(new Error(resp.error?.description || "Payment failed."));
            });

            rzp.open();
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setSubmitError("");

        const found = validate();
        if (Object.keys(found).length) {
            setErrors(found);
            return;
        }

        setPlacing(true);
        try {
            if (payment === "online") {
                await payOnline();
            } else if (payment === "test") {
                //bypasses razorpay completely - no widget , no payment
                const ref = `TEST_${Math.random().toString(36).slice(2, 10).toUpperCase()}`;
                console.warn("[checkout] TEST payment - no money taken. Ref:", ref);
                await placeOrder(ref);
            } else {
                await placeOrder("COD");
            }
        } catch (err) {
            console.error(err);
            setSubmitError(err.message);
            setPlacing(false);
        }
    };

    return (
        <div className="co-page">
            <style>{styles}</style>
            <h1>Checkout</h1>

            <form className="co-layout" onSubmit={handleSubmit} noValidate>
                <div>
                    <div className="co-card" style={{ marginBottom: 24 }}>
                        <h2>Delivery address</h2>
                        {submitError && <p className="co-alert">{submitError}</p>}

                        <div className="co-grid">
                            <div className="co-field full">
                                <label htmlFor="name">Full name</label>
                                <input id="name" name="name" value={address.name}
                                    onChange={handleChange} placeholder="Shristi Mishra" />
                                {errors.name && <p className="co-error">{errors.name}</p>}
                            </div>

                            <div className="co-field full">
                                <label htmlFor="street">Street address</label>
                                <input id="street" name="street" value={address.street}
                                    onChange={handleChange} placeholder="Flat, building, street" />
                                {errors.street && <p className="co-error">{errors.street}</p>}
                            </div>

                            <div className="co-field">
                                <label htmlFor="city">City</label>
                                <input id="city" name="city" value={address.city}
                                    onChange={handleChange} placeholder="Bengaluru" />
                                {errors.city && <p className="co-error">{errors.city}</p>}
                            </div>

                            <div className="co-field">
                                <label htmlFor="postalCode">PIN code</label>
                                <input id="postalCode" name="postalCode" inputMode="numeric"
                                    value={address.postalCode} onChange={handleChange}
                                    placeholder="560001" />
                                {errors.postalCode && <p className="co-error">{errors.postalCode}</p>}
                            </div>

                            <div className="co-field full">
                                <label htmlFor="country">Country</label>
                                <input id="country" name="country" value={address.country}
                                    onChange={handleChange} />
                                {errors.country && <p className="co-error">{errors.country}</p>}
                            </div>
                        </div>
                    </div>

                    <div className="co-card">
                        <h2>Payment method</h2>
                        <div className="co-pay">
                            <label className={payment === "cod" ? "is-selected" : ""}>
                                <input type="radio" name="payment" value="cod"
                                    checked={payment === "cod"}
                                    onChange={() => setPayment("cod")} />
                                <div>
                                    <strong>Cash on delivery</strong>
                                    <span>Pay in cash when your order arrives.</span>
                                </div>
                            </label>

                            <label className={payment === "online" ? "is-selected" : ""}>
                                <input type="radio" name="payment" value="online"
                                    checked={payment === "online"}
                                    onChange={() => setPayment("online")} />
                                <div>
                                    <strong>Card / UPI / Netbanking</strong>
                                    <span>Pay securely via Razorpay.</span>
                                </div>
                            </label>

                            <label className={`co-test ${payment === "test" ? "is-selected" : ""}`}>
                                <input type="radio" name="payment" value="test"
                                    checked={payment === "test"}
                                    onChange={() => setPayment("test")} />
                                <div>
                                    <strong>Test payment <em className="co-badge">Dev only</em></strong>
                                    <span>
                                        Skips Razorpay entirely and places the order with a
                                        test reference. No money is taken.
                                    </span>
                                </div>
                            </label>
                        </div>
                    </div>
                </div>

                <aside className="co-card co-summary">
                    <h2>Order summary</h2>

                    <div className="co-items">
                        {cartItems.map((item) => (
                            <div className="co-line" key={item._id}>
                                <span className="co-line-name">
                                    {item.name} × {item.qty}
                                </span>
                                <span>{formatPrice(item.price * item.qty)}</span>
                            </div>
                        ))}
                    </div>

                    <div className="co-row">
                        <span>Subtotal</span><span>{formatPrice(subtotal)}</span>
                    </div>
                    <div className="co-row">
                        <span>Delivery</span>
                        <span>{delivery === 0 ? "Free" : formatPrice(delivery)}</span>
                    </div>
                    <div className="co-row total">
                        <span>Total</span><span>{formatPrice(total)}</span>
                    </div>

                    <button type="submit" className="co-submit" disabled={placing}>
                        {placing
                            ? "Processing..."
                            : payment === "online"
                                ? `Pay ${formatPrice(total)}`
                                : payment === "test"
                                    ? "Place test order"
                                    : "Place order"}
                    </button>
                </aside>
            </form>
        </div>
    );
};

export default Checkout;
