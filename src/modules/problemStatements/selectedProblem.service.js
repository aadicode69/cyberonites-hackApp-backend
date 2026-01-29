const prisma = require("../../config/prisma");
const { loadProblems } = require("./problem.loader");

const getSelectedProblem = async (userId, round) => {
  // 1️⃣ Validate round from JSON
  const problemsData = loadProblems();
  const roundData = problemsData.rounds[round];

  if (!roundData) {
    return { ok: false, message: "Invalid round", data: null };
  }

  // 2️⃣ Find team of user
  const teamMember = await prisma.teamMember.findFirst({
    where: { userId },
    include: { team: true },
  });

  if (!teamMember)
    return { ok: false, message: "Team not found", data: null };

  const team = teamMember.team;

  // 3️⃣ Team status guards (CRITICAL)
  if (team.status === "DISQUALIFIED") {
    return {
      ok: false,
      message: "Team is disqualified",
      data: null,
    };
  }

  if (team.status !== "LOCKED") {
    return {
      ok: true,
      message: "Team not locked yet",
      data: {
        round,
        problem: null,
      },
    };
  }

  // 4️⃣ Fetch selected problem mapping
  const selection = await prisma.teamProblemSelection.findFirst({
    where: {
      teamId: team.id,
      round,
    },
  });

  if (!selection) {
    return {
      ok: true,
      message: "No problem selected yet",
      data: {
        round,
        problem: null,
      },
    };
  }

  // 5️⃣ Resolve problem from JSON
  const problem = roundData.problems.find(
    (p) => p.id === selection.problemId
  );

  if (!problem){
    console.log("Problem ID not found in JSON:", selection.problemId);
    return { ok: false, message: "Problem not found", data: null };
  }
  return {
    ok: true,
    message: "Selected problem fetched",
    data: {
      round,
      problem,
    },
  };
};

module.exports = { getSelectedProblem };
