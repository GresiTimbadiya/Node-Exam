const express = require('express');
const uploadImage = require('../middleware/uploadImage');
const verifyToken = require('../middleware/verifyToken');
const verifyRole = require('../middleware/verifyRole');
const { addRecipe, allRecipe, singleRecipe, deleteRecipe, updateRecipe } = require('../controller/recipe.controller');

const routes = express.Router();

routes.post("/addrecipe", verifyToken, verifyRole("admin"), uploadImage.single("image"), addRecipe);
routes.get("/allRecipe", verifyToken, verifyRole("admin", "user"), allRecipe);
routes.get("/singleRecipe/:id", verifyToken, verifyRole("admin", "user"), singleRecipe);
routes.delete("/deleteRecipe", verifyToken, verifyRole("admin"), deleteRecipe);
routes.put("/updateRecipe/:id", verifyToken, verifyRole("admin"), uploadImage.single("image"),updateRecipe);

module.exports = routes;