const express = require("express");
const logsRoute = require("./routes/logs.route");
const monitorRoutes = require("./routes/monitor.route");
const channelRoutes = require("./routes/channel.route");

const app = express();

app.use(express.json());

app.use("/api/monitor", monitorRoutes);
app.use("/api/logs", logsRoute);
app.use("/api/channels", channelRoutes);

module.exports = app;
