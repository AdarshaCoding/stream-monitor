const express = require("express");
const router = express.Router();
const monitor = require("../controllers/monitor.controller");

router.post("/run", monitor.runNow);
router.post("/start", monitor.startScheduler);
router.post("/stop", monitor.stopScheduler);
router.get("/status", monitor.getStatus);

module.exports = router;
