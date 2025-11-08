const mongoose = require('mongoose');

const dbConnect = () => {
    mongoose.connect("mongodb+srv://gresi:gresi121@cluster0.wuw0bk5.mongodb.net/node-final-exam")
        .then(() => {
            console.log("Database connected");
        })
        .catch((err) => {
            console.log(err);
        })
}

module.exports = dbConnect();