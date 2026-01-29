const prisma = require("../../config/prisma");
const phases = require("./timeline.config");

const getCurrentPhaseFromDate = () => {
  const now = new Date();

  return phases.find(
    (p) => new Date(p.start) <= now && now <= new Date(p.end)
  )?.phase || null;
};

const syncTimeline = async () => {
  const currentPhase = getCurrentPhaseFromDate();

  const existing = await prisma.timeline.findFirst();

  if (!existing) {
    await prisma.timeline.create({
      data: { currentPhase },
    });
    return;
  }

  if (existing.currentPhase !== currentPhase) {
    await prisma.timeline.update({
      where: { id: existing.id },
      data: { currentPhase },
    });
  }
};

const getTimeline = async () => {
  const timeline = await prisma.timeline.findFirst();
  return timeline ? timeline.currentPhase : null;
};

module.exports = { syncTimeline, getTimeline };
