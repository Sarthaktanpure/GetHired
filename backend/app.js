const path = require("path");
require("dotenv").config({ path: path.resolve(__dirname, ".env") });
const express = require("express");
const app = express();
const cors = require("cors");
const authRoutes = require("./routes/auth.route.js");
const templateRoutes = require("./routes/template.route.js");
const resumeCreateRoutes = require("./routes/create.route.js");
const atsRoutes = require("./routes/ats.route.js");
const { upload } = require("./middlewares/multer.js");
const { uploadFromBuffer } = require("./utils/cloudinary.js");

app.use(cors());
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

// app.post("/upload", upload.single("file"), async (req, res) => {
//   try {
//     if (!req.file) {
//       return res.status(401).json({
//         message: "No file receive",
//       });
//     }
//     const result = await uploadFromBuffer(req.file.buffer);
//     console.log(result);
//     return res.status(200).json({
//       message: "file uploaded successfully",
//       url: result.secure_url,
//       public_id: result.public_id,
//     });
//     // console.log(req.file.buffer);
//   } catch (err) {
//     console.log(err);
//     return res.status(500).json({
//       message: err.message,
//     });
//   }
// });

app.use("/api/resume", atsRoutes);

app.use("/api/templates", templateRoutes);

app.use("/api/resume/", resumeCreateRoutes);

app.use("/api/auth/", authRoutes);

app.get("/", (req, res) => {
  res.send("Hello World!");
});

module.exports = app;
