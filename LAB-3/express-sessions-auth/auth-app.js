const express = require('express');
const session = require('express-session');
const bcrypt = require('bcryptjs');
const app = express();
const PORT = 3001;
app.set('view engine', 'ejs');
app.use(express.urlencoded({ extended: true }));
app.use(session({
 secret: 'auth-secret-key',
 resave: false,
 saveUninitialized: false
}));
// Simulated user database with a pre-hashed password ("password123")
const users = [
 { username: 'admin', password: bcrypt.hashSync('password123', 10) }
];
// Middleware to protect routes 
function isAuthenticated(req, res, next) {
 if (req.session.user) {
 return next();
 }
 res.redirect('/login');
 }
// GET login page
app.get('/login', (req, res) => {
 res.render('login', { error: null });
});
// POST login — verify credentials
app.post('/login', (req, res) => {
 const { username, password } = req.body;
 const user = users.find(u => u.username === username);
 if (!user) {
 return res.render('login', { error: 'User not found.' });
 }
 const isMatch = bcrypt.compareSync(password, user.password);
 if (!isMatch) {
 return res.render('login', { error: 'Incorrect password.' });
 }
 // Authentication successful — store user in session
 req.session.user = username;
 res.redirect('/dashboard');
});
// Protected dashboard route
app.get('/dashboard', isAuthenticated, (req, res) => {
 res.render('dashboard', { username: req.session.user });
});
// Logout
app.get('/logout', (req, res) => {
 req.session.destroy(() => {
 res.redirect('/login');
 });
});
app.listen(PORT, () => {
 console.log(`Server running at http://localhost:${PORT}`);
});