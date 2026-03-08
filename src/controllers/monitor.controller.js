const streams = require("../config/streams.json");
const checkStream = require("../services/streamChecker");
const writeLog = require("../utils/logger");

let jobRunning = false;

async function runMonitor() {
  for (const stream of streams) {
    const result = await checkStream(stream);
    writeLog(result);
  }
}

exports.runNow = async (req, res) => {
  await runMonitor();
  res.json({ message: "Stream check executed" });
};

exports.startScheduler = (req, res) => {
  jobRunning = true;
  res.json({ message: "Scheduler enabled" });
};

exports.stopScheduler = (req, res) => {
  jobRunning = false;
  res.json({ message: "Scheduler stopped" });
};

exports.getStatus = (req, res) => {
  res.json({ running: jobRunning });
};

exports.shouldRun = () => jobRunning;
exports.runMonitor = runMonitor;
