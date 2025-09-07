const express = require('express');
const router = express.Router();
const { signUp, logIn } = require("../controllers/auth.controllers.js");

// routes/authRoutes.js
router.post("/signup", signUp);
router.post("/login", logIn);

module.exports = router;
