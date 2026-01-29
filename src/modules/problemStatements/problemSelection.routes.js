const express = require("express");
const router = express.Router();

const auth = require("../../middlewares/auth.middleware");
const { allowRoles } = require("../../middlewares/rbac.middleware");
const { selectProblemController } = require("./problemSelection.controller");

router.post(
  "/:round/select",
  auth,
  allowRoles("TEAM_LEADER"),
  selectProblemController
);

module.exports = router;
