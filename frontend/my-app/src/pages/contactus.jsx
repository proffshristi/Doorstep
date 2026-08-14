import React, { useState } from "react";

/* Styles live in this file because nothing else uses them.
   A <style> tag (rather than inline style objects) keeps real CSS
   features available: :hover, :focus, media queries, placeholders. */
const styles = `
.contact-page {
    max-width: 1100px;
    margin: 0 auto;
    padding: 64px 32px 80px;
}

.contact-head {
    max-width: 620px;
    margin-bottom: 48px;
}

.contact-head h1 {
    font-size: clamp(32px, 5vw, 52px);
    font-weight: 800;
    letter-spacing: -0.02em;
    margin: 0 0 12px;
    color: #fff;
}

.contact-head p {
    margin: 0;
    font-size: 17px;
    color: var(--color-muted);
}

.contact-layout {
    display: grid;
    grid-template-columns: 1.3fr 1fr;
    gap: 48px;
    align-items: start;
}

/* ---- form ---- */
.contact-form {
    background-color: var(--color-surface);
    border: 1px solid var(--color-border);
    border-radius: 12px;
    padding: 32px;
}

.contact-field {
    margin-bottom: 20px;
}

.contact-field label {
    display: block;
    margin-bottom: 8px;
    font-size: 14px;
    font-weight: 500;
    color: #fff;
}

.contact-field input,
.contact-field textarea,
.contact-field select {
    width: 100%;
    padding: 12px 14px;
    font-family: inherit;
    font-size: 15px;
    color: var(--color-text);
    background-color: #0f0f0f;
    border: 1px solid var(--color-border);
    border-radius: 8px;
    transition: border-color 0.2s, box-shadow 0.2s;
}

.contact-field textarea {
    min-height: 140px;
    resize: vertical;
}

.contact-field input::placeholder,
.contact-field textarea::placeholder {
    color: #5c5c66;
}

.contact-field input:focus,
.contact-field textarea:focus,
.contact-field select:focus {
    outline: none;
    border-color: #6b6b76;
    box-shadow: 0 0 0 3px rgba(255, 255, 255, 0.06);
}

.contact-error {
    margin: 8px 0 0;
    font-size: 13px;
    color: #f87171;
}

.contact-success {
    margin-bottom: 20px;
    padding: 14px 16px;
    font-size: 14px;
    color: #86efac;
    background-color: rgba(34, 197, 94, 0.1);
    border: 1px solid rgba(34, 197, 94, 0.3);
    border-radius: 8px;
}

.contact-submit {
    width: 100%;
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

.contact-submit:hover {
    background-color: #e5e5e5;
    transform: translateY(-2px);
}

.contact-submit:active {
    transform: translateY(0);
}

/* ---- side panel ---- */
.contact-aside {
    display: flex;
    flex-direction: column;
    gap: 28px;
}

.contact-block h3 {
    margin: 0 0 10px;
    font-size: 15px;
    font-weight: 600;
    color: #fff;
}

.contact-block p,
.contact-block a {
    display: block;
    margin: 0 0 4px;
    font-size: 14px;
    line-height: 1.7;
    color: var(--color-muted);
    text-decoration: none;
}

.contact-block a:hover {
    color: #fff;
    text-decoration: underline;
}

.contact-hours {
    display: flex;
    justify-content: space-between;
    gap: 16px;
    font-size: 14px;
    color: var(--color-muted);
    padding: 6px 0;
    border-bottom: 1px solid var(--color-border);
}

.contact-hours:last-child {
    border-bottom: none;
}

@media (max-width: 820px) {
    .contact-layout {
        grid-template-columns: 1fr;
        gap: 40px;
    }

    .contact-page {
        padding: 40px 20px 64px;
    }

    .contact-form {
        padding: 24px;
    }
}
`;

const TOPICS = [
    "Order status",
    "Returns & refunds",
    "Product question",
    "Payment issue",
    "Something else",
];

const ContactUs = () => {
    const [form, setForm] = useState({
        name: "",
        email: "",
        topic: TOPICS[0],
        message: "",
    });
    const [errors, setErrors] = useState({});
    const [sent, setSent] = useState(false);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setForm((prev) => ({ ...prev, [name]: value }));
        setErrors((prev) => ({ ...prev, [name]: null }));
    };

    const validate = () => {
        const next = {};
        if (!form.name.trim()) next.name = "Please enter your name.";
        if (!form.email.trim()) {
            next.email = "Please enter your email.";
        } else if (!/^\S+@\S+\.\S+$/.test(form.email)) {
            next.email = "That doesn't look like a valid email.";
        }
        if (form.message.trim().length < 10) {
            next.message = "Please give us a little more detail (10+ characters).";
        }
        return next;
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        const found = validate();
        if (Object.keys(found).length) {
            setErrors(found);
            return;
        }
        // No backend endpoint for this yet — see note below the component.
        console.log("Contact form submitted:", form);
        setSent(true);
        setForm({ name: "", email: "", topic: TOPICS[0], message: "" });
    };

    return (
        <div className="contact-page">
            <style>{styles}</style>

            <div className="contact-head">
                <h1>Contact Us</h1>
                <p>
                    Questions about an order, a return, or a product? Send us a
                    message and we'll get back to you within one working day.
                </p>
            </div>

            <div className="contact-layout">
                <form className="contact-form" onSubmit={handleSubmit} noValidate>
                    {sent && (
                        <div className="contact-success">
                            Thanks — your message has been received. We'll reply to your
                            email shortly.
                        </div>
                    )}

                    <div className="contact-field">
                        <label htmlFor="name">Your name</label>
                        <input
                            id="name"
                            name="name"
                            type="text"
                            placeholder="Shristi Mishra"
                            value={form.name}
                            onChange={handleChange}
                        />
                        {errors.name && <p className="contact-error">{errors.name}</p>}
                    </div>

                    <div className="contact-field">
                        <label htmlFor="email">Email address</label>
                        <input
                            id="email"
                            name="email"
                            type="email"
                            placeholder="you@example.com"
                            value={form.email}
                            onChange={handleChange}
                        />
                        {errors.email && <p className="contact-error">{errors.email}</p>}
                    </div>

                    <div className="contact-field">
                        <label htmlFor="topic">What's this about?</label>
                        <select
                            id="topic"
                            name="topic"
                            value={form.topic}
                            onChange={handleChange}
                        >
                            {TOPICS.map((t) => (
                                <option key={t} value={t}>{t}</option>
                            ))}
                        </select>
                    </div>

                    <div className="contact-field">
                        <label htmlFor="message">Message</label>
                        <textarea
                            id="message"
                            name="message"
                            placeholder="Tell us what happened, and include your order number if you have one."
                            value={form.message}
                            onChange={handleChange}
                        />
                        {errors.message && (
                            <p className="contact-error">{errors.message}</p>
                        )}
                    </div>

                    <button type="submit" className="contact-submit">
                        Send message
                    </button>
                </form>

                <aside className="contact-aside">
                    <div className="contact-block">
                        <h3>Email us</h3>
                        <a href="mailto:support@doorstep.com">support@doorstep.com</a>
                        <p>For order issues, include your order number.</p>
                    </div>

                    <div className="contact-block">
                        <h3>Call us</h3>
                        <a href="tel:+911800123456">+91 1800 123 456</a>
                        <p>Toll free from any Indian number.</p>
                    </div>

                    <div className="contact-block">
                        <h3>Support hours</h3>
                        <div className="contact-hours">
                            <span>Monday – Friday</span><span>9am – 7pm</span>
                        </div>
                        <div className="contact-hours">
                            <span>Saturday</span><span>10am – 4pm</span>
                        </div>
                        <div className="contact-hours">
                            <span>Sunday</span><span>Closed</span>
                        </div>
                    </div>

                    <div className="contact-block">
                        <h3>Registered office</h3>
                        <p>
                            Doorstep Retail Pvt. Ltd.<br />
                            Bengaluru, Karnataka 560001<br />
                            India
                        </p>
                    </div>
                </aside>
            </div>
        </div>
    );
};

export default ContactUs;
