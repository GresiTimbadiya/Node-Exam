const userModel = require("../models/user.model");
const bcrypt = require("bcrypt");
const path = require("path");
const fs = require("fs");
const jwt = require("jsonwebtoken");

module.exports.addUser = async (req, res) => {
    try {
        let user = await userModel.findOne({ email: req.body.email });
        if (user && user.isDelete == false) {
            return res.json({ message: "User already exist...", status: 401 });
        }
        let imagePath = "";
        if (req.file) {
            imagePath = `/uploads/${req.file.filename}`;
        }
        let hashPass = await bcrypt.hash(req.body.password, 10);
        user = await userModel.create({
            ...req.body,
            image: imagePath,
            password: hashPass
        })
        return res.json({ message: "user added successfully...", status: 200 });
    } catch (error) {
        console.log(error);
        return res.json({ message: "Something went wrong...", status: 500 });
    }
}

module.exports.loginUser = async (req, res) => {
    try {
        let user = await userModel.findOne({ email: req.body.email, isDelete: false });
        if (!user) {
            return res.json({ message: "User not found...", status: 401 });
        }
        let matchPass = await bcrypt.compare(req.body.password, user.password);
        if (matchPass) {
            let token = jwt.sign({ userId: user._id }, "secretKey");
            return res.json({ message: "Login successfully...", status: 200, data: token });
        } else {
            return res.json({ message: "Invalid email or password...", status: 401 });
        }
    } catch (error) {
        console.log(error);
        return res.json({ message: "Something went wrong...", status: 500 });
    }
}

module.exports.allUser = async (req, res) => {
    try {
        let allUser = await userModel.find({ role: "user", isDelete: false }).select("-password");
        return res.json({ message: "All Users fetched...", status: 200, data: allUser });
    } catch (error) {
        console.log(error);
        return res.json({ message: "Something went wrong...", status: 500 });
    }
}

module.exports.userProfile = async (req, res) => {
    try {
        let userId = req.params.id;
        let user = await userModel.findById(userId);
        return res.json({ message: "User profile...", status: 200, data: user });
    } catch (error) {
        console.log(error);
        return res.json({ message: "Something went wrong...", status: 500 });
    }
}

module.exports.deleteUser = async (req, res) => {
    try {
        let userId = req.query.userId;
        let user = await userModel.findById(userId);
        if (!user) {
            return res.json({ message: "User not found...", status: 401 });
        }
        user = await userModel.findByIdAndUpdate(userId, { isDelete: true }, { new: true });
        return res.json({ message: "User deleted successfully...", status: 200 });
    } catch (error) {
        console.log(error);
        return res.json({ message: "Something went wrong...", status: 500 });
    }
}

module.exports.updateUser = async (req, res) => {
    try {
        let userId = req.params.id;
        let user = await userModel.findById(userId);
        if (!user) {
            return res.json({ message: "User not found...", status: 401 });
        }
        if (req.file) {
            if (user.image != "") {
                let imagePath = path.join(__dirname, "..", user.image);
                try {
                    fs.unlinkSync(imagePath);
                } catch (error) {
                    console.log(error);
                }
            }
            req.body.image = `/uploads/${req.file.filename}`;
        }
        user = await userModel.findByIdAndUpdate(userId, req.body, { new: true });
        return res.json({ message: "User updated successfully...", status: 200, data: user });
    } catch (error) {
        console.log(error);
        return res.json({ message: "Something went wrong...", status: 500 });
    }
}