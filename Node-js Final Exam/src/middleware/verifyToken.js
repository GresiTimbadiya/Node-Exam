const jwt = require("jsonwebtoken");
const userModel = require("../models/user.model");

const verifyToken = async (req, res, next) => {
    let authorization = req.headers.authorization;
    if (!authorization) {
        return res.json({ message: "Authorization header not found...", status: 401 });
    }
    let token = authorization.split(" ")[1];
    let { userId } = jwt.verify(token, "secretKey");

    let user = await userModel.findById(userId);
    if (!user) {
        return res.json({ message: "User not found...", status: 401 });
    }

    req.user = user;
    next();
}

module.exports = verifyToken;