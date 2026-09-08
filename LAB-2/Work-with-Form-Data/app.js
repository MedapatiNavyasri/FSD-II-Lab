const express = require('express');
const app = express();
const PORT = 3000;
app.set('view engine', 'ejs');
app.set('views', './views');
// Middleware to parse form data (URL-encoded)
app.use(express.urlencoded({ extended: true }));
// Middleware to parse JSON data (useful for APIs)
app.use(express.json());
// GET route to display the form
app.get('/form', (req, res) => {
 res.render('form');
});
// POST route to handle form submission
app.post('/register', (req, res) => {
 const { name, email, branch } = req.body;
 console.log('Received form data:', req.body);
 res.render('result', { name, email, branch });
});
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});