const sendResponse = require("../../utils/sendResponse");
const service = require("./submissions.service");

const getAllPreScreeningSubmissions = async (req, res) => {
  const result = await service.getAllSubmissions();
  return sendResponse(res, result.ok, result.message, result.data);
};

const downloadSubmission = async (req, res) => {
  const { submissionId } = req.params;
  const userId = req.user.id;

  const result = await service.downloadSubmission(submissionId, userId);

  if (!result.ok) {
    return sendResponse(res, false, result.message, null);
  }

  // 🔥 Controlled redirect
  return res.redirect(result.data.url);
};

module.exports = {
  getAllPreScreeningSubmissions,
  downloadSubmission
};
