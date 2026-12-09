const express = require('express');
const authController = require('./auth.controller');

const router = express.Router();

router.post('/register', authController.register);
router.post('/login', authController.login);
router.post('/login/student', authController.loginStudent);
router.post('/login/staff', authController.loginStaff);
router.post('/login/admin', authController.loginAdmin);

module.exports = router;
