const router = require("express").Router();
const auth = require("../../middlewares/auth.middleware");
const rbac = require("../../middlewares/rbac.middleware");
const controller = require("./submissions.controller");

router.get(
  "/pre-screening",
  auth,
  rbac("ADMIN", "SUPER_ADMIN"),
  controller.getAllPreScreeningSubmissions
);

router.get(
  "/pre-screening/:submissionId/download",
  auth,
  rbac("ADMIN", "SUPER_ADMIN"),
  controller.downloadSubmission
);

module.exports = router;
