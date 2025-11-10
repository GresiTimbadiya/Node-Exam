const express = require('express');
const uploadImage = require('../middleware/uploadImage');
const verifyToken = require("../middleware/verifyToken");
const verifyRole = require("../middleware/verifyRole");
const { addUser, loginUser, allUser, userProfile, deleteUser, updateUser } = require('../controller/user.controller');
const { editComment, deleteComment, addComment } = require('../controller/comment.controller');

const routes = express.Router();

routes.post("/addUser", verifyToken, verifyRole("admin"), uploadImage.single('image'), addUser);
routes.post("/loginUser", loginUser);
routes.get("/allUser", verifyToken, verifyRole("admin", "user"), allUser);
routes.get("/userProfile/:id", verifyToken, verifyRole("admin", "user"), userProfile);
routes.delete("/deleteUser", verifyToken, verifyRole("admin"), deleteUser);
routes.put("/updateUser/:id", verifyToken, verifyRole("admin"), uploadImage.single('image'), updateUser);

module.exports = routes;