const app = require("./app");
const startScheduler = require("./jobs/streamScheduler");

const PORT = 4000;

app.listen(PORT, () => {
  console.log(`Stream Monitor running on port ${PORT}`);

  // Start background monitoring job
  startScheduler();
});
