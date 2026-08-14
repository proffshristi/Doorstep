import React from "react";
import { Link } from "react-router-dom";
import "../styles/footer.css";

const socials = [
    {
        name: "Instagram",
        href: "https://instagram.com",
        path: "M12 2.2c3.2 0 3.6 0 4.9.07 1.2.05 1.8.25 2.2.42.6.2 1 .48 1.4.9.4.4.7.8.9 1.4.17.4.37 1 .42 2.2.06 1.3.07 1.7.07 4.9s0 3.6-.07 4.9c-.05 1.2-.25 1.8-.42 2.2-.2.6-.5 1-.9 1.4-.4.4-.8.7-1.4.9-.4.17-1 .37-2.2.42-1.3.06-1.7.07-4.9.07s-3.6 0-4.9-.07c-1.2-.05-1.8-.25-2.2-.42-.6-.2-1-.5-1.4-.9-.4-.4-.7-.8-.9-1.4-.17-.4-.37-1-.42-2.2C2.2 15.6 2.2 15.2 2.2 12s0-3.6.07-4.9c.05-1.2.25-1.8.42-2.2.2-.6.5-1 .9-1.4.4-.4.8-.7 1.4-.9.4-.17 1-.37 2.2-.42C8.4 2.2 8.8 2.2 12 2.2zm0 3.4a6.4 6.4 0 100 12.8 6.4 6.4 0 000-12.8zm0 10.6a4.2 4.2 0 110-8.4 4.2 4.2 0 010 8.4zm8.1-10.9a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0z",
    },
    {
        name: "X",
        href: "https://x.com",
        path: "M18.9 2H22l-6.8 7.8L23.2 22h-6.3l-4.9-6.5L6.3 22H3.2l7.3-8.3L2.5 2h6.4l4.5 5.9L18.9 2zm-1.1 18h1.7L7.3 3.7H5.5L17.8 20z",
    },
    {
        name: "Facebook",
        href: "https://facebook.com",
        path: "M22 12a10 10 0 10-11.6 9.9v-7H7.9V12h2.5V9.8c0-2.5 1.5-3.9 3.8-3.9 1.1 0 2.2.2 2.2.2v2.5h-1.3c-1.2 0-1.6.8-1.6 1.6V12h2.8l-.4 2.9h-2.4v7A10 10 0 0022 12z",
    },
    {
        name: "YouTube",
        href: "https://youtube.com",
        path: "M23 12s0-3.2-.4-4.8a2.5 2.5 0 00-1.8-1.8C19.2 5 12 5 12 5s-7.2 0-8.8.4a2.5 2.5 0 00-1.8 1.8C1 8.8 1 12 1 12s0 3.2.4 4.8a2.5 2.5 0 001.8 1.8C4.8 19 12 19 12 19s7.2 0 8.8-.4a2.5 2.5 0 001.8-1.8C23 15.2 23 12 23 12zM9.8 15.1V8.9l6 3.1-6 3.1z",
    },
];

const Footer = () => {
    const year = new Date().getFullYear();

    return (
        <footer className="footer">
            <div className="footer-columns">
                <div className="footer-column">
                    <h4>Contact Us</h4>
                    <ul>
                        <li><a href="mailto:support@doorstep.com">support@doorstep.com</a></li>
                        <li><a href="tel:+911800123456">+91 1800 123 456</a></li>
                    </ul>
                    <p className="footer-note">
                        Customer care, Monday to Saturday, 9am – 7pm IST.
                    </p>
                    <Link to="/contact" className="footer-link-strong">Send us a message →</Link>
                </div>

                <div className="footer-column">
                    <h4>Shipping &amp; Returns</h4>
                    <ul>
                        <li><Link to="/shipping">Shipping Policy</Link></li>
                        <li><Link to="/returns">Return &amp; Refund Policy</Link></li>
                        <li><Link to="/track-order">Track Your Order</Link></li>
                    </ul>
                    <p className="footer-note">
                        Free delivery over ₹999. Returns accepted within 7 days of delivery.
                    </p>
                </div>

                <div className="footer-column">
                    <h4>Disclaimer</h4>
                    <p className="footer-note">
                        Product images are for illustration only and may differ from the
                        item delivered. Prices and availability are subject to change
                        without notice. Doorstep is not liable for damage caused by misuse
                        of any product.
                    </p>
                    <Link to="/disclaimer" className="footer-link-strong">Read full disclaimer →</Link>
                </div>

                <div className="footer-column">
                    <h4>Follow Us</h4>
                    <div className="social-links">
                        {socials.map((s) => (
                            <a
                                key={s.name}
                                href={s.href}
                                target="_blank"
                                rel="noreferrer"
                                aria-label={s.name}
                                title={s.name}
                            >
                                <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">
                                    <path d={s.path} />
                                </svg>
                            </a>
                        ))}
                    </div>
                    <p className="footer-note">
                        Follow along for new arrivals, offers and restock alerts.
                    </p>
                </div>
            </div>

            <div className="footer-bottom">
                <p>&copy; {year} Doorstep. All rights reserved.</p>
                <ul className="footer-legal">
                    <li><Link to="/disclaimer">Disclaimer</Link></li>
                    <li><Link to="/shipping">Shipping</Link></li>
                    <li><Link to="/returns">Returns</Link></li>
                    <li><Link to="/contact">Contact Us</Link></li>
                </ul>
            </div>
        </footer>
    )
}

export default Footer
