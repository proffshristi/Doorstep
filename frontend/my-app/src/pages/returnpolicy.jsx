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

/* numbered "how to return" steps */
.return-steps {
    list-style: none;
    counter-reset: step;
    margin: 0;
    padding: 0;
}

.return-steps li {
    position: relative;
    padding-left: 46px;
    margin-bottom: 22px;
}

.return-steps li::before {
    counter-increment: step;
    content: counter(step);
    position: absolute;
    left: 0;
    top: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    width: 30px;
    height: 30px;
    font-size: 14px;
    font-weight: 600;
    color: #0a0a0a;
    background-color: #fff;
    border-radius: 50%;
}

.return-steps strong {
    display: block;
    margin-bottom: 2px;
    color: #fff;
    font-weight: 600;
}

/* eligibility table */
.return-table {
    width: 100%;
    border-collapse: collapse;
    margin: 8px 0 12px;
    font-size: 15px;
}

.return-table th,
.return-table td {
    padding: 12px 14px;
    text-align: left;
    border-bottom: 1px solid var(--color-border);
    color: var(--color-muted);
}

.return-table th {
    font-weight: 600;
    color: #fff;
    background-color: var(--color-surface);
}

.return-table td:last-child {
    white-space: nowrap;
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

    .return-table th,
    .return-table td {
        padding: 10px 8px;
        font-size: 14px;
    }
}
`;

const LAST_UPDATED = "12 August 2026";

const ReturnPolicy = () => {
    return (
        <div className="legal-page">
            <style>{styles}</style>

            <div className="legal-head">
                <h1>Return &amp; Refund Policy</h1>
                <p className="legal-updated">Last updated: {LAST_UPDATED}</p>
            </div>

            <p className="legal-intro">
                If something isn't right, you can return most items within 7 days of
                delivery. This page explains what qualifies, how to start a return, and
                when to expect your refund.
            </p>

            <div className="legal-section">
                <h2>Return window by category</h2>
                <table className="return-table">
                    <thead>
                        <tr>
                            <th>Category</th>
                            <th>Return window</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr><td>Clothing &amp; accessories</td><td>7 days</td></tr>
                        <tr><td>Home &amp; kitchen</td><td>7 days</td></tr>
                        <tr><td>Electronics</td><td>7 days</td></tr>
                        <tr><td>Personal care &amp; cosmetics</td><td>Not returnable</td></tr>
                        <tr><td>Perishables &amp; groceries</td><td>Not returnable</td></tr>
                    </tbody>
                </table>
                <p>
                    The window starts on the day your order is marked delivered.
                </p>
            </div>

            <div className="legal-section">
                <h2>What can be returned</h2>
                <p>To be eligible, the item must be:</p>
                <ul>
                    <li>unused, unwashed, and in its original condition</li>
                    <li>in its original packaging, with all tags and labels attached</li>
                    <li>accompanied by any free gifts or accessories that came with it</li>
                    <li>supported by the original invoice or order number</li>
                </ul>
            </div>

            <div className="legal-section">
                <h2>What cannot be returned</h2>
                <ul>
                    <li>personal care, cosmetics, innerwear and other hygiene-sensitive goods</li>
                    <li>perishable items, including food and fresh produce</li>
                    <li>items marked <strong>Final Sale</strong> on the product page</li>
                    <li>digital products and gift cards</li>
                    <li>items damaged through use, or returned without their packaging</li>
                </ul>
            </div>

            <div className="legal-callout">
                <p>
                    Received something damaged, defective, or simply the wrong item?
                    Contact us within <strong>48 hours</strong> of delivery with photographs.
                    These cases are replaced or refunded in full, including delivery
                    charges, and the exclusions above do not apply.
                </p>
            </div>

            <div className="legal-section">
                <h2>How to start a return</h2>
                <ol className="return-steps">
                    <li>
                        <strong>Raise a request</strong>
                        Go to My Account → Orders, choose the item, and select "Return".
                        You can also email us with your order number.
                    </li>
                    <li>
                        <strong>Wait for confirmation</strong>
                        We'll review the request and email you within 24 hours with either
                        a pickup slot or a return shipping address.
                    </li>
                    <li>
                        <strong>Pack the item</strong>
                        Repack it in its original packaging with all tags and the invoice
                        inside.
                    </li>
                    <li>
                        <strong>Hand it over</strong>
                        Give the parcel to our pickup partner, or ship it to the address
                        provided and share the tracking number with us.
                    </li>
                </ol>
            </div>

            <div className="legal-section">
                <h2>Refunds</h2>
                <p>
                    Once the returned item reaches our warehouse, we inspect it within
                    2 working days. If it passes inspection, the refund is issued to your
                    original payment method:
                </p>
                <ul>
                    <li>UPI and wallets — 1 to 3 working days</li>
                    <li>Credit and debit cards — 5 to 7 working days</li>
                    <li>Net banking — 3 to 5 working days</li>
                    <li>Cash on delivery — to your bank account, 5 to 7 working days</li>
                </ul>
                <p>
                    The exact credit date depends on your bank, which we do not control.
                </p>
            </div>

            <div className="legal-section">
                <h2>Return shipping charges</h2>
                <p>
                    Returns caused by a damaged, defective, or incorrect item are free.
                    For change-of-mind returns, a pickup fee of ₹79 is deducted from the
                    refund. Original delivery charges are non-refundable except where the
                    fault was ours.
                </p>
            </div>

            <div className="legal-section">
                <h2>Exchanges</h2>
                <p>
                    We currently exchange for size or colour on clothing and footwear,
                    subject to stock. If your preferred variant is unavailable, we process
                    it as a return and refund instead.
                </p>
            </div>

            <div className="legal-section">
                <h2>Cancellations</h2>
                <p>
                    Orders can be cancelled free of charge any time before dispatch. Once
                    an order has shipped, it must be handled as a return under the terms
                    above.
                </p>
            </div>

            <div className="legal-contact">
                <h2>Need help with a return?</h2>
                <p>
                    Email <a href="mailto:support@doorstep.com">support@doorstep.com</a>{" "}
                    with your order number, or use our{" "}
                    <Link to="/contact">contact form</Link>.
                </p>
                <p>
                    See also our <Link to="/disclaimer">Disclaimer</Link>.
                </p>
            </div>
        </div>
    );
};

export default ReturnPolicy;
