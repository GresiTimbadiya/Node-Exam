const mongoose = require("mongoose");

const userSchema = mongoose.Schema({
    username: {
        type: String
    },
    email: {
        type: String
    },
    password: {
        type: String
    },
    role: {
        type: String,
        enum: ["admin", "user"]
    },
    image: {
        type: String
    },
    isDelete: {
        type: Boolean,
        default: false
    }
}, {
    timestamps: true,
    versionKey: false
})

const userModel = mongoose.model("User", userSchema);

module.exports = userModel;