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
    comments: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'comment' 
    }],
    user:{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'user',
    },
    isDelete:{
        type: Boolean,
        default: false
    }
}, {
    timestamps: true,
    versionKey: false
})

const recipeModel = mongoose.model("Recipe", recipeSchema);

module.exports = recipeModel;