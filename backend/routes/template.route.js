const express = require("express");
const router = express.Router();
const templateController = require("../controllers/template.controller");
const { upload } = require("../middlewares/multer");

router.get("/listings", templateController.listingsController);
router.get("/listings/:id", templateController.resumeController);
router.post("/upload", upload.single("file"), templateController.uploadController);

module.exports = router;
