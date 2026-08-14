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
}
`;

const LAST_UPDATED = "12 August 2026";

const Disclaimer = () => {
    return (
        <div className="legal-page">
            <style>{styles}</style>

            <div className="legal-head">
                <h1>Disclaimer</h1>
                <p className="legal-updated">Last updated: {LAST_UPDATED}</p>
            </div>

            <p className="legal-intro">
                The information and products offered on Doorstep are provided in good
                faith and for general purposes. Please read the following carefully
                before placing an order.
            </p>

            <div className="legal-section">
                <h2>1. Product images and descriptions</h2>
                <p>
                    Product photographs are for illustration only. Colour, texture and
                    packaging may vary from what appears on your screen, partly because
                    displays render colour differently. Dimensions and weights are
                    approximate unless stated otherwise.
                </p>
                <p>
                    We make reasonable efforts to keep descriptions accurate, but we do
                    not warrant that every listing is complete, current, or error-free.
                </p>
            </div>

            <div className="legal-section">
                <h2>2. Pricing and availability</h2>
                <p>
                    Prices are listed in Indian Rupees and are subject to change without
                    notice. Stock levels shown are indicative and are not a guarantee of
                    availability.
                </p>
                <p>
                    If an item is listed at an incorrect price due to a technical or
                    human error, we reserve the right to cancel the order and issue a
                    full refund, whether or not the order has been confirmed.
                </p>
            </div>

            <div className="legal-section">
                <h2>3. Use of products</h2>
                <p>
                    Products must be used for their intended purpose and in line with any
                    manufacturer instructions supplied. Doorstep accepts no liability for
                    injury, loss or damage arising from:
                </p>
                <ul>
                    <li>misuse, alteration, or improper assembly of a product</li>
                    <li>use contrary to the manufacturer's instructions or warnings</li>
                    <li>normal wear and tear, or damage occurring after delivery</li>
                </ul>
            </div>

            <div className="legal-callout">
                <p>
                    Nothing on this site constitutes medical, legal, financial or other
                    professional advice. Where a product relates to health or safety,
                    consult a qualified professional before use.
                </p>
            </div>

            <div className="legal-section">
                <h2>4. External links</h2>
                <p>
                    This site may link to third-party websites — payment providers,
                    delivery partners, or social media platforms. We do not control those
                    sites and are not responsible for their content, accuracy, or privacy
                    practices. Following an external link is at your own risk.
                </p>
            </div>

            <div className="legal-section">
                <h2>5. Third-party sellers</h2>
                <p>
                    Some items may be fulfilled by third-party sellers. Where this is the
                    case, the seller is identified on the product page, and the seller is
                    responsible for the accuracy of their listing and the condition of the
                    goods dispatched.
                </p>
            </div>

            <div className="legal-section">
                <h2>6. Limitation of liability</h2>
                <p>
                    To the fullest extent permitted by law, Doorstep's total liability in
                    respect of any order is limited to the amount actually paid for that
                    order. We are not liable for indirect or consequential losses,
                    including loss of profit, data, or opportunity.
                </p>
                <p>
                    Nothing in this disclaimer limits liability that cannot be excluded
                    under applicable Indian consumer protection law.
                </p>
            </div>

            <div className="legal-section">
                <h2>7. Changes to this disclaimer</h2>
                <p>
                    We may update this page from time to time. The version published here
                    at the moment you place an order is the version that applies to it.
                </p>
            </div>

            <div className="legal-contact">
                <h2>Questions about this disclaimer?</h2>
                <p>
                    Write to <a href="mailto:support@doorstep.com">support@doorstep.com</a>{" "}
                    or use our <Link to="/contact">contact form</Link>.
                </p>
                <p>
                    See also our <Link to="/returns">Return &amp; Refund Policy</Link>.
                </p>
            </div>
        </div>
    );
};

export default Disclaimer;
