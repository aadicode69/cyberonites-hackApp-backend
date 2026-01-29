const prisma = require("../../config/prisma");
const ROLES = require("../../constants/roles");
const { getTimeline } = require("../timeline/timeline.service");

const getDashboardService = async (user) => {
  const currentPhase = await getTimeline();

  const dashboard = {
    user: {
      id: user.id,
      name: user.name,
      role: user.role,
    },
    team: null,
    timeline: {
      currentPhase,
    },
    actions: getAllowedActions(user.role),
    notices: [],
    submission: { status: "NOT_STARTED" },
  };

  if (!user || !user.id) {
    return {
      ok: false,
      message: "Invalid user session",
      data: null,
    };
  }

  const teamMember = await prisma.teamMember.findFirst({
    where: { userId: user.id },
    include: {
      team: {
        include: {
          members: {
            include: { user: true },
          },
        },
      },
    },
  });

  if (teamMember) {
    const team = teamMember.team;

    dashboard.team = {
      id: team.id,
      name: team.name,
      code: team.code,
      status: team.status,
      maxMembers: team.maxMembers,
      members: team.members.map((m) => ({
        userId: m.userId,
        name: m.name,
        email: m.email,
        gender: m.gender,
        role: m.userId === team.leaderId ? "TEAM_LEADER" : "PARTICIPANT",
      })),
    };

    if (team.status === "LOCKED") {
      dashboard.notices.push({
        type: "INFO",
        message:
          "Your team is locked. You can now select problem statements and submit.",
      });
    }

    if (team.status === "DISQUALIFIED") {
      dashboard.notices.push({
        type: "ERROR",
        message: "Your team has been disqualified. No actions are allowed.",
      });
    }
  }

  return {
    ok: true,
    message: "Dashboard data fetched successfully",
    data: dashboard,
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
      { phase: "RESULTS", status: "LOCKED" },
    ],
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
    canDeleteTeam: role === ROLES.SUPER_ADMIN,
  };
};

module.exports = { getDashboardService };
