const express = require('express');
const router = express.Router();

const { SignupController, LoginController } = require('../controllers/authControllers.js');

// Authentication routes
router.post('/signup', SignupController);
router.post('/login', LoginController);

module.exports = router;