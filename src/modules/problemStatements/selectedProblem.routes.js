const express = require("express");
const router = express.Router();

const controller = require("./selectedProblem.controller");
const auth = require("../../middlewares/auth.middleware");
const { allowRoles } = require("../../middlewares/rbac.middleware");

router.get(
  "/:round/selected",
  auth,
  allowRoles("TEAM_LEADER", "PARTICIPANT"),
  controller.getSelectedProblem
);

module.exports = router;
