const authRoutes = require('../modules/auth/auth.routes')
const teamRoutes = require('../modules/team/team.routes')
const dashboardRoutes = require("../modules/dashboard/dashboard.routes");


module.exports = (app) => {
  app.use('/auth', authRoutes)
  app.use('/team', teamRoutes)
  app.use("/dashboard", dashboardRoutes)
}


