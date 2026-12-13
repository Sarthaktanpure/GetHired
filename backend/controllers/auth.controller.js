const User = require("../models/user.model.js");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

module.exports.registerController = async (req, res) => {
  try {
    const { name, email, password } = req.body;
    const isExistingUser = await User.findOne({ email });
    if (isExistingUser) {
      return res.status(400).json({ message: "User already exists" });
    }

    // bcrypt the password before saving it to the database
    const newPassword = await bcrypt.hash(password, 10);
    const newUser = new User({
      name: name,
      email: email,
      password: newPassword,
    });

    console.log("New user data:", newUser);
    // toke for the user
    const token = jwt.sign({ id: newUser._id }, process.env.JWT_SECRET, {
      expiresIn: "1d",
    });

    // store the cookie in the browser
    res.cookie("token", token, {
      httpOnly: true,
      id: newUser._id,
      expires: new Date(Date.now() + 24 * 60 * 60 * 1000), // 1 day
    });

    // Save the new user to the database
    await newUser.save();
    res.status(201).json({
      message: "User registered successfully",
      data: newUser._id,
      token: token,
    });
  } catch (err) {
    return res
      .status(500)
      .json({ message: "Internal server error", error: err.message });
  }
};

module.exports.loginController = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({ message: "User not found" });
    }

    const isValidPass = await bcrypt.compare(password, user.password);

    if (!isValidPass) {
      return res.status(400).json({
        message: "Invalid password",
      });
    }

    // creating the token for the user
    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
      expiresIn: "1d",
    });

    // store the cookie in the browser
    res.cookie("token", token, {
      httpOnly: true,
      id: user._id,
      expires: new Date(Date.now() + 24 * 60 * 60 * 1000), // 1 day
    });

    return res.status(201).json({
      message: "User logged in successfully",
      data: user._id,
      token: token,
    });
  } catch (err) {
    return res
      .status(500)
      .json({ message: "Internal server error", error: err.message });
  }
};

module.exports.logoutController = async (req, res) => {
  try {
    const token = req.cookies.token;
    if (!token) {
      return res.status(400).json({ message: "No token found" });
    }
    // removing the token from browser
    res.clearCookie("token", {
      httpOnly: true,
    });
    return res.status(200).json({ message: "User logged out successfully" });
  } catch (err) {
    return res
      .status(500)
      .json({ message: "Internal server error", error: err.message });
  }
};

module.exports.getUserController = async (req, res) => {
  try {
    const token = req.cookies.token;
    if (!token) {
      return res.status(400).json({ message: "No token found" });
    }
    try {
      // verify the token and get the user id from it
      // decode, store the user id in the variable decode
      const decode = await jwt.verify(token, process.env.JWT_SECRET);
      const user = await User.findById(decode.id);

      if (!user) {
        return res.status(400).json({ message: "User not found" });
      }
      return res.status(200).json({ message: "User found", data: user });
    } catch (err) {
      return res
        .status(500)
        .json({ message: "Internal server error", error: err.message });
    }
  } catch (err) {
    return res
      .status(500)
      .json({ message: "Internal server error", error: err.message });
  }
};

