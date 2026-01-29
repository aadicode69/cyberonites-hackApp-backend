const service = require("./selectedProblem.service");
const sendResponse = require("../../utils/sendResponse");

const getSelectedProblem = async (req, res) => {
  const { round } = req.params;
  const userId = req.user.id;

  const result = await service.getSelectedProblem(userId, round);
  return sendResponse(res, result.ok, result.message, result.data);
};

module.exports = { getSelectedProblem };
