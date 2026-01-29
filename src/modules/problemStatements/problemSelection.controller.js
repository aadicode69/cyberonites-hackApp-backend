const { selectProblem } = require("./problemSelection.service");
const sendResponse = require("../../utils/sendResponse");
const prisma = require("../../config/prisma");

const selectProblemController = async (req, res) => {
  const { round } = req.params;
  const { problemId } = req.body;
  const userId = req.user.id;

  const team = await prisma.team.findFirst({
    where: { leaderId: userId }
  });

  if (!team) {
    return sendResponse(res, false, "Team not found", null);
  }

  const result = await selectProblem(team.id, round, problemId);
  return sendResponse(res, result.ok, result.message, result.data);
};

module.exports = { selectProblemController };
