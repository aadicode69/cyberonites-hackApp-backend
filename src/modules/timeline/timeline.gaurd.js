const sendResponse = require("../../utils/sendResponse");
const { getTimeline } = require("./timeline.service");

/**
 * Timeline Guard
 * @param {string[] | string} allowedPhases
 */
const timelineGuard = (allowedPhases) => {
  // normalize to array
  const phases = Array.isArray(allowedPhases)
    ? allowedPhases
    : [allowedPhases];

  return async (req, res, next) => {
    try {
      const currentPhase = await getTimeline();

      if (!currentPhase) {
        return sendResponse(
          res,
          false,
          "Timeline not initialized",
          null
        );
      }

      if (!phases.includes(currentPhase)) {
        return sendResponse(
          res,
          false,
          `Action not allowed in ${currentPhase} phase`,
          null
        );
      }

      // attach phase for downstream usage (optional but useful)
      req.currentPhase = currentPhase;

      next();
    } catch (err) {
      return sendResponse(
        res,
        false,
        "Failed to validate timeline phase",
        null
      );
    }
  };
};

module.exports = timelineGuard;
