const cron = require("node-cron");
const streams = require("../config/streams.json");
const checkStream = require("../services/streamChecker");
const writeLog = require("../utils/logger");
async function runHealthCheck() {
  console.log("Running stream health check...");

  for (const stream of streams) {
    const result = await checkStream(stream);
    writeLog(result);
    console.log(result);
  }
}

function startScheduler() {
  console.log("Stream scheduler started...");

  // Run immediately
  runHealthCheck();

  // Run daily
  cron.schedule("0 0 * * *", runHealthCheck);
}
module.exports = startScheduler;
