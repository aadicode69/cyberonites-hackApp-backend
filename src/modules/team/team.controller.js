const {
  createTeamService,
  joinTeamService,
  removeTeamMemberService,
  lockTeamService
} = require("./team.service");

const {
  disqualifyTeamService,
  forceRemoveMemberService,
  forceLockTeamService,
  changeTeamLeaderService,
  deleteTeamService
} = require("./team.service");


const sendResponse = require("../../utils/sendResponse");

const createTeam = async (req, res) => {
  const { name, maxMembers } = req.body;
  const result = await createTeamService(req.user.id, name, maxMembers);
  return sendResponse(res, result.ok, result.message, result.data);
};

const joinTeam = async (req, res) => {
  const { teamCode } = req.body;
  const result = await joinTeamService(req.user.id, teamCode);
  return sendResponse(res, result.ok, result.message, result.data);
};

const removeTeamMember = async (req, res) => {
  const { memberUserId } = req.body;
  const result = await removeTeamMemberService(req.user.id, memberUserId);
  return sendResponse(res, result.ok, result.message, result.data);
};

const lockTeam = async (req, res) => {
  const result = await lockTeamService(req.user.id);
  return sendResponse(res, result.ok, result.message, result.data);
};

const disqualifyTeam = async (req, res) => {
  const { teamId, reason } = req.body;

  const result = await disqualifyTeamService(teamId, reason);
  return sendResponse(res, result.ok, result.message, result.data);
};

const forceRemoveMember = async (req, res) => {
  const { teamId, memberUserId } = req.body;

  const result = await forceRemoveMemberService(teamId, memberUserId);
  return sendResponse(res, result.ok, result.message, result.data);
};

const forceLockTeam = async (req, res) => {
  const { teamId } = req.body;

  const result = await forceLockTeamService(teamId);
  return sendResponse(res, result.ok, result.message, result.data);
};

const changeTeamLeader = async (req, res) => {
  const { teamId, newLeaderUserId } = req.body;

  const result = await changeTeamLeaderService(teamId, newLeaderUserId);
  return sendResponse(res, result.ok, result.message, result.data);
};

const deleteTeam = async (req, res) => {
  const { teamId } = req.body;

  const result = await deleteTeamService(teamId);
  return sendResponse(res, result.ok, result.message, result.data);
};


module.exports = {
  createTeam,
  joinTeam,
  removeTeamMember,
  lockTeam,
  disqualifyTeam,
  forceRemoveMember,
  forceLockTeam,
  changeTeamLeader,
  deleteTeam
};
