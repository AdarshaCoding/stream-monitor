const express = require("express");
const logsRoute = require("./routes/logs.route");

const app = express();

app.use(express.json());

app.use("/api/logs", logsRoute);

module.exports = app;
