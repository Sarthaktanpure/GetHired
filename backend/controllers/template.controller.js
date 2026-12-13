const Template = require("../models/template.model.js");
const { uploadFromBuffer } = require("../utils/cloudinary.js");

const toStringArray = (value) => {
  if (Array.isArray(value)) {
    return value.map((item) => String(item).trim()).filter(Boolean);
  }
  if (typeof value === "string" && value.trim()) {
    return [value.trim()];
  }
  return [];
};

module.exports.listingsController = async (req, res) => {
  try {
    const templates = await Template.find({}).sort({ createdAt: -1 });
    return res.status(200).json({
      message: "Templates fetched successfully",
      data: templates,
    });
  } catch (err) {
    return res.status(500).json({
      message: "Internal server error",
      error: err.message,
    });
  }
};

module.exports.resumeController = async (req, res) => {
  try {
    const { id } = req.params;
    const template = await Template.findById(id);

    if (!template) {
      return res.status(404).json({
        message: "Template not found",
      });
    }

    return res.status(200).json({
      message: "Template fetched successfully",
      data: template,
    });
  } catch (err) {
    return res.status(500).json({
      message: "Internal server error",
      error: err.message,
    });
  }
};

module.exports.uploadController = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        message: "No file received",
      });
    }

    const {
      title,
      role,
      category,
      key,
      tab,
      name,
      contact,
      badge,
      company,
      bullets,
      skills,
      templateName,
    } = req.body;

    if (!title || !role || !category) {
      return res.status(400).json({
        message: "Title, role, and category are required",
      });
    }

    const result = await uploadFromBuffer(req.file.buffer);
    const url = result.secure_url;

    const newTemplate = new Template({
      title,
      role,
      url,
      category,
      key,
      tab,
      name,
      contact,
      badge,
      company,
      bullets: toStringArray(bullets),
      skills: toStringArray(skills),
      templateName,
    });

    await newTemplate.save();

    return res.status(201).json({
      message: "Template added successfully",
      id: newTemplate._id,
      title: newTemplate.title,
      role: newTemplate.role,
      data: newTemplate,
    });
  } catch (err) {
    return res.status(500).json({
      message: err.message,
    });
  }
};

