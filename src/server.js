const app = require("./app");
const { syncTimeline } = require("./modules/timeline/timeline.service");
const PORT = process.env.PORT || 4000;

(async () => {
  try {
    await syncTimeline();
    console.log("Timeline synced successfully 🥳");
  } catch (err) {
    console.error("Failed to sync timeline ❌", err);
  }
})();

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Backend running on port http://0.0.0.0:${PORT}...✅`);
});