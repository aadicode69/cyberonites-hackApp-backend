const getActiveRound = (phase) => {
  if (!phase) return null;

  if (phase.startsWith("PRE_SCREENING")) return "PRE_SCREENING";
  if (phase.startsWith("FINAL")) return "FINAL_HACKATHON";

  return null;
};

module.exports = { getActiveRound };
