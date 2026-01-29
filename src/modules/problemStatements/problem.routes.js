const express = require("express");
const router = express.Router();
const controller = require("./problem.controller");
const auth = require("../../middlewares/auth.middleware");
const { allowRoles } = require("../../middlewares/rbac.middleware");

router.get("/:round", auth, controller.getProblems);
router.post("/:round/release", auth, allowRoles("ADMIN", "SUPER_ADMIN"), controller.releaseRound);
router.post("/:round/unrelease", auth, allowRoles("ADMIN", "SUPER_ADMIN"), controller.unreleaseRound);
module.exports = router;
