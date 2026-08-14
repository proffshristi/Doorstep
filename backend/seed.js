/**
 * Dev seed script — wipes users, products and orders, then inserts dummy data.
 *
 *   node seed.js
 *
 * WARNING: this deletes every document in those three collections on whatever
 * database MONGO_URI points at. Only run it against a dev database.
 *
 * All seeded users share the password: password123
 */

const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const dotenv = require("dotenv");

const User = require("./model/user");
const Product = require("./model/Products");
const Order = require("./model/Order");

dotenv.config();

const PASSWORD = "password123";

const productSeed = [
    {
        name: "Wireless Mouse",
        description: "Ergonomic 2.4GHz wireless mouse with silent clicks.",
        price: 799,
        category: "electronics",
        stock: 120,
        imagesurl: ["https://picsum.photos/seed/mouse/600/600"],
        reviews: 42,
        rating: 4.3,
    },
    {
        name: "Mechanical Keyboard",
        description: "65% hot-swappable mechanical keyboard, brown switches.",
        price: 4499,
        category: "electronics",
        stock: 35,
        imagesurl: ["https://picsum.photos/seed/keyboard/600/600"],
        reviews: 18,
        rating: 4.7,
    },
    {
        name: "Noise Cancelling Headphones",
        description: "Over-ear ANC headphones with 30 hour battery life.",
        price: 8999,
        category: "electronics",
        stock: 12,
        imagesurl: ["https://picsum.photos/seed/headphones/600/600"],
        reviews: 96,
        rating: 4.5,
    },
    {
        name: "Cotton T-Shirt",
        description: "Regular fit 100% combed cotton crew neck tee.",
        price: 599,
        category: "clothing",
        stock: 200,
        imagesurl: ["https://picsum.photos/seed/tshirt/600/600"],
        reviews: 73,
        rating: 4.1,
    },
    {
        name: "Running Shoes",
        description: "Lightweight road running shoes with cushioned midsole.",
        price: 3299,
        category: "footwear",
        stock: 48,
        imagesurl: ["https://picsum.photos/seed/shoes/600/600"],
        reviews: 55,
        rating: 4.4,
    },
    {
        name: "Stainless Steel Water Bottle",
        description: "1L vacuum insulated bottle, keeps drinks cold 24 hours.",
        price: 1199,
        category: "kitchen",
        stock: 90,
        imagesurl: ["https://picsum.photos/seed/bottle/600/600"],
        reviews: 31,
        rating: 4.2,
    },
    {
        name: "Ceramic Coffee Mug",
        description: "350ml matte finish ceramic mug, microwave safe.",
        price: 449,
        category: "kitchen",
        stock: 150,
        imagesurl: ["https://picsum.photos/seed/mug/600/600"],
        reviews: 12,
        rating: 3.9,
    },
    {
        name: "Cotton Backpack",
        description: "22L canvas backpack with padded laptop sleeve.",
        price: 2199,
        category: "accessories",
        stock: 0,
        imagesurl: ["https://picsum.photos/seed/backpack/600/600"],
        reviews: 27,
        rating: 4.0,
    },
];

const addresses = [
    {
        name: "Shristi Mishra",
        street: "12 MG Road",
        city: "Bengaluru",
        postalCode: 560001,
        country: "India",
    },
    {
        name: "Rahul Verma",
        street: "88 Park Street",
        city: "Kolkata",
        postalCode: 700016,
        country: "India",
    },
    {
        name: "Aisha Khan",
        street: "5 Linking Road",
        city: "Mumbai",
        postalCode: 400050,
        country: "India",
    },
];

// Builds one order from a list of [product, quantity] pairs so totalAmount
// always matches the line items instead of being hardcoded.
const buildOrder = ({ user, items, address, status, paymentId }) => {
    const products = items.map(([product, quantity]) => ({
        productID: product._id,
        quantity,
        price: product.price,
    }));

    const totalAmount = products.reduce(
        (sum, line) => sum + line.price * line.quantity,
        0
    );

    return { user: user._id, products, totalAmount, address, status, paymentId };
};

const seed = async () => {
    if (!process.env.MONGO_URI) {
        console.error("MONGO_URI is not set — check your .env file.");
        process.exit(1);
    }

    await mongoose.connect(process.env.MONGO_URI);
    console.log(`connected to ${mongoose.connection.name}`);

    await Promise.all([
        User.deleteMany({}),
        Product.deleteMany({}),
        Order.deleteMany({}),
    ]);
    console.log("cleared users, products and orders");

    // Hashed the same way authcontroller does, so these accounts can log in.
    const salt = await bcrypt.genSalt(10);
    const password = await bcrypt.hash(PASSWORD, salt);

    const users = await User.create([
        { name: "Admin", email: "admin@doorstep.com", password, role: "admin", verified: true },
        { name: "Shristi Mishra", email: "shristi@example.com", password, role: "user", verified: true },
        { name: "Rahul Verma", email: "rahul@example.com", password, role: "user", verified: true },
        { name: "Aisha Khan", email: "aisha@example.com", password, role: "user", verified: true },
    ]);
    console.log(`inserted ${users.length} users`);

    const products = await Product.create(productSeed);
    console.log(`inserted ${products.length} products`);

    const [, shristi, rahul, aisha] = users;
    const [mouse, keyboard, headphones, tshirt, shoes, bottle, mug] = products;

    // Mixed statuses, and two orders left unpaid (no paymentId) so the
    // analytics revenue query has something to actually filter out.
    const orders = await Order.create([
        buildOrder({
            user: shristi,
            items: [[keyboard, 1], [mouse, 2]],
            address: addresses[0],
            status: "delivered",
            paymentId: "pay_dummy_A1B2C3",
        }),
        buildOrder({
            user: shristi,
            items: [[mug, 4]],
            address: addresses[0],
            status: "shipped",
            paymentId: "pay_dummy_D4E5F6",
        }),
        buildOrder({
            user: rahul,
            items: [[headphones, 1], [bottle, 1]],
            address: addresses[1],
            status: "delivered",
            paymentId: "pay_dummy_G7H8I9",
        }),
        buildOrder({
            user: rahul,
            items: [[tshirt, 3]],
            address: addresses[1],
            status: "pending",
        }),
        buildOrder({
            user: aisha,
            items: [[shoes, 1], [tshirt, 2]],
            address: addresses[2],
            status: "shipped",
            paymentId: "pay_dummy_J1K2L3",
        }),
        buildOrder({
            user: aisha,
            items: [[bottle, 2], [mug, 1]],
            address: addresses[2],
            status: "pending",
        }),
    ]);
    console.log(`inserted ${orders.length} orders`);

    const paid = orders.filter((o) => o.paymentId);
    const revenue = paid.reduce((sum, o) => sum + o.totalAmount, 0);
    const allRevenue = orders.reduce((sum, o) => sum + o.totalAmount, 0);

    console.log("\n--- expected analytics ---");
    console.log(`totalUsers (role 'user'): ${users.length - 1}`);
    console.log(`totalProduct:             ${products.length}`);
    console.log(`totalOrder:               ${orders.length}`);
    console.log(`revenue, paid only:       ${revenue}`);
    console.log(`revenue, all orders:      ${allRevenue}`);
    console.log(`\nlogin with any seeded email, password: ${PASSWORD}`);

    await mongoose.disconnect();
};

seed().catch(async (error) => {
    console.error("seed failed:", error.message);
    await mongoose.disconnect();
    process.exit(1);
});
