const commentModel = require("../models/comment.model");
const recipeModel = require("../models/recipe.model");

module.exports.addComment = async (req,res) => {
    try {
        const recipeId = req.params.id;
        const recipe = await recipeModel.findById(recipeId);
        if(!recipe){
            return res.json({ message: "Recipe not found", status: 404 });
        }
        const comment = await commentModel.create({
            comment: req.body.comment,
            user: req.user.id,
            recipe: recipeId
        })
        recipe.comments.push(comment._id);
        await recipe.save();
        return res.json({ message: "Comment added successfully...", data: comment.comment, status: 200 });
    } catch (error) {
        console.log(error);
        return res.json({ message: "Something went wrong...", status: 500 });
    }
}