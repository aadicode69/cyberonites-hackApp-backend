const router = require("express").Router();
const auth = require("../../middlewares/auth.middleware");
const {allowRoles} = require("../../middlewares/rbac.middleware");
const controller = require("./scoring.controller");
const ROLES = require("../../constants/roles");

// 1. Judge submit / update own score
// 2. Super admin edit any score
// 3. Super admin view all scores

router.post(
  "/:round/:submissionId",
  auth,
  allowRoles(ROLES.JUDGE),
  controller.submitScore
);

router.put(
  "/:round/:submissionId/:judgeId",
  auth,
  allowRoles(ROLES.SUPER_ADMIN),
  controller.superAdminEditScore
);

router.get(
  "/:round",
  auth,
  allowRoles(ROLES.SUPER_ADMIN),
  controller.getAllFinalScores
);

module.exports = router;