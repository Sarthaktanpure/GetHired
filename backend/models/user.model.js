const mongoose = require("mongoose");
const Resume = require('./resume.model');

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  email: {
    type: String,
    required: true,
    unique: true,
  },
  password: {
    type: String,
    required: true,
  },
  resume: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Resume",
  }
});

const User = mongoose.model("User", userSchema);

module.exports = User;
