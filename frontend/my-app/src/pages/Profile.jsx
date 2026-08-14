import React, { useState, useEffect, useContext } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import { AuthContext } from "../context/Authcontext";
import { authFetch, formatPrice, formatDate } from "../utils/api";

const styles = `
.pf-page { max-width: 950px; margin: 0 auto; padding: 48px 32px 88px; }

.pf-head {
    display: flex; align-items: center; gap: 20px;
    padding-bottom: 28px; margin-bottom: 32px;
    border-bottom: 1px solid var(--color-border);
}
.pf-avatar {
    display: flex; align-items: center; justify-content: center;
    width: 64px; height: 64px; flex-shrink: 0;
    font-size: 26px; font-weight: 700; color: #0a0a0a;
    background-color: #fff; border-radius: 50%;
}
.pf-head h1 {
    font-size: clamp(24px, 3.5vw, 34px); font-weight: 700;
    letter-spacing: -0.02em; margin: 0 0 4px; color: #fff;
}
.pf-head p { margin: 0; font-size: 15px; color: var(--color-muted); }

.pf-role {
    display: inline-block; margin-top: 8px; padding: 3px 10px;
    font-size: 12px; font-weight: 500; text-transform: uppercase;
    letter-spacing: 0.06em; color: var(--color-accent);
    background-color: rgba(245,158,11,0.12);
    border: 1px solid rgba(245,158,11,0.3); border-radius: 999px;
}

.pf-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 24px; margin-bottom: 32px; }
.pf-card {
    padding: 24px; background-color: var(--color-surface);
    border: 1px solid var(--color-border); border-radius: 12px;
}
.pf-card h2 { margin: 0 0 18px; font-size: 17px; font-weight: 600; color: #fff; }

.pf-row {
    display: flex; justify-content: space-between; gap: 16px;
    padding: 10px 0; font-size: 14px;
    border-bottom: 1px solid var(--color-border);
}
.pf-row:last-child { border-bottom: none; }
.pf-row dt { color: var(--color-muted); margin: 0; }
.pf-row dd { color: var(--color-text); margin: 0; text-align: right; word-break: break-word; }

.pf-stats { display: flex; gap: 16px; }
.pf-stat { flex: 1; }
.pf-stat strong { display: block; font-size: 26px; font-weight: 700; color: #fff; }
.pf-stat span { font-size: 13px; color: var(--color-muted); }

.pf-recent {
    display: flex; justify-content: space-between; gap: 12px;
    padding: 12px 0; font-size: 14px; color: var(--color-muted);
    border-bottom: 1px solid var(--color-border);
}
.pf-recent:last-child { border-bottom: none; }
.pf-recent a { color: #fff; text-decoration: none; font-family: monospace; }
.pf-recent a:hover { text-decoration: underline; }

.pf-actions { display: flex; flex-wrap: wrap; gap: 12px; }
.pf-logout {
    padding: 11px 22px; font-family: inherit; font-size: 15px; font-weight: 500;
    color: #f87171; background: none; border: 1px solid rgba(248,113,113,0.4);
    border-radius: 8px; cursor: pointer; transition: background-color 0.2s, color 0.2s;
}
.pf-logout:hover { background-color: rgba(248,113,113,0.12); color: #fca5a5; }

@media (max-width: 760px) {
    .pf-grid { grid-template-columns: 1fr; }
    .pf-page { padding: 32px 20px 64px; }
}
`;

const Profile = () => {
    const { user, logout } = useContext(AuthContext);
    const navigate = useNavigate();

    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (!user) return;
        const load = async () => {
            try {
                const data = await authFetch("/api/order/myorder");
                setOrders(Array.isArray(data) ? data : []);
            } catch (err) {
                console.error(err);
            } finally {
                setLoading(false);
            }
        };
        load();
    }, [user]);

    if (!user) {
        return <Navigate to="/login" state={{ from: "/profile" }} replace />;
    }

    const handleLogout = () => {
        logout();
        navigate("/");
    };

    const totalSpent = orders.reduce((s, o) => s + (o.totalAmount || 0), 0);
    const initial = (user.name || "?").charAt(0).toUpperCase();

    return (
        <div className="pf-page">
            <style>{styles}</style>

            <div className="pf-head">
                <div className="pf-avatar">{initial}</div>
                <div>
                    <h1>{user.name || "Your account"}</h1>
                    <p>{user.email || ""}</p>
                    {user.role === "admin" && <span className="pf-role">Admin</span>}
                </div>
            </div>

            <div className="pf-grid">
                <div className="pf-card">
                    <h2>Account details</h2>
                    <dl>
                        <div className="pf-row"><dt>Name</dt><dd>{user.name || "—"}</dd></div>
                        <div className="pf-row"><dt>Email</dt><dd>{user.email || "—"}</dd></div>
                        <div className="pf-row"><dt>Role</dt><dd>{user.role || "user"}</dd></div>
                        <div className="pf-row">
                            <dt>User ID</dt>
                            <dd style={{ fontFamily: "monospace", fontSize: 13 }}>{user._id}</dd>
                        </div>
                    </dl>
                </div>

                <div className="pf-card">
                    <h2>Order activity</h2>
                    {loading ? (
                        <div className="spinner" style={{ margin: "20px auto" }} />
                    ) : (
                        <div className="pf-stats">
                            <div className="pf-stat">
                                <strong>{orders.length}</strong>
                                <span>Orders placed</span>
                            </div>
                            <div className="pf-stat">
                                <strong>{formatPrice(totalSpent)}</strong>
                                <span>Total spent</span>
                            </div>
                        </div>
                    )}
                </div>
            </div>

            <div className="pf-card" style={{ marginBottom: 32 }}>
                <h2>Recent orders</h2>
                {loading ? (
                    <div className="spinner" style={{ margin: "20px auto" }} />
                ) : orders.length === 0 ? (
                    <p style={{ color: "var(--color-muted)", margin: 0 }}>
                        No orders yet. <Link to="/shop" style={{ color: "#fff" }}>Start shopping</Link>.
                    </p>
                ) : (
                    [...orders].reverse().slice(0, 5).map((o) => (
                        <div className="pf-recent" key={o._id}>
                            <Link to="/orders">{o._id.slice(-10)}</Link>
                            <span>{formatDate(o.createdAt)}</span>
                            <span>{o.status || "pending"}</span>
                            <span style={{ color: "#fff" }}>{formatPrice(o.totalAmount)}</span>
                        </div>
                    ))
                )}
            </div>

            <div className="pf-actions">
                <Link to="/orders" className="btn">View all orders</Link>
                {user.role === "admin" && (
                    <Link to="/admin" className="btn-outline">Admin dashboard</Link>
                )}
                <button className="pf-logout" onClick={handleLogout}>Log out</button>
            </div>
        </div>
    );
};

export default Profile;
