const router = require("express").Router();
const auth = require("../../middlewares/auth.middleware");
const { allowRoles } = require("../../middlewares/rbac.middleware");
const ROLES = require("../../constants/roles");
const controller = require("./announcement.controller");
const multer = require("multer");

const upload = multer({ storage: multer.memoryStorage() });

router.post(
  "/send",
  auth,
  allowRoles(ROLES.ADMIN, ROLES.SUPER_ADMIN),
  upload.single("htmlFile"),
  controller.sendAnnouncement
);

module.exports = router;
