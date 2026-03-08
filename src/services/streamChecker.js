const axios = require("axios");

async function checkStream(stream) {
  try {
    const startTime = Date.now();

    const response = await axios.get(stream.url, {
      timeout: 10000,
    });

    const latency = Date.now() - startTime;

    const isValidManifest = response.data.includes("#EXTM3U");

    if (!isValidManifest) {
      return {
        streamId: stream.id,
        url: stream.url,
        status: "INVALID_MANIFEST",
        latency,
        time: new Date().toISOString(),
      };
    }

    return {
      streamId: stream.id,
      url: stream.url,
      status: "SUCCESS",
      latency,
      time: new Date().toISOString(),
    };
  } catch (error) {
    return {
      streamId: stream.id,
      url: stream.url,
      status: "FAILED",
      error: error.message,
      time: new Date().toISOString(),
    };
  }
}

module.exports = checkStream;
