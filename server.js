const express = require('express');
const bodyParser = require('body-parser');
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

// Use Routes
app.use('/', routes);

// HARDCODED SECRET: Secret for session (though session not implemented yet, the secret is there)
const SESSION_SECRET = "VERY-SECRET-SESSION-KEY-DO-NOT-USE-IN-PRODUCTION";

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
  console.log(`WARNING: This application is INTENTIONALLY VULNERABLE for testing purposes.`);
});
