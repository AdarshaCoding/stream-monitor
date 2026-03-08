const express = require("express");
const logsRoute = require("./routes/logs.route");
const monitorRoutes = require("./routes/monitor.route");

const app = express();

app.use(express.json());

app.use("/api/monitor", monitorRoutes);
app.use("/api/logs", logsRoute);

module.exports = app;
