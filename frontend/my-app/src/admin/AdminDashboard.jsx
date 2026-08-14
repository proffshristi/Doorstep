import React, { useState, useEffect, useContext } from "react";
import { Navigate } from "react-router-dom";
import { AuthContext } from "../context/Authcontext";
import { authFetch, formatPrice, formatDate } from "../utils/api";

const styles = `
.ad-page { max-width: 1200px; margin: 0 auto; padding: 40px 32px 88px; }

/* ---- header ---- */
.ad-head {
    display: flex; flex-wrap: wrap; align-items: center;
    justify-content: space-between; gap: 16px;
    padding: 26px 28px; margin-bottom: 32px;
    border: 1px solid var(--color-border); border-radius: 16px;
    background:
        radial-gradient(ellipse 60% 120% at 12% 0%, rgba(245,158,11,0.12) 0%, transparent 60%),
        var(--color-surface);
}
.ad-head h1 {
    font-size: clamp(26px, 3.5vw, 36px); font-weight: 700;
    letter-spacing: -0.02em; margin: 0 0 6px; color: #fff;
}
.ad-sub { margin: 0; font-size: 15px; color: var(--color-muted); }
.ad-whoami {
    display: flex; align-items: center; gap: 10px;
    padding: 8px 14px 8px 8px;
    background-color: rgba(255,255,255,0.05);
    border: 1px solid var(--color-border); border-radius: 999px;
}
.ad-whoami-avatar {
    display: flex; align-items: center; justify-content: center;
    width: 30px; height: 30px; font-size: 13px; font-weight: 700;
    color: #0a0a0a; background: linear-gradient(140deg,#fff 0%,#d4d4d8 100%);
    border-radius: 50%;
}
.ad-whoami-name { font-size: 14px; font-weight: 500; color: #fff; }
.ad-whoami-role {
    font-size: 11px; text-transform: uppercase; letter-spacing: 0.07em;
    color: var(--color-accent);
}

/* ---- stat tiles ---- */
.ad-stats {
    display: grid; grid-template-columns: repeat(auto-fit, minmax(210px, 1fr));
    gap: 18px; margin-bottom: 40px;
}
.ad-stat {
    position: relative; overflow: hidden;
    padding: 22px 24px; background-color: var(--color-surface);
    border: 1px solid var(--color-border); border-radius: 14px;
    transition: transform 0.25s ease, border-color 0.25s ease;
}
.ad-stat:hover { transform: translateY(-3px); border-color: #3f3f46; }
/* coloured rule along the top of each tile */
.ad-stat::before {
    content: ""; position: absolute; inset: 0 0 auto 0; height: 3px;
    background: var(--tile, #fff);
}
.ad-stat-icon {
    display: flex; align-items: center; justify-content: center;
    width: 36px; height: 36px; margin-bottom: 14px; border-radius: 10px;
    color: var(--tile, #fff); background-color: rgba(255,255,255,0.06);
}
.ad-stat span {
    display: block; margin-bottom: 6px; font-size: 12px;
    text-transform: uppercase; letter-spacing: 0.07em; color: var(--color-muted);
}
.ad-stat strong {
    font-size: 30px; font-weight: 700; color: #fff; letter-spacing: -0.02em;
}

/* ---- section ---- */
.ad-section { margin-bottom: 40px; }
.ad-section-head {
    display: flex; flex-wrap: wrap; align-items: baseline;
    justify-content: space-between; gap: 12px; margin-bottom: 18px;
}
.ad-section h2 { margin: 0; font-size: 20px; font-weight: 600; color: #fff; }
.ad-count { font-size: 14px; color: var(--color-muted); }

/* ---- table ---- */
.ad-table-wrap {
    overflow-x: auto; background-color: var(--color-surface);
    border: 1px solid var(--color-border); border-radius: 14px;
}
.ad-table { width: 100%; border-collapse: collapse; font-size: 14px; min-width: 760px; }
.ad-table th {
    padding: 13px 18px; text-align: left; font-size: 12px; font-weight: 600;
    text-transform: uppercase; letter-spacing: 0.06em; color: var(--color-muted);
    background-color: rgba(255,255,255,0.03);
    border-bottom: 1px solid var(--color-border); white-space: nowrap;
}
.ad-table td {
    padding: 15px 18px; color: var(--color-muted);
    border-bottom: 1px solid var(--color-border);
}
.ad-table tbody tr { transition: background-color 0.2s; }
.ad-table tbody tr:hover { background-color: rgba(255,255,255,0.025); }
.ad-table tr:last-child td { border-bottom: none; }
.ad-mono {
    font-family: monospace; font-size: 13px; color: var(--color-text);
}

.ad-customer { display: flex; align-items: center; gap: 10px; }
.ad-customer-avatar {
    display: flex; align-items: center; justify-content: center;
    width: 28px; height: 28px; flex-shrink: 0;
    font-size: 12px; font-weight: 700; color: #0a0a0a;
    background: linear-gradient(140deg,#fff 0%,#d4d4d8 100%); border-radius: 50%;
}
.ad-amount { color: #fff; font-weight: 600; }

/* status dot in front of the select */
.ad-status-cell { display: flex; align-items: center; gap: 10px; }
.ad-dot { width: 8px; height: 8px; border-radius: 50%; flex-shrink: 0; }
.ad-dot.pending { background-color: #f59e0b; box-shadow: 0 0 0 3px rgba(245,158,11,0.18); }
.ad-dot.shipped { background-color: #3b82f6; box-shadow: 0 0 0 3px rgba(59,130,246,0.18); }
.ad-dot.delivered { background-color: #22c55e; box-shadow: 0 0 0 3px rgba(34,197,94,0.18); }

.ad-status-select {
    padding: 7px 10px; font-family: inherit; font-size: 13px;
    color: var(--color-text); background-color: #0f0f0f;
    border: 1px solid var(--color-border); border-radius: 7px; cursor: pointer;
    transition: border-color 0.2s;
}
.ad-status-select:hover { border-color: #6b6b76; }
.ad-status-select:focus { outline: none; border-color: #fff; }

/* ---- messages ---- */
.ad-alert, .ad-note {
    display: flex; align-items: center; gap: 10px;
    padding: 14px 16px; margin-bottom: 24px; font-size: 14px;
    border-radius: 10px;
}
.ad-alert {
    color: #f87171; background-color: rgba(248,113,113,0.1);
    border: 1px solid rgba(248,113,113,0.3);
}
.ad-note {
    color: #86efac; background-color: rgba(34,197,94,0.1);
    border: 1px solid rgba(34,197,94,0.3);
}
.ad-empty { padding: 56px 24px; text-align: center; color: var(--color-muted); }

@media (max-width: 640px) {
    .ad-page { padding: 28px 20px 64px; }
    .ad-head { padding: 20px; }
}
`;

/* tile colour + icon per stat */
const ICONS = {
    revenue: "M12 1v22M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6",
    orders: "M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4zM3 6h18M16 10a4 4 0 0 1-8 0",
    products: "M20 7 12 3 4 7m16 0-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4",
    users: "M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75",
};

const StatTile = ({ label, value, icon, color }) => (
    <div className="ad-stat" style={{ "--tile": color }}>
        <div className="ad-stat-icon">
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none"
                 stroke="currentColor" strokeWidth="2" strokeLinecap="round"
                 strokeLinejoin="round">
                <path d={ICONS[icon]} />
            </svg>
        </div>
        <span>{label}</span>
        <strong>{value}</strong>
    </div>
);

const AdminDashboard = () => {
    const { user } = useContext(AuthContext);

    const [stats, setStats] = useState(null);
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [notice, setNotice] = useState("");

    useEffect(() => {
        if (!user || user.role !== "admin") return;
        const load = async () => {
            try {
                const [statsData, ordersData] = await Promise.all([
                    authFetch("/api/analytics"),
                    authFetch("/api/order"),
                ]);
                setStats(statsData);
                setOrders(Array.isArray(ordersData) ? ordersData : []);
            } catch (err) {
                console.error(err);
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };
        load();
    }, [user]);

    if (!user) {
        return <Navigate to="/login" state={{ from: "/admin" }} replace />;
    }
    if (user.role !== "admin") {
        return <Navigate to="/" replace />;
    }

    const handleStatusChange = async (orderId, status) => {
        setNotice("");
        setError("");
        try {
            await authFetch(`/api/order/${orderId}/status`, {
                method: "PUT",
                body: JSON.stringify({ status }),
            });
            setOrders((prev) =>
                prev.map((o) => (o._id === orderId ? { ...o, status } : o))
            );
            setNotice(`Order ${orderId.slice(-8)} marked as ${status}.`);
        } catch (err) {
            console.error(err);
            setError(err.message);
        }
    };

    return (
        <div className="ad-page">
            <style>{styles}</style>

            <div className="ad-head">
                <div>
                    <h1>Admin dashboard</h1>
                    <p className="ad-sub">Store overview and order management.</p>
                </div>
                <div className="ad-whoami">
                    <span className="ad-whoami-avatar">
                        {(user.name || "A").charAt(0).toUpperCase()}
                    </span>
                    <span>
                        <span className="ad-whoami-name">{user.name}</span><br />
                        <span className="ad-whoami-role">Administrator</span>
                    </span>
                </div>
            </div>

            {error && <div className="ad-alert">{error}</div>}
            {notice && <div className="ad-note">{notice}</div>}

            {loading && <div className="spinner" />}

            {!loading && stats && (
                <div className="ad-stats">
                    <StatTile label="Revenue" icon="revenue" color="#22c55e"
                        value={formatPrice(stats.totalRevenue)} />
                    <StatTile label="Orders" icon="orders" color="#3b82f6"
                        value={stats.totalOrder ?? 0} />
                    <StatTile label="Products" icon="products" color="#f59e0b"
                        value={stats.totalProduct ?? 0} />
                    <StatTile label="Customers" icon="users" color="#a78bfa"
                        value={stats.totalUsers ?? 0} />
                </div>
            )}

            {!loading && (
                <div className="ad-section">
                    <div className="ad-section-head">
                        <h2>All orders</h2>
                        <span className="ad-count">
                            {orders.length} {orders.length === 1 ? "order" : "orders"}
                        </span>
                    </div>
                    <div className="ad-table-wrap">
                        {orders.length === 0 ? (
                            <p className="ad-empty">No orders yet.</p>
                        ) : (
                            <table className="ad-table">
                                <thead>
                                    <tr>
                                        <th>Order ID</th>
                                        <th>Customer</th>
                                        <th>Placed</th>
                                        <th>Items</th>
                                        <th>Total</th>
                                        <th>Status</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {[...orders].reverse().map((o) => (
                                        <tr key={o._id}>
                                            <td className="ad-mono">{o._id.slice(-10)}</td>
                                            <td>
                                                <span className="ad-customer">
                                                    <span className="ad-customer-avatar">
                                                        {(o.user?.name || "?").charAt(0).toUpperCase()}
                                                    </span>
                                                    {o.user?.name || "—"}
                                                </span>
                                            </td>
                                            <td>{formatDate(o.createdAt)}</td>
                                            <td>{(o.products || []).length}</td>
                                            <td className="ad-amount">
                                                {formatPrice(o.totalAmount)}
                                            </td>
                                            <td>
                                                <span className="ad-status-cell">
                                                    <span className={`ad-dot ${o.status || "pending"}`} />
                                                    <select
                                                        className="ad-status-select"
                                                        value={o.status || "pending"}
                                                        onChange={(e) =>
                                                            handleStatusChange(o._id, e.target.value)
                                                        }
                                                    >
                                                        <option value="pending">Pending</option>
                                                        <option value="shipped">Shipped</option>
                                                        <option value="delivered">Delivered</option>
                                                    </select>
                                                </span>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        )}
                    </div>
                </div>
            )}
        </div>
    );
};

export default AdminDashboard;
