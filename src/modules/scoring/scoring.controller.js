const sendResponse = require("../../utils/sendResponse");
const service = require("./scoring.service");

const submitScore = async (req, res) => {
  const { submissionId, round } = req.params;
  const { score, feedback } = req.body;
  const judgeId = req.user.id;

  const result = await service.submitOrUpdateScore(
    submissionId,
    judgeId,
    round,
    score,
    feedback,
    false
  );

  return sendResponse(res, result.ok, result.message, result.data);
};


const superAdminEditScore = async (req, res) => {
  const { submissionId, judgeId } = req.params;
  const { score, feedback } = req.body;

  const result = await service.submitOrUpdateScore(
    submissionId,
    judgeId,
    score,
    feedback,
    true
  );

  return sendResponse(res, result.ok, result.message, result.data);
};

const getAllFinalScores = async (req, res) => {
  const result = await service.getAllFinalScores();
  return sendResponse(res, result.ok, result.message, result.data);
};

module.exports = {
  submitScore,
  superAdminEditScore,
  getAllFinalScores
};
