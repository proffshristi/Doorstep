import React, { useState, useContext } from "react";
import { useNavigate, Link } from "react-router-dom";
import { AuthContext } from "../context/Authcontext";

/* Page-local styles, same pattern as the other pages. */
const styles = `
.auth-container {
    display: flex;
    justify-content: center;
    padding: 64px 24px 88px;
}

.registration-form {
    width: 100%;
    max-width: 420px;
    padding: 32px;
    background-color: var(--color-surface);
    border: 1px solid var(--color-border);
    border-radius: 12px;
}

.registration-form h2 {
    margin: 0 0 24px;
    font-size: 28px;
    font-weight: 700;
    color: #fff;
}

.auth-field {
    margin-bottom: 18px;
}

.auth-field label {
    display: block;
    margin-bottom: 8px;
    font-size: 14px;
    font-weight: 500;
    color: #fff;
}

.auth-field input {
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

.auth-field input::placeholder {
    color: #5c5c66;
}

.auth-field input:focus {
    outline: none;
    border-color: #6b6b76;
    box-shadow: 0 0 0 3px rgba(255, 255, 255, 0.06);
}

.auth-error {
    margin: 0 0 18px;
    padding: 12px 14px;
    font-size: 14px;
    color: #f87171;
    background-color: rgba(248, 113, 113, 0.1);
    border: 1px solid rgba(248, 113, 113, 0.3);
    border-radius: 8px;
}

.auth-submit {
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

.auth-submit:hover:not(:disabled) {
    background-color: #e5e5e5;
    transform: translateY(-2px);
}

.auth-submit:disabled {
    opacity: 0.6;
    cursor: not-allowed;
}

.auth-alt {
    margin: 20px 0 0;
    font-size: 14px;
    text-align: center;
    color: var(--color-muted);
}

.auth-alt a {
    color: #fff;
    text-decoration: underline;
    text-underline-offset: 3px;
}
`;

const Register = () => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const { login } = useContext(AuthContext);
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');

        if (password.length < 6) {
            setError("Password must be at least 6 characters.");
            return;
        }

        setLoading(true);
        try {
            const res = await fetch('/api/auth/register', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ name, email, password })
            });

            const data = await res.json();

            if (res.ok) {
                login(data);
                navigate('/');
            } else {
                setError(data.message || "Registration failed. Please try again.");
            }
        } catch (err) {
            console.error(err);
            setError("Could not reach the server. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="auth-container">
            <style>{styles}</style>

            <form onSubmit={handleSubmit} className="registration-form">
                <h2>Register</h2>

                {error && <p className="auth-error">{error}</p>}

                <div className="auth-field">
                    <label htmlFor="name">Full name</label>
                    <input
                        id="name"
                        name="name"
                        type="text"
                        placeholder="Shristi Mishra"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        required
                    />
                </div>

                <div className="auth-field">
                    <label htmlFor="email">Email address</label>
                    <input
                        id="email"
                        name="email"
                        type="email"
                        placeholder="you@example.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                    />
                </div>

                <div className="auth-field">
                    <label htmlFor="password">Password</label>
                    <input
                        id="password"
                        name="password"
                        type="password"
                        placeholder="At least 6 characters"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                    />
                </div>

                <button type="submit" className="auth-submit" disabled={loading}>
                    {loading ? "Creating account..." : "Create account"}
                </button>

                <p className="auth-alt">
                    Already have an account? <Link to="/login">Log in</Link>
                </p>
            </form>
        </div>
    )
}

export default Register;
