const prisma = require("../../config/prisma");
const { generateTeamCode } = require("../../utils/teamCode.util");

const createTeamService = async (userId, name, maxMembers) => {
  if (!name || !maxMembers) {
    return {
      ok: false,
      message: "Team name and team size are required",
      data: null,
    };
  }

  if (maxMembers < 3 || maxMembers > 5) {
    return {
      ok: false,
      message: "Team size must be between 3 and 5",
      data: null,
    };
  }

  const existingMembership = await prisma.teamMember.findUnique({
    where: { userId },
  });

  if (existingMembership) {
    return { ok: false, message: "You are already part of a team", data: null };
  }

  let code;
  while (true) {
    code = generateTeamCode();
    const exists = await prisma.team.findUnique({ where: { code } });
    if (!exists) break;
  }

  const user = await prisma.user.findUnique({ where: { id: userId } });

  const team = await prisma.team.create({
    data: {
      name,
      code,
      leaderId: userId,
      maxMembers,
      members: {
        create: {
          userId,
          name: user.name,
          email: user.email,
          gender: user.gender,
        },
      },
    },
  });

  await prisma.user.update({
    where: { id: userId },
    data: { role: "TEAM_LEADER" },
  });

  return {
    ok: true,
    message: "Team created successfully",
    data: {
      teamId: team.id,
      teamCode: team.code,
    },
  };
};

const joinTeamService = async (userId, teamCode) => {
  if (!teamCode) {
    return { ok: false, message: "Team code is required", data: null };
  }

  const existingMembership = await prisma.teamMember.findUnique({
    where: { userId },
  });

  if (existingMembership) {
    return { ok: false, message: "You are already part of a team", data: null };
  }

  const team = await prisma.team.findUnique({
    where: { code: teamCode },
    include: { members: true },
  });

  if (!team) {
    return { ok: false, message: "Invalid team code", data: null };
  }

  if (team.status !== "ACTIVE") {
    return { ok: false, message: "Team is locked", data: null };
  }

  if (team.members.length >= team.maxMembers) {
    return { ok: false, message: "Team is already full", data: null };
  }

  const user = await prisma.user.findUnique({ where: { id: userId } });

  await prisma.teamMember.create({
    data: {
      teamId: team.id,
      userId,
      name: user.name,
      email: user.email,
      gender: user.gender,
    },
  });

  return {
    ok: true,
    message: "Successfully joined the team",
    data: {
      teamId: team.id,
      teamName: team.name,
    },
  };
};

const removeTeamMemberService = async (leaderId, memberUserId) => {
  if (!memberUserId) {
    return { ok: false, message: "Member user id is required", data: null };
  }

  const team = await prisma.team.findFirst({
    where: { leaderId },
    include: { members: true },
  });

  if (!team) {
    return { ok: false, message: "You are not leading any team", data: null };
  }

  if (team.status !== "ACTIVE") {
    return {
      ok: false,
      message: "Team is locked. Members cannot be removed",
      data: null,
    };
  }

  if (leaderId === memberUserId) {
    return {
      ok: false,
      message: "Team leader cannot remove himself",
      data: null,
    };
  }

  const memberExists = team.members.some((m) => m.userId === memberUserId);

  if (!memberExists) {
    return { ok: false, message: "User is not part of your team", data: null };
  }

  await prisma.teamMember.delete({
    where: { userId: memberUserId },
  });

  await prisma.user.update({
    where: { id: memberUserId },
    data: { role: "PARTICIPANT" },
  });

  return {
    ok: true,
    message: "Team member removed successfully",
    data: null,
  };
};

const lockTeamService = async (leaderId) => {
  const team = await prisma.team.findFirst({
    where: { leaderId },
  });

  if (!team) {
    return { ok: false, message: "You are not leading any team", data: null };
  }

  if (team.status !== "ACTIVE") {
    return { ok: false, message: "Team is already locked", data: null };
  }

  await prisma.team.update({
    where: { id: team.id },
    data: { status: "LOCKED" },
  });

  return {
    ok: true,
    message: "Team locked successfully. No further changes allowed",
    data: null,
  };
};

const disqualifyTeamService = async (actorRole, teamId, reason) => {
  if (!teamId) {
    return { ok: false, message: "Team id is required", data: null };
  }

  const team = await prisma.team.findUnique({ where: { id: teamId } });

  if (!team) {
    return { ok: false, message: "Team not found", data: null };
  }

  if (team.status === "DISQUALIFIED") {
    return { ok: false, message: "Team is already disqualified", data: null };
  }

  await prisma.team.update({
    where: { id: teamId },
    data: { status: "DISQUALIFIED" },
  });

  return {
    ok: true,
    message: "Team disqualified successfully",
    data: null,
  };
};

const forceRemoveMemberService = async (teamId, memberUserId) => {
  if (!teamId || !memberUserId) {
    return {
      ok: false,
      message: "Team id and member id are required",
      data: null,
    };
  }

  const team = await prisma.team.findUnique({
    where: { id: teamId },
    include: { members: true },
  });

  if (!team) {
    return { ok: false, message: "Team not found", data: null };
  }

  if (team.leaderId === memberUserId) {
    return { ok: false, message: "Cannot remove team leader", data: null };
  }

  const exists = team.members.some((m) => m.userId === memberUserId);
  if (!exists) {
    return { ok: false, message: "User is not part of the team", data: null };
  }

  await prisma.teamMember.delete({ where: { userId: memberUserId } });

  await prisma.user.update({
    where: { id: memberUserId },
    data: { role: "PARTICIPANT" },
  });

  return {
    ok: true,
    message: "Member removed by super admin",
    data: null,
  };
};

const forceLockTeamService = async (teamId) => {
  const team = await prisma.team.findUnique({ where: { id: teamId } });

  if (!team) {
    return { ok: false, message: "Team not found", data: null };
  }

  if (team.status === "DISQUALIFIED") {
    return { ok: false, message: "Team already locked", data: null };
  }

  await prisma.team.update({
    where: { id: teamId },
    data: { status: "LOCKED" },
  });
  
  return {
    ok: true,
    message: "Team locked by super admin",
    data: null,
  };
};

const changeTeamLeaderService = async (teamId, newLeaderUserId) => {
  const team = await prisma.team.findUnique({
    where: { id: teamId },
    include: { members: true },
  });

  if (!team) {
    return { ok: false, message: "Team not found", data: null };
  }

  const isMember = team.members.some((m) => m.userId === newLeaderUserId);
  if (!isMember) {
    return {
      ok: false,
      message: "New leader must be a team member",
      data: null,
    };
  }

  await prisma.team.update({
    where: { id: teamId },
    data: { leaderId: newLeaderUserId },
  });

  await prisma.user.update({
    where: { id: newLeaderUserId },
    data: { role: "TEAM_LEADER" },
  });

  return {
    ok: true,
    message: "Team leader changed successfully",
    data: null,
  };
};

const deleteTeamService = async (teamId) => {
  const team = await prisma.team.findUnique({
    where: { id: teamId },
    include: { members: true },
  });

  if (!team) {
    return { ok: false, message: "Team not found", data: null };
  }

  for (const m of team.members) {
    await prisma.user.update({
      where: { id: m.userId },
      data: { role: "PARTICIPANT" },
    });
  }

  await prisma.teamMember.deleteMany({ where: { teamId } });
  await prisma.team.delete({ where: { id: teamId } });

  return {
    ok: true,
    message: "Team deleted successfully",
    data: null,
  };
};

module.exports = {
  createTeamService,
  joinTeamService,
  removeTeamMemberService,
  lockTeamService,
  disqualifyTeamService,
  forceRemoveMemberService,
  forceLockTeamService,
  changeTeamLeaderService,
  deleteTeamService,
};
