const streams = require("./src/config/streams.json");
const checkStream = require("./src/services/streamChecker");
const writeLog = require("./src/utils/logger");

async function run() {
  console.log("Running external stream monitor job...");

  for (const stream of streams) {
    const result = await checkStream(stream);
    writeLog(result);

    console.log("Checked:", result.streamId, result.status);
  }

  console.log("Monitor job completed");
  process.exit(0);
}

run();
