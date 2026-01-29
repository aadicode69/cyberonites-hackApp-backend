const prisma = require("../../config/prisma");

const submitOrUpdateScore = async (
  submissionId,
  judgeId,
  score,
  feedback,
  isSuperAdmin,
) => {
  const isActive = await timelineService.isRoundActive(round);
  if (!isActive) {
    return { ok: false, message: "Evaluation round not active", data: null };
  }

  if (typeof score !== "number" || score < 0 || score > 100) {
    return {
      ok: false,
      message: "Score must be between 0 and 100",
      data: null,
    };
  }

  const submission = await prisma.submission.findUnique({
    where: { id: submissionId },
  });

  if (!submission) {
    return { ok: false, message: "Submission not found", data: null };
  }

  const existingScore = await prisma.score.findUnique({
    where: {
      submissionId_judgeId_round: {
        submissionId,
        judgeId,
        round,
      },
    },
  });

  if (existingScore) {
    // judge can edit only own, super admin can edit anyone
    if (!isSuperAdmin && existingScore.judgeId !== judgeId) {
      return {
        ok: false,
        message: "Not allowed to edit this score",
        data: null,
      };
    }

    await prisma.score.update({
      where: { id: existingScore.id },
      data: { score, feedback },
    });

    return {
      ok: true,
      message: "Score updated successfully",
      data: null,
    };
  }

  if (isSuperAdmin) {
    return {
      ok: false,
      message: "Super admin cannot create new score",
      data: null,
    };
  }

  await prisma.score.create({
    data: {
      submissionId,
      judgeId,
      round,
      score,
      feedback,
    },
  });

  return {
    ok: true,
    message: "Score submitted successfully",
    data: null,
  };
};

const getAllFinalScores = async () => {
  const submissions = await prisma.submission.findMany({
    include: {
      team: { select: { name: true } },
      scores: {
        include: {
          judge: { select: { email: true } },
        },
      },
    },
  });

  return {
    ok: true,
    message: "Final scores fetched",
    data: submissions.map((s) => ({
      submissionId: s.id,
      teamName: s.team.name,
      scores: s.scores.map((sc) => ({
        judgeEmail: sc.judge.email,
        score: sc.score,
        feedback: sc.feedback,
      })),
    })),
  };
};

module.exports = {
  submitOrUpdateScore,
  getAllFinalScores,
  
};
