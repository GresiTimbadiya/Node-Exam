const recipeModel = require("../models/recipe.model");
const path = require("path");
const fs = require("fs");

module.exports.addRecipe = async (req, res) => {
    try {
        let imagePath = "";
        if (req.file) {
            imagePath = `/uploads/${req.file.filename}`;
        }
        await recipeModel.create({
            ...req.body,
            image: imagePath
        })
        return res.json({ message: "Recipe added successfully...", status: 200 });
    } catch (error) {
        console.log(error);
        return res.json({ message: "Something went wrong...", status: 500 });
    }
}

module.exports.allRecipe = async (req, res) => {
    try {
        let allRecipe = await recipeModel.find({ isDelete: false }).populate({
            path: 'comments',
            select: 'comment -_id' 
        });
        return res.json({ message: "All Recipes fetched...", status: 200, data: allRecipe });
    } catch (error) {
        console.log(error);
        return res.json({ message: "Something went wrong...", status: 500 });
    }
}

module.exports.singleRecipe = async (req, res) => {
    try {
        let recipeId = req.params.id;
        let recipe = await recipeModel.findById(recipeId).populate({
            path: 'comments',
            select: 'comment -_id' 
        });
        return res.json({ message: "single recipe fetched...", status: 200, data: recipe });
    } catch (error) {
        console.log(error);
        return res.json({ message: "Something went wrong...", status: 500 });
    }
}

module.exports.deleteRecipe = async (req, res) => {
    try {
        let recipeId = req.query.recipeId;
        let recipe = await recipeModel.findById(recipeId);
        if (!recipe) {
            return res.json({ message: "Recipe not found...", status: 401 });
        }
        recipe = await recipeModel.findByIdAndUpdate(recipeId, { isDelete: true }, { new: true });
        return res.json({ message: "Recipe deleted successfully...", status: 200 });
    } catch (error) {
        console.log(error);
        return res.json({ message: "Something went wrong...", status: 500 });
    }
}

module.exports.updateRecipe = async (req, res) => {
    try {
        let recipeId = req.params.id;
        let recipe = await recipeModel.findById(recipeId);
        if (!recipe) {
            return res.json({ message: "Recipe not found...", status: 401 });
        }
        if (req.file) {
            if (recipe.image != "") {
                let imagePath = path.join(__dirname, "..", recipe.image);
                try {
                    fs.unlinkSync(imagePath);
                } catch (error) {
                    console.log(error);
                }
            }
            req.body.image = `/uploads/${req.file.filename}`;
        }
        recipe = await recipeModel.findByIdAndUpdate(recipe, req.body, { new: true });
        return res.json({ message: "Recipe updated successfully...", status: 200, data: recipe });
    } catch (error) {
        console.log(error);
        return res.json({ message: "Something went wrong...", status: 500 });
    }
}