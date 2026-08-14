import React, { useState, useEffect, useMemo } from "react";
import ProductCard from "../components/ProductCard";
import "../styles/product.css";

const styles = `
.shop-page { max-width: 1250px; margin: 0 auto; padding: 48px 32px 88px; }

.shop-head { margin-bottom: 28px; }
.shop-head h1 {
    font-size: clamp(28px, 4vw, 40px); font-weight: 700;
    letter-spacing: -0.02em; margin: 0 0 8px; color: #fff;
}
.shop-head p { margin: 0; color: var(--color-muted); }

/* filter bar */
.shop-controls {
    display: flex; flex-wrap: wrap; gap: 12px; align-items: center;
    padding: 16px; margin-bottom: 28px;
    background-color: var(--color-surface);
    border: 1px solid var(--color-border); border-radius: 12px;
}
.shop-search { flex: 1; min-width: 220px; position: relative; }
.shop-search input {
    width: 100%; padding: 11px 14px; font-family: inherit; font-size: 15px;
    color: var(--color-text); background-color: #0f0f0f;
    border: 1px solid var(--color-border); border-radius: 8px;
    transition: border-color 0.2s, box-shadow 0.2s;
}
.shop-search input::placeholder { color: #5c5c66; }
.shop-search input:focus {
    outline: none; border-color: #6b6b76;
    box-shadow: 0 0 0 3px rgba(255,255,255,0.06);
}
.shop-select {
    padding: 11px 14px; font-family: inherit; font-size: 14px;
    color: var(--color-text); background-color: #0f0f0f;
    border: 1px solid var(--color-border); border-radius: 8px; cursor: pointer;
}
.shop-select:focus { outline: none; border-color: #6b6b76; }

/* category chips */
.shop-chips { display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 24px; }
.shop-chip {
    padding: 7px 15px; font-family: inherit; font-size: 14px;
    color: var(--color-muted); background: none;
    border: 1px solid var(--color-border); border-radius: 999px;
    cursor: pointer; transition: color 0.2s, border-color 0.2s, background-color 0.2s;
}
.shop-chip:hover { color: #fff; border-color: #6b6b76; }
.shop-chip.is-active {
    color: #0a0a0a; background-color: #fff; border-color: #fff; font-weight: 500;
}

.shop-count { margin: 0 0 20px; font-size: 14px; color: var(--color-muted); }

/* skeletons while loading */
.shop-skeletons {
    display: grid; grid-template-columns: repeat(auto-fill, minmax(240px, 1fr)); gap: 24px;
}
.shop-skeleton-card {
    border: 1px solid var(--color-border); border-radius: 10px; overflow: hidden;
}
.shop-skeleton-card .skeleton:first-child { height: 220px; border-radius: 0; }
.shop-skeleton-body { padding: 16px; display: flex; flex-direction: column; gap: 10px; }

.shop-message {
    padding: 64px 24px; text-align: center;
    background-color: var(--color-surface);
    border: 1px solid var(--color-border); border-radius: 12px;
}
.shop-message h2 { margin: 0 0 10px; font-size: 20px; color: #fff; }
.shop-message p { margin: 0 0 20px; color: var(--color-muted); }

@media (max-width: 640px) {
    .shop-page { padding: 32px 20px 64px; }
    .shop-controls { padding: 12px; }
}
`;

const SORTS = {
    newest: "Newest first",
    "price-asc": "Price: low to high",
    "price-desc": "Price: high to low",
    rating: "Top rated",
    name: "Name (A–Z)",
};

const Shop = () => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const [search, setSearch] = useState("");
    const [category, setCategory] = useState("all");
    const [sort, setSort] = useState("newest");

    useEffect(() => {
        const fetchProducts = async () => {
            try {
                const res = await fetch("/api/product");
                if (!res.ok) throw new Error(`Request failed: ${res.status}`);
                const data = await res.json();
                setProducts(Array.isArray(data) ? data : []);
            } catch (err) {
                console.error(err);
                setError("We couldn't load the products. Please try again.");
            } finally {
                setLoading(false);
            }
        };
        fetchProducts();
    }, []);

    /* Unique category list, built from whatever the API actually returned. */
    const categories = useMemo(() => {
        const found = products
            .map((p) => p.category)
            .filter(Boolean);
        return ["all", ...Array.from(new Set(found))];
    }, [products]);

    const visible = useMemo(() => {
        let list = [...products];

        if (category !== "all") {
            list = list.filter((p) => p.category === category);
        }

        const term = search.trim().toLowerCase();
        if (term) {
            list = list.filter(
                (p) =>
                    p.name?.toLowerCase().includes(term) ||
                    p.description?.toLowerCase().includes(term)
            );
        }

        switch (sort) {
            case "price-asc":
                list.sort((a, b) => (a.price || 0) - (b.price || 0));
                break;
            case "price-desc":
                list.sort((a, b) => (b.price || 0) - (a.price || 0));
                break;
            case "rating":
                list.sort((a, b) => (b.rating || 0) - (a.rating || 0));
                break;
            case "name":
                list.sort((a, b) => (a.name || "").localeCompare(b.name || ""));
                break;
            default:
                list.sort(
                    (a, b) => new Date(b.createdAt || 0) - new Date(a.createdAt || 0)
                );
        }

        return list;
    }, [products, category, search, sort]);

    const resetFilters = () => {
        setSearch("");
        setCategory("all");
        setSort("newest");
    };

    return (
        <div className="shop-page">
            <style>{styles}</style>

            <div className="shop-head">
                <h1>Shop</h1>
                <p>Browse everything we have in stock.</p>
            </div>

            {loading && (
                <div className="shop-skeletons">
                    {Array.from({ length: 8 }).map((_, i) => (
                        <div className="shop-skeleton-card" key={i}>
                            <div className="skeleton" />
                            <div className="shop-skeleton-body">
                                <div className="skeleton" style={{ height: 16, width: "80%" }} />
                                <div className="skeleton" style={{ height: 20, width: "40%" }} />
                                <div className="skeleton" style={{ height: 32, width: "50%" }} />
                            </div>
                        </div>
                    ))}
                </div>
            )}

            {!loading && error && (
                <div className="shop-message">
                    <h2>Something went wrong</h2>
                    <p>{error}</p>
                    <button className="btn" onClick={() => window.location.reload()}>
                        Try again
                    </button>
                </div>
            )}

            {!loading && !error && products.length === 0 && (
                <div className="shop-message">
                    <h2>No products yet</h2>
                    <p>Nothing has been added to the store so far. Check back soon.</p>
                </div>
            )}

            {!loading && !error && products.length > 0 && (
                <>
                    <div className="shop-controls">
                        <div className="shop-search">
                            <input
                                type="search"
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                placeholder="Search products..."
                                aria-label="Search products"
                            />
                        </div>

                        <select
                            className="shop-select"
                            value={sort}
                            onChange={(e) => setSort(e.target.value)}
                            aria-label="Sort products"
                        >
                            {Object.entries(SORTS).map(([value, label]) => (
                                <option key={value} value={value}>{label}</option>
                            ))}
                        </select>
                    </div>

                    {categories.length > 1 && (
                        <div className="shop-chips">
                            {categories.map((c) => (
                                <button
                                    key={c}
                                    className={`shop-chip ${category === c ? "is-active" : ""}`}
                                    onClick={() => setCategory(c)}
                                >
                                    {c === "all" ? "All" : c}
                                </button>
                            ))}
                        </div>
                    )}

                    <p className="shop-count">
                        {visible.length} {visible.length === 1 ? "product" : "products"}
                        {category !== "all" && ` in ${category}`}
                    </p>

                    {visible.length === 0 ? (
                        <div className="shop-message">
                            <h2>No matches</h2>
                            <p>Nothing matched your search or filters.</p>
                            <button className="btn" onClick={resetFilters}>
                                Clear filters
                            </button>
                        </div>
                    ) : (
                        <div className="product-grid">
                            {visible.map((product) => (
                                <ProductCard key={product._id} product={product} />
                            ))}
                        </div>
                    )}
                </>
            )}
        </div>
    );
};

export default Shop;
