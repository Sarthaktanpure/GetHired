const express = require("express");
const router = express.Router();
const resumeController = require("../controllers/create.controller.js");

// create resume router.
router.post("/create", resumeController.createResumeController);
// update resume router.
// delete resume router.

module.exports = router;