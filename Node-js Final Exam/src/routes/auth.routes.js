const express = require('express');

const adminController = require('../controller/admin.controller');
const uploadImage = require('../middleware/uploadImage');

const routes = express.Router();

routes.post("/registerAdmin", uploadImage.single("image"), adminController.registerAdmin);

routes.post("/loginAdmin", adminController.loginAdmin);

module.exports = routes;