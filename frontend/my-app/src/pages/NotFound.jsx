import React from "react";
import { Link, useLocation } from "react-router-dom";

const styles = `
.nf-page {
    display: flex; flex-direction: column; align-items: center;
    justify-content: center; text-align: center;
    max-width: 620px; margin: 0 auto; padding: 100px 32px 120px;
}
.nf-code {
    font-size: clamp(72px, 16vw, 140px); font-weight: 800;
    letter-spacing: -0.04em; line-height: 1; margin: 0 0 12px;
    color: #fff; opacity: 0.14;
}
.nf-page h1 {
    font-size: clamp(24px, 4vw, 34px); font-weight: 700;
    letter-spacing: -0.02em; margin: 0 0 12px; color: #fff;
}
.nf-page p { margin: 0 0 8px; font-size: 16px; line-height: 1.7; color: var(--color-muted); }
.nf-path {
    display: inline-block; margin: 4px 0 28px; padding: 4px 10px;
    font-family: monospace; font-size: 14px; color: var(--color-text);
    background-color: var(--color-surface);
    border: 1px solid var(--color-border); border-radius: 6px;
    max-width: 100%; overflow-wrap: break-word;
}
.nf-actions { display: flex; flex-wrap: wrap; gap: 12px; justify-content: center; }

@media (max-width: 640px) { .nf-page { padding: 64px 20px 80px; } }
`;

const NotFound = () => {
    const location = useLocation();

    return (
        <div className="nf-page">
            <style>{styles}</style>

            <p className="nf-code">404</p>
            <h1>Page not found</h1>
            <p>We couldn't find anything at</p>
            <code className="nf-path">{location.pathname}</code>

            <div className="nf-actions">
                <Link to="/" className="btn">Go home</Link>
                <Link to="/shop" className="btn-outline">Browse the shop</Link>
                <Link to="/contact" className="btn-outline">Contact us</Link>
            </div>
        </div>
    );
};

export default NotFound;
