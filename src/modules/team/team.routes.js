const express = require("express");
const router = express.Router();

const authMiddleware = require("../../middlewares/auth.middleware");
const { allowRoles } = require("../../middlewares/rbac.middleware");
const ROLES = require("../../constants/roles");

const {
  createTeam,
  joinTeam,
  removeTeamMember,
  lockTeam,
  disqualifyTeam,
  forceRemoveMember,
  forceLockTeam,
  changeTeamLeader,
  deleteTeam,
} = require("./team.controller");

// PARTICIPANT
router.post(
  "/create",
  authMiddleware,
  allowRoles(ROLES.PARTICIPANT),
  createTeam
);

router.post("/join", authMiddleware, allowRoles(ROLES.PARTICIPANT), joinTeam);

// TEAM_LEADER
router.post(
  "/remove-member",
  authMiddleware,
  allowRoles(ROLES.TEAM_LEADER),
  removeTeamMember
);

router.post("/lock", authMiddleware, allowRoles(ROLES.TEAM_LEADER), lockTeam);

// ADMIN + SUPER_ADMIN
router.post(
  "/admin/disqualify",
  authMiddleware,
  allowRoles(ROLES.ADMIN, ROLES.SUPER_ADMIN),
  disqualifyTeam
);

// SUPER_ADMIN ONLY
router.post(
  "/admin/force-remove-member",
  authMiddleware,
  allowRoles(ROLES.SUPER_ADMIN),
  forceRemoveMember
);

router.post(
  "/admin/force-lock",
  authMiddleware,
  allowRoles(ROLES.SUPER_ADMIN),
  forceLockTeam
);

router.post(
  "/admin/change-leader",
  authMiddleware,
  allowRoles(ROLES.SUPER_ADMIN),
  changeTeamLeader
);

router.delete(
  "/admin/delete",
  authMiddleware,
  allowRoles(ROLES.SUPER_ADMIN),
  deleteTeam
);

module.exports = router;
