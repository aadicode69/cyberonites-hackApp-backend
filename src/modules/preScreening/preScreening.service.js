const prisma = require("../../config/prisma");
const { uploadPPT } = require("../../utils/cloudinary.util");
const fs = require("fs");
const { getCurrentPhase } = require("../timeline/timeline.service");

const submitPreScreening = async (userId, file) => {
  // 1️⃣ Timeline guard
  const currentPhase = await getCurrentPhase();
  if (currentPhase !== "PRE_SCREENING_SUBMISSION") {
    return {
      ok: false,
      message: "Submission phase is closed",
      data: null,
    };
  }

  // 2️⃣ Team checks
  const team = await prisma.team.findFirst({
    where: { leaderId: userId },
  });

  if (!team) return { ok: false, message: "Team not found", data: null };

  if (team.status !== "LOCKED")
    return { ok: false, message: "Team must be locked", data: null };

  const allowedTypes = [
    "application/pdf",
    "application/vnd.ms-powerpoint",
    "application/vnd.openxmlformats-officedocument.presentationml.presentation",
  ];
  
  if (!file.originalname.match(/\.(pdf|ppt|pptx)$/i)) {
    return { ok: false, message: "Invalid file extension", data: null };
  }

  if (!allowedTypes.includes(file.mimetype)) {
    fs.unlinkSync(file.path);
    return { ok: false, message: "Invalid file type", data: null };
  }

  const upload = await uploadPPT(file.path);
  fs.unlinkSync(file.path);

  const existing = await prisma.submission.findUnique({
    where: { teamId: team.id },
  });

  if (!existing) {
    await prisma.submission.create({
      data: {
        teamId: team.id,
        pptUrl: upload.secure_url,
      },
    });
  } else {
    await prisma.submission.update({
      where: { teamId: team.id },
      data: {
        pptUrl: upload.secure_url,
        submittedAt: new Date(),
      },
    });
  }

  return {
    ok: true,
    message: "PPT submitted successfully",
    data: null,
  };
};

module.exports = { submitPreScreening };
