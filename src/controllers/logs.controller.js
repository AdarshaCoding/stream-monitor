const fs = require("fs");
const path = require("path");

const logFile = path.join(__dirname, "../../logs/stream.log");

exports.getLogs = (req, res) => {
  if (!fs.existsSync(logFile)) {
    return res.json([]);
  }

  const logs = fs
    .readFileSync(logFile, "utf8")
    .split("\n")
    .filter(Boolean)
    .map(JSON.parse);

  res.json(logs);
};
