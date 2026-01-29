const service = require("./problem.service");
const sendResponse = require("../../utils/sendResponse");

const getProblems = (req, res) => {
  const { round } = req.params;
  const result = service.getProblems(round);
  sendResponse(res, result.ok, result.message, result.data);
};

const releaseRound = (req, res) => {
  const { round } = req.params;
  const result = service.releaseRound(round);
  sendResponse(res, result.ok, result.message, result.data);
};

const unreleaseRound = (req, res) => {
  const { round } = req.params;
  const result = service.unreleaseRound(round);
  sendResponse(res, result.ok, result.message, result.data);
};

module.exports = { getProblems, releaseRound, unreleaseRound };
