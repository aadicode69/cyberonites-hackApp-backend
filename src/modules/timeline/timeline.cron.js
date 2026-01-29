const cron = require("node-cron");
const { syncTimeline } = require("./timeline.service");

cron.schedule("*/5 * * * *", async () => {
  await syncTimeline();
});
