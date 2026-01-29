const authRoutes = require("../modules/auth/auth.routes");
const teamRoutes = require("../modules/team/team.routes");
const dashboardRoutes = require("../modules/dashboard/dashboard.routes");
const problemRoutes = require("../modules/problemStatements/problem.routes");
const problemSelectionRoutes = require("../modules/problemStatements/problemSelection.routes");
const selectedProblemRoutes = require("../modules/problemStatements/selectedProblem.routes");
const timelineRoutes = require("../modules/timeline/timeline.routes");
const scoringRoutes = require("../modules/scoring/scoring.routes");
const announcementRoutes = require("../modules/announcement/announcement.routes");

module.exports = (app) => {
  app.use("/auth", authRoutes);
  app.use("/team", teamRoutes);
  app.use("/dashboard", dashboardRoutes);
  app.use("/problems", problemRoutes);
  app.use("/problems", problemSelectionRoutes);
  app.use("/problems", selectedProblemRoutes);
  app.use("/timeline", timelineRoutes);
  app.use("/scoring", scoringRoutes);
  app.use("/announcement", announcementRoutes);
};
