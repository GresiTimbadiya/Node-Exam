const mongoose = require('mongoose');

const commentSchema = mongoose.Schema({
    comment: {
        type:String
    },
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'user',
    },
    recipe: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'recipe',
    },
},{
    timestamps: true,
    versionKey: false
})

const commentModel = mongoose.model('comment', commentSchema);

module.exports = commentModel;