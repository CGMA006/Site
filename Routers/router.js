const express = require('express');
const router = express.Router();
const authController = require('../Controllers/authController');

// Connect POST /submit to the controller
router.post('/submit', authController.submitForm);

module.exports = router;
