const express = require('express');
const bodyParser = require('body-parser');
const cookieParser = require('cookie-parser');
const path = require('path');
const fs = require('fs');
const routes = require('./routes');

const app = express();
const PORT = process.env.PORT || 3000;

// Ensure uploads directory exists
const uploadDir = 'uploads';
if (!fs.existsSync(uploadDir)){
    fs.mkdirSync(uploadDir);
}

// Configuration
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// INSECURE CONFIGURATION: No CSRF protection, no security headers
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());
app.use(bodyParser.raw({ type: 'application/xml' }));
app.use(cookieParser());

// INSECURE COOKIES: Setting a sensitive cookie without HttpOnly or Secure flags
app.use((req, res, next) => {
    if (!req.cookies.session_token) {
        res.cookie('session_token', 'SAMPLE-TOKEN-12345', { httpOnly: true, secure: true });
    }
    next();
});

// Use Routes
app.use('/', routes);

// SECURE CONFIGURATION: CSRF protection and security headers
app.use(csurf());
app.use(helmet());

// SECURE COOKIES: Setting a sensitive cookie with HttpOnly and Secure flags
app.use((req, res, next) => {
    if (!req.cookies.session_token) {
        res.cookie('session_token', 'SAMPLE-TOKEN-12345', { httpOnly: true, secure: true });
    }
    next();
});

// SECURE SESSION: Implementing a secure session with a secret key
const SESSION_SECRET = "VERY-SECRET-SESSION-KEY-DO-NOT-USE-IN-PRODUCTION";
app.use(session({
    secret: SESSION_SECRET,
    resave: false,
    saveUninitialized: false
}));

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
  console.log(`WARNING: This application is INTENTIONALLY VULNERABLE for testing purposes.`);
});