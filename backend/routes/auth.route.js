const express = require("express");
const router = express.Router();
const authController = require("../controllers/auth.controller.js");

router.post("/register", authController.registerController);

router.post("/login", authController.loginController);

router.post("/logout", authController.logoutController);

router.get("/profile", authController.getUserController);


module.exports = router;
