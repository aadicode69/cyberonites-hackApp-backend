const express = require("express");
const router = express.Router();

const auth = require("../../middlewares/auth.middleware");
const controller = require("./timeline.controller");

// 🔹 Get current timeline phase (used by dashboard / frontend)
router.get("/current", auth, controller.getCurrentTimeline);

module.exports = router;
