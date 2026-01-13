const { getDashboardService } = require("./dashboard.service");
const sendResponse = require("../../utils/sendResponse");

const getDashboard = async (req, res) => {
  const result = await getDashboardService(req.user);
  return sendResponse(res, result.ok, result.message, result.data);
};

module.exports = { getDashboard };
