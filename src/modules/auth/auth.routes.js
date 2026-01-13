const express = require("express");
const controller = require("./auth.controller");
const authMiddleware = require("../../middlewares/auth.middleware");
const { allowRoles } = require("../../middlewares/rbac.middleware");
const { Role } = require("@prisma/client");

const router = express.Router();

router.post("/register", controller.register);
router.post("/login", controller.login);
router.post("/refresh", controller.refresh);
router.post("/logout", controller.logout);

router.post(
  "/force-logout/:userId",
  authMiddleware,
  allowRoles(Role.SUPER_ADMIN),
  controller.forceLogout
);

router.get("/verify-email", controller.verifyEmail);

module.exports = router;
