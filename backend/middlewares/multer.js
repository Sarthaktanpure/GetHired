const multer = require("multer");
const path = require("path");
const fileFilter = (req, file, cb) => {
  const allowedMimes = ["application/pdf"];
  const allowedExts = [".pdf"];
  const ext = path.extname(file.originalname).toLowerCase();

  if (allowedMimes.includes(file.mimetype) && allowedExts.includes(ext)) {
    cb(null, true); // Accept the file
  } else {
    cb(new Error("Invalid file type. PDF'S are allowed."), false); // Reject the file
  }
};

const storage = multer.memoryStorage();
const upload = multer({
  storage: storage,
  fileFilter: fileFilter,
  limits: {
    fileSize: 10 * 1024 * 1024, // 10MB
  },
});

module.exports = {
  fileFilter: fileFilter,
  storage: storage,
  upload: upload,
};
