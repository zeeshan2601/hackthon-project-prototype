// routes/requestRoutes.js
const express = require("express");
const { acceptRequest, rejectRequest } = require("../controllers/request.controllers.js");
const { authMiddleware } = require("../middlewares/auth.middlewares.js");
const router = express.Router();

router.post("/accept", authMiddleware, acceptRequest);
router.post("/reject", authMiddleware, rejectRequest);

module.exports = router;
