const express = require("express");
const app = express();

const PORT = 3000;

// 1. Defining a basic route
app.get("/", (req, res) => {
    res.send("Welcome to Fullstack Web Development");
});

// 2. Handling different routes
app.get("/about", (req, res) => {
    res.send("This is About Page");
});

app.get("/home", (req, res) => {
    res.send("This is Home Page");
});

app.get("/login", (req, res) => {
    res.send("This is Login Page");
});

// 3. Route Parameter
// Example: http://localhost:3000/users/101
app.get("/users/:id", (req, res) => {
    const userId = req.params.id;

    res.send(`User ID is: ${userId}`);
});

// 4. Multiple Route Parameters
// Example: http://localhost:3000/users/101/products/50
app.get("/users/:userId/products/:productId", (req, res) => {
    const userId = req.params.userId;
    const productId = req.params.productId;

    res.send(`User ID: ${userId}, Product ID: ${productId}`);
});

// 5. Query Parameter
// Example: http://localhost:3000/search?name=Laptop
app.get("/search", (req, res) => {
    const name = req.query.name;

    res.send(`You searched for: ${name}`);
});

// 6. Multiple Query Parameters
// Example: http://localhost:3000/products/search?category=mobile&sort=price
app.get("/products/search", (req, res) => {
    const category = req.query.category;
    const sort = req.query.sort;

    res.send(`Category: ${category}, Sort: ${sort}`);
});

// 7. URL Building
app.get("/profile", (req, res) => {
    const userId = 101;

    const profileURL = `/users/${userId}`;

    res.send(`
        <h2>Profile</h2>
        <p>User ID: ${userId}</p>
        <a href="${profileURL}">View User</a>
    `);
});

// 8. Start Server
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});