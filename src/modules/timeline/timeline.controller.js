const sendResponse = require("../../utils/sendResponse");
const { getTimeline } = require("./timeline.service");
const { getActiveRound } = require("./timeline.util");

const getCurrentTimeline = async (req, res) => {
  const currentPhase = await getTimeline();

  if (!currentPhase) {
    return sendResponse(res, false, "Timeline not initialized", null);
  }

  const activeRound = getActiveRound(currentPhase);

  return sendResponse(res, true, "Current timeline fetched", {
    currentPhase,
    activeRound,
  });
};

module.exports = { getCurrentTimeline };
