const mongoose = require("mongoose")
const {Schema} = mongoose;
 const postSchema = new Schema({
    image:{
        type:String
    },
    description:{
        type:String
    }
 })

 const post = mongoose.model("post",postSchema);
 module.exports = post;