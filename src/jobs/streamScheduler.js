const cron = require("node-cron");
const { shouldRun, runMonitor } = require("../controllers/monitor.controller");

function startScheduler() {
  cron.schedule("*/1 * * * *", async () => {
    if (!shouldRun()) {
      return;
    }

    console.log("Running scheduled monitor...");
    await runMonitor();
  });
}

module.exports = startScheduler;
