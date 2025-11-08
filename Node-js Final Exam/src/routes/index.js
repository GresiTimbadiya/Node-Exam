const express = require('express');

const routes = express.Router();

routes.use("/auth", require("./auth.routes"));

routes.use("/user", require("./user.routes"));

routes.use("/recipe", require("./recipe.routes"));

module.exports = routes;