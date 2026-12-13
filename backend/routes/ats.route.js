const express = require("express");
const router = express.Router();
const atsController = require("../controllers/ats.controller.js");
const { upload } = require("../middlewares/multer.js");


router.post("/ats-score", upload.single("file"), atsController.atsScoreController);

module.exports = router;