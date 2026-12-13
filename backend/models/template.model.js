const mongoose = require("mongoose");

const templateSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
    },
    role: {
      type: String,
      required: true,
    },
    url: {
      type: String,
      required: true,
    },
    category: {
      type: String,
      enum: ["Engineering", "BBA", "", "Minimalist"],
      required: true,
    },
    key: {
      type: String,
    },
    tab: {
      type: String,
    },
    name: {
      type: String,
    },
    contact: {
      type: String,
    },
    badge: {
      type: String,
    },
    company: {
      type: String,
    },
    bullets: {
      type: [String],
      default: [],
    },
    skills: {
      type: [String],
      default: [],
    },
    templateName: {
      type: String,
    },
  },
  {
    timestamps: true,
  },
);

const Template = mongoose.model("Template", templateSchema);
module.exports = Template;
