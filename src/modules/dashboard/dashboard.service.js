const prisma = require("../../config/prisma");
const ROLES = require("../../constants/roles");

const getDashboardService = async (user) => {
  const dashboard = {
    user: {
      id: user.id,
      name: user.name,
      role: user.role
    },
    team: null,
    timeline: getHackathonTimeline(),
    actions: getAllowedActions(user.role),
    notices: [],
    submission: { status: "NOT_STARTED" }
  };

  const teamMember = await prisma.teamMember.findUnique({
    where: { userId: user.id },
    include: {
      team: {
        include: {
          members: {
            include: { user: true }
          }
        }
      }
    }
  });

  if (teamMember) {
    const team = teamMember.team;

    dashboard.team = {
      id: team.id,
      name: team.name,
      code: team.status === "ACTIVE" ? team.code : null,
      status: team.status,
      maxMembers: team.maxMembers,
      members: team.members.map(m => ({
        id: m.user.id,
        name: m.user.name,
        role: m.user.role
      }))
    };

    if (team.status !== "ACTIVE") {
      dashboard.notices.push({
        type: "WARNING",
        message: "Your team is locked or disqualified. No changes are allowed."
      });
    }
  }

  return {
    ok: true,
    message: "Dashboard data fetched successfully",
    data: dashboard
  };
};

/* ---------------- HELPERS ---------------- */

const getHackathonTimeline = () => {
  return {
    currentPhase: "TEAM_FORMATION",
    phases: [
      { phase: "REGISTRATION", status: "COMPLETED" },
      { phase: "TEAM_FORMATION", status: "ACTIVE" },
      { phase: "IDEA_SUBMISSION", status: "LOCKED" },
      { phase: "DEVELOPMENT", status: "LOCKED" },
      { phase: "FINAL_SUBMISSION", status: "LOCKED" },
      { phase: "JUDGING", status: "LOCKED" },
      { phase: "RESULTS", status: "LOCKED" }
    ]
  };
};

const getAllowedActions = (role) => {
  return {
    canCreateTeam: role === ROLES.PARTICIPANT,
    canJoinTeam: role === ROLES.PARTICIPANT,
    canRemoveMember: role === ROLES.TEAM_LEADER,
    canLockTeam: role === ROLES.TEAM_LEADER,
    canDisqualifyTeam: role === ROLES.ADMIN || role === ROLES.SUPER_ADMIN,
    canForceRemoveMember: role === ROLES.SUPER_ADMIN,
    canForceLockTeam: role === ROLES.SUPER_ADMIN,
    canChangeLeader: role === ROLES.SUPER_ADMIN,
    canDeleteTeam: role === ROLES.SUPER_ADMIN
  };
};

module.exports = { getDashboardService };
