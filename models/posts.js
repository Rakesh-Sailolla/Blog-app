// models/Post.js
const mongoose = require('mongoose');

const postSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true,
  },

  content: {
    type: String,
    required: true,
  },

  author: { 
    type: mongoose.Schema.Types.ObjectId, // reference to the User who created the post
    ref: 'User', 
    required: true 
  },

  type: {
    type: String,
    default: "general", // allows all domains
    trim: true,
  },

  image: {
    type: String, // store image URL or file path
    default: "",
  },

  createdAt: {
    type: Date,
    default: Date.now,
  },
});

const post= mongoose.model("Post", postSchema);
module.exports=post;
