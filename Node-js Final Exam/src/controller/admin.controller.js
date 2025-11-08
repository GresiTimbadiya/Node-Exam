const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const userModel = require("../models/user.model");

module.exports.registerAdmin = async (req, res) => {
    try {
        let admin = await userModel.findOne({ email: req.body.email });
        if (admin && admin.isDelete == false) {
            return res.json({ message: "Admin already exist...", status: 401 });
        }
        let imagePath = "";
        if (req.file) {
            imagePath = `/uploads/${req.file.filename}`;
        }
        let hashPass = await bcrypt.hash(req.body.password, 10);
        admin = await userModel.create({
            ...req.body,
            image: imagePath,
            password: hashPass
        })
        return res.json({ message: "Admin registered successfully...", status: 200 });
    } catch (error) {
        console.log(error);
        return res.json({ message: "Something went wrong...", status: 500 });
    }
}

module.exports.loginAdmin = async (req, res) => {
    try {
        let user = await userModel.findOne({ email: req.body.email, isDelete: false });
        if (!user) {
            return res.json({ message: "User not found...", status: 401 });
        }
        let matchPass = await bcrypt.compare(req.body.password, user.password);
        if (matchPass) {
            let token = jwt.sign({ userId: user._id }, "secretKey");
            return res.json({ message: "Login successfully...", data: token, status: 200 });
        } else {
            return res.json({ message: "Invalid email or password...", status: 401 });
        }
    } catch (error) {
        console.log(error);
        return res.json({ message: "Something went wrong...", status: 500 });
    }
}