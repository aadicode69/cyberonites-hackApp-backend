const prisma = require("../../config/prisma");

const selectProblem = async (teamId, round, problemId) => {
  const team = await prisma.team.findUnique({ where: { id: teamId } });

  if (!team || team.status !== "LOCKED") {
    return {
      ok: false,
      message: "Team must be locked before selecting a problem",
      data: null,
    };
  }

  const already = await prisma.teamProblemSelection.findFirst({
    where: { teamId, round },
  });

  if (already)
    return { ok: false, message: "Problem already selected", data: null };

  await prisma.teamProblemSelection.create({
    data: { teamId, round, problemId },
  });

  return {
    ok: true,
    message: "Problem selected successfully",
    data: null,
  };
};

module.exports = { selectProblem };
