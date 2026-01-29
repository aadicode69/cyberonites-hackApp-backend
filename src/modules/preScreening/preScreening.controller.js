const sendResponse = require("../../utils/sendResponse");
const service = require("./preScreening.service");

const submitPreScreening = async (req, res) => {
  const userId = req.user.id;
  const file = req.file;

  if (!file) {
    return sendResponse(res, false, "File is required", null);
  }

  const result = await service.submitPreScreening(userId, file);
  return sendResponse(res, result.ok, result.message, result.data);
};

module.exports = { submitPreScreening };
