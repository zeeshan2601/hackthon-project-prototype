// routes/donorRoutes.js
const express = require("express");
const { getDonors } = require("../controllers/donar.controllers.js");
const { authMiddleware } = require("../middlewares/auth.middlewares.js");
const router = express.Router();

router.get("/", authMiddleware, getDonors);

module.exports = router;
