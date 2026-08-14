import React from "react";
import { Link } from "react-router-dom";

/* Page-local styles — nothing else uses them. */
const styles = `
.legal-page {
    max-width: 860px;
    margin: 0 auto;
    padding: 64px 32px 88px;
}

.legal-head {
    padding-bottom: 28px;
    margin-bottom: 40px;
    border-bottom: 1px solid var(--color-border);
}

.legal-head h1 {
    font-size: clamp(32px, 5vw, 52px);
    font-weight: 800;
    letter-spacing: -0.02em;
    margin: 0 0 12px;
    color: #fff;
}

.legal-updated {
    margin: 0;
    font-size: 14px;
    color: #6f6f78;
}

.legal-intro {
    margin: 0 0 40px;
    font-size: 17px;
    line-height: 1.75;
    color: var(--color-muted);
}

.legal-section {
    margin-bottom: 36px;
}

.legal-section h2 {
    font-size: 20px;
    font-weight: 600;
    margin: 0 0 12px;
    color: #fff;
}

.legal-section p {
    margin: 0 0 12px;
    font-size: 15px;
    line-height: 1.8;
    color: var(--color-muted);
}

.legal-section ul {
    margin: 0 0 12px;
    padding-left: 20px;
}

.legal-section li {
    margin-bottom: 8px;
    font-size: 15px;
    line-height: 1.8;
    color: var(--color-muted);
}

.ship-table {
    width: 100%;
    border-collapse: collapse;
    margin: 8px 0 12px;
    font-size: 15px;
}

.ship-table th,
.ship-table td {
    padding: 12px 14px;
    text-align: left;
    border-bottom: 1px solid var(--color-border);
    color: var(--color-muted);
}

.ship-table th {
    font-weight: 600;
    color: #fff;
    background-color: var(--color-surface);
}

/* free-delivery highlight */
.ship-highlight {
    display: flex;
    flex-wrap: wrap;
    gap: 24px;
    margin: 0 0 40px;
}

.ship-stat {
    flex: 1;
    min-width: 160px;
    padding: 20px 22px;
    background-color: var(--color-surface);
    border: 1px solid var(--color-border);
    border-radius: 10px;
}

.ship-stat strong {
    display: block;
    font-size: 24px;
    font-weight: 700;
    color: #fff;
    margin-bottom: 4px;
}

.ship-stat span {
    font-size: 14px;
    line-height: 1.6;
    color: var(--color-muted);
}

.legal-callout {
    padding: 20px 24px;
    margin: 32px 0;
    background-color: var(--color-surface);
    border: 1px solid var(--color-border);
    border-left: 3px solid var(--color-accent);
    border-radius: 8px;
}

.legal-callout p {
    margin: 0;
    font-size: 15px;
    line-height: 1.75;
    color: var(--color-text);
}

.legal-contact {
    padding-top: 28px;
    margin-top: 44px;
    border-top: 1px solid var(--color-border);
}

.legal-contact h2 {
    font-size: 18px;
    font-weight: 600;
    margin: 0 0 10px;
    color: #fff;
}

.legal-contact p {
    margin: 0 0 8px;
    font-size: 15px;
    line-height: 1.75;
    color: var(--color-muted);
}

.legal-contact a {
    color: #fff;
    text-decoration: underline;
    text-underline-offset: 3px;
}

@media (max-width: 640px) {
    .legal-page {
        padding: 40px 20px 64px;
    }

    .ship-table th,
    .ship-table td {
        padding: 10px 8px;
        font-size: 14px;
    }
}
`;

const LAST_UPDATED = "12 August 2026";

const Shipping = () => {
    return (
        <div className="legal-page">
            <style>{styles}</style>

            <div className="legal-head">
                <h1>Shipping Policy</h1>
                <p className="legal-updated">Last updated: {LAST_UPDATED}</p>
            </div>

            <p className="legal-intro">
                How and when your order reaches you — delivery timelines, charges,
                tracking, and what happens if something goes wrong on the way.
            </p>

            <div className="ship-highlight">
                <div className="ship-stat">
                    <strong>₹999+</strong>
                    <span>Free standard delivery on orders above this value</span>
                </div>
                <div className="ship-stat">
                    <strong>24 hrs</strong>
                    <span>Typical dispatch time for in-stock items</span>
                </div>
                <div className="ship-stat">
                    <strong>19,000+</strong>
                    <span>PIN codes served across India</span>
                </div>
            </div>

            <div className="legal-section">
                <h2>1. Order processing</h2>
                <p>
                    Orders placed before 2pm IST on a working day are usually dispatched
                    the same day. Orders placed after that, or on a Sunday or public
                    holiday, are dispatched the next working day.
                </p>
                <p>
                    You'll receive a confirmation email when your order is placed, and a
                    second email with tracking details once it leaves our warehouse.
                </p>
            </div>

            <div className="legal-section">
                <h2>2. Delivery timelines and charges</h2>
                <table className="ship-table">
                    <thead>
                        <tr>
                            <th>Destination</th>
                            <th>Estimated delivery</th>
                            <th>Charge</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr><td>Metro cities</td><td>2 – 4 working days</td><td>₹49</td></tr>
                        <tr><td>Other cities and towns</td><td>4 – 6 working days</td><td>₹69</td></tr>
                        <tr><td>Remote and rural PIN codes</td><td>6 – 9 working days</td><td>₹99</td></tr>
                        <tr><td>Orders above ₹999</td><td>As per destination</td><td>Free</td></tr>
                    </tbody>
                </table>
                <p>
                    Timelines are estimates from the date of dispatch, not the date of
                    order, and exclude Sundays and public holidays.
                </p>
            </div>

            <div className="legal-section">
                <h2>3. Delivery coverage</h2>
                <p>
                    We currently deliver across India to serviceable PIN codes. You can
                    check serviceability by entering your PIN code on any product page
                    before checkout. We do not ship internationally at this time.
                </p>
            </div>

            <div className="legal-section">
                <h2>4. Tracking your order</h2>
                <p>
                    Once dispatched, you can follow your parcel from My Account → Orders,
                    or through the tracking link in your dispatch email. Tracking
                    information can take up to 24 hours to become active after dispatch.
                </p>
            </div>

            <div className="legal-section">
                <h2>5. Delivery attempts</h2>
                <p>
                    Our courier partners make up to three delivery attempts. If all three
                    fail, the parcel is returned to us and we refund the order value minus
                    any delivery charges already incurred.
                </p>
                <ul>
                    <li>Please make sure the delivery address and phone number are correct</li>
                    <li>Someone should be available to receive the parcel at that address</li>
                    <li>ID may be requested for high-value or cash-on-delivery orders</li>
                </ul>
            </div>

            <div className="legal-callout">
                <p>
                    If your parcel arrives visibly damaged or tampered with, please refuse
                    the delivery where possible, and contact us within{" "}
                    <strong>48 hours</strong> with photographs. See our{" "}
                    <Link to="/returns">Return &amp; Refund Policy</Link> for how these
                    cases are resolved.
                </p>
            </div>

            <div className="legal-section">
                <h2>6. Delays outside our control</h2>
                <p>
                    Delivery estimates may be affected by weather, strikes, regional
                    restrictions, festive-season volumes, or other events beyond our
                    reasonable control. We will keep you informed where we can, but we
                    cannot guarantee delivery dates in these situations.
                </p>
            </div>

            <div className="legal-section">
                <h2>7. Split shipments</h2>
                <p>
                    Orders containing items stocked in different warehouses may arrive in
                    more than one parcel, on different days, at no extra charge. Each
                    parcel is tracked separately.
                </p>
            </div>

            <div className="legal-section">
                <h2>8. Address changes</h2>
                <p>
                    Delivery addresses can be changed any time before dispatch by
                    contacting support. Once an order has shipped, the address cannot be
                    altered.
                </p>
            </div>

            <div className="legal-contact">
                <h2>Questions about a delivery?</h2>
                <p>
                    Email <a href="mailto:support@doorstep.com">support@doorstep.com</a>{" "}
                    with your order number, or use our{" "}
                    <Link to="/contact">contact form</Link>.
                </p>
                <p>
                    See also our <Link to="/returns">Return &amp; Refund Policy</Link> and{" "}
                    <Link to="/disclaimer">Disclaimer</Link>.
                </p>
            </div>
        </div>
    );
};

export default Shipping;
