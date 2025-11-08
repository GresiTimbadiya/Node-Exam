const mongoose = require("mongoose");

const recipeSchema = mongoose.Schema({
    title: {
        type: String
    },
    description: {
        type: String
    },
    ingredients: {
        type: String
    },
    image: {
        type: String
    },
    isDelete:{
        type:Boolean,
        default:false
    }
}, {
    timestamps: true,
    versionKey: false
})

const recipeModel = mongoose.model("Recipe", recipeSchema);

module.exports = recipeModel;