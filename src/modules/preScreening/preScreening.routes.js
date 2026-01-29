const router = require("express").Router();
const auth = require("../../middlewares/auth.middleware");
const rbac = require("../../middlewares/rbac.middleware");
const controller = require("./preScreening.controller");
const multer = require("multer");

const upload = multer({
  dest: "uploads/",
  limits: { fileSize: 10 * 1024 * 1024 }
});

router.post(
  "/submit",
  auth,
  rbac("TEAM_LEADER"),
  upload.single("file"),
  controller.submitPreScreening
);

module.exports = router;
