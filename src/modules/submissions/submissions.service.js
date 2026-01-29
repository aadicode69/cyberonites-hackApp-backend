const prisma = require("../../config/prisma");

const ONE_HOUR = 60 * 60 * 1000;

const getAllSubmissions = async () => {
  const submissions = await prisma.submission.findMany({
    include: {
      team: {
        select: {
          name: true,
          leader: { select: { email: true } }
        }
      }
    }
  });

  return {
    ok: true,
    message: "Submissions fetched",
    data: submissions.map(s => ({
      submissionId: s.id,
      teamName: s.team.name,
      leaderEmail: s.team.leader.email,
      pptUrl: s.pptUrl,
      submittedAt: s.submittedAt
    }))
  };
};

const downloadSubmission = async (submissionId, userId) => {
  const submission = await prisma.submission.findUnique({
    where: { id: submissionId }
  });

  if (!submission)
    return { ok: false, message: "Submission not found" };

  const lastDownload = await prisma.submissionDownloadLog.findFirst({
    where: { submissionId, userId },
    orderBy: { downloadedAt: "desc" }
  });

  if (lastDownload) {
    const diff = Date.now() - lastDownload.downloadedAt.getTime();
    if (diff < ONE_HOUR) {
      const mins = Math.ceil((ONE_HOUR - diff) / 60000);
      return {
        ok: false,
        message: `You can download again in ${mins} minutes`
      };
    }
  }

  await prisma.submissionDownloadLog.create({
    data: { submissionId, userId }
  });

  return {
    ok: true,
    message: "Download allowed",
    data: { url: submission.pptUrl }
  };
};

module.exports = {
  getAllSubmissions,
  downloadSubmission
};
