const express = require("express");

const app = express();

app.set("view engine", "ejs");
app.use(express.urlencoded({ extended: true }));

let resources = [];

// Home page - display resources
app.get("/", (req, res) => {
    res.render("index", { resources: resources });
});

// POST - Accept/Add data
app.post("/resource", (req, res) => {
    const resource = {
        id: resources.length + 1,
        name: req.body.name
    };

    resources.push(resource);
    res.redirect("/");
});

// GET - Retrieve a specified resource
app.get("/resource/:id", (req, res) => {
    const id = parseInt(req.params.id);

    const resource = resources.find(r => r.id === id);

    if (resource) {
        res.send(resource);
    } else {
        res.status(404).send("Resource not found");
    }
});

// DELETE - Delete a specified resource
app.delete("/resource/:id", (req, res) => {
    const id = parseInt(req.params.id);

    resources = resources.filter(r => r.id !== id);

    res.send("Resource deleted successfully");
});

app.listen(3000, () => {
    console.log("Server running at http://localhost:3000");
});