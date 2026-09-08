const express = require("express");

const app = express();

const PORT = 3000;


// Middleware
function logger(req, res, next) {
    console.log("Middleware is running");
    console.log("Method:", req.method);
    console.log("URL:", req.url);

    next();
}


// Use middleware
app.use(logger);


// Route 1
app.get("/", (req, res) => {
    res.send("Welcome to Home Page");
});


// Route 2
app.get("/about", (req, res) => {
    res.send("Welcome to About Page");
});


// Start server
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});