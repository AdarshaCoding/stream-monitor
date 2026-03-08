const fs = require("fs");
const path = require("path");

const logDir = path.join(__dirname, "../../logs");
const logFile = path.join(logDir, "stream.log");

function writeLog(data) {
  if (!fs.existsSync(logDir)) {
    fs.mkdirSync(logDir);
  }

  const logLine = JSON.stringify(data) + "\n";

  fs.appendFileSync(logFile, logLine, "utf8");
}

module.exports = writeLog;
