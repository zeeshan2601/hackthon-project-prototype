// routes/notificationRoutes.js
const express = require("express");
const { getUserNotifications, markAsRead, clearAll } = require("../controllers/notification.controllers.js");
const { authMiddleware } = require("../middlewares/auth.middlewares.js");
const router = express.Router();

router.get("/:userId", authMiddleware, getUserNotifications);
router.patch("/:id/read", authMiddleware, markAsRead);
router.delete("/:userId", authMiddleware, clearAll);

module.exports = router;
