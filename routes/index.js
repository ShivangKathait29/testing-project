const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');
const vulns = require('../controllers/vulnerabilityController');

// Multer configuration for insecure file upload (no validation)
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, 'uploads/');
  },
  filename: function (req, file, cb) {
    // AUTHENTICATION WEAKNESS: Predictable file names or no authorization
    cb(null, file.originalname);
  }
});
const upload = multer({ storage: storage });

router.get('/', (req, res) => {
    res.render('index');
});

router.post('/login', vulns.login);
router.get('/ping', vulns.ping);
router.get('/search', vulns.search);
router.get('/redirect', vulns.redirect);
router.get('/readfile', vulns.readFile);
router.post('/upload', upload.single('file'), vulns.uploadFile);
router.post('/xml-import', vulns.xmlImport);
router.get('/deserialize', vulns.deserialize);
router.get('/fetch-url', vulns.fetchUrl);
router.post('/update-profile', vulns.updateProfile);
router.get('/user/:id', vulns.getUser);
router.post('/update-settings', vulns.updateSettings);
router.get('/debug-info', vulns.debugInfo);

module.exports = router;
