const express = require('express');
const cookieParser = require('cookie-parser');
const session = require('express-session');
const app = express();
const PORT = 3000;
app.use(cookieParser());
app.use(session({
 secret: 'my-secret-key', // used to sign the session ID cookie
 resave: false,
 saveUninitialized: false,
 cookie: { maxAge: 60000 } // session cookie expires in 60 seconds
}));
// --- Plain Cookie Demo ---
app.get('/set-cookie', (req, res) => {
 res.cookie('username', 'GuestUser', { maxAge: 900000 });
 res.send('Cookie has been set! <a href="/get-cookie">Check cookie</a>');
});
app.get('/get-cookie', (req, res) => {
 const username = req.cookies.username;
 res.send(username ? `Cookie value: ${username}` : 'No cookie found.');
});
// --- Session Demo ---
app.get('/visit', (req, res) => {
 if (req.session.views) {
 req.session.views++;
 res.send(`You have visited this page ${req.session.views} times.`);
 } else {
 req.session.views = 1;
 res.send('Welcome! This is your first visit.');
 }
});
app.get('/destroy-session', (req, res) => {
 req.session.destroy(() => {
 res.send('Session destroyed. <a href="/visit">Visit again</a>');
 });
});
app.listen(PORT, () => {
 console.log(`Server running at http://localhost:${PORT}`);
});
