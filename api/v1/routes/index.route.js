const taskRoute = require("./task.route")

module.exports = (app) => {
  const prefix = "client";
  app.use(`/api/v1/${prefix}/tasks`, taskRoute);
}