const { loadProblems, saveProblems } = require("./problem.loader");

const getProblems = (round) => {
  const data = loadProblems();
  const roundData = data.rounds[round];

  if (!roundData)
    return { ok: false, message: "Invalid round", data: null };

  if (!roundData.release)
    return { ok: false, message: "Coming Soon", data: null };

  return {
    ok: true,
    message: "Problem statements fetched",
    data: roundData.problems
  };
};

const releaseRound = (round) => {
  const data = loadProblems();
  if (!data.rounds[round])
    return { ok: false, message: "Invalid round", data: null };

  if (data.rounds[round].release)
    return { ok: false, message: "Already released", data: null };

  data.rounds[round].release = true;
  saveProblems(data);

  return { ok: true, message: "Round released", data: null };
};

const unreleaseRound = (round) => {
  const data = loadProblems();
  if (!data.rounds[round])
    return { ok: false, message: "Invalid round", data: null };

  data.rounds[round].release = false;
  saveProblems(data);

  return { ok: true, message: "Round unreleased", data: null };
};

module.exports = { getProblems, releaseRound, unreleaseRound };
