/* Small helpers shared by the pages that talk to protected endpoints. */

export const getStoredUser = () => {
    try {
        const raw = localStorage.getItem("userInfo");
        return raw ? JSON.parse(raw) : null;
    } catch {
        return null;
    }
};

/* fetch() with the JWT attached. Throws an Error carrying the server's
   message so callers can just try/catch and show err.message. */
export const authFetch = async (url, options = {}) => {
    const user = getStoredUser();
    const res = await fetch(url, {
        ...options,
        headers: {
            "Content-Type": "application/json",
            ...(user?.token ? { Authorization: `Bearer ${user.token}` } : {}),
            ...options.headers,
        },
    });

    const data = await res.json().catch(() => null);

    if (!res.ok) {
        throw new Error(data?.message || `Request failed (${res.status})`);
    }
    return data;
};

/* Loads Razorpay's checkout widget on demand. Resolves true once the
   script is available, false if it can't be reached. */
export const loadRazorpayScript = () =>
    new Promise((resolve) => {
        if (window.Razorpay) return resolve(true);

        const script = document.createElement("script");
        script.src = "https://checkout.razorpay.com/v1/checkout.js";
        script.onload = () => resolve(true);
        script.onerror = () => resolve(false);
        document.body.appendChild(script);
    });

export const formatPrice = (n) => `₹${Number(n || 0).toFixed(2)}`;

export const formatDate = (value) =>
    value
        ? new Date(value).toLocaleDateString("en-IN", {
              day: "numeric",
              month: "short",
              year: "numeric",
          })
        : "";
