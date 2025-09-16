const userModel = require("../models/userModel");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

// Helper function to validate role vs email domain
const validateEmailDomain = (email, role) => {
  if (role === "admin" && !email.endsWith("@adm.com")) return false;
  if (role === "hospital" && !email.endsWith("@hos.com")) return false;
  if (role === "organisation" && !email.endsWith("@org.com")) return false;
  return true;
};

// REGISTER
const registerController = async (req, res) => {
  try {
    const { email, password, role } = req.body;

    // check if user exists
    const existingUser = await userModel.findOne({ email });
    if (existingUser) {
      return res.status(200).send({
        success: false,
        message: "User already exists",
      });
    }

    // validate email domain based on role
    if (!validateEmailDomain(email, role)) {
      return res.status(400).send({
        success: false,
        message: `Invalid email for role ${role}`,
      });
    }

    // hash password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // save user
    const user = new userModel({ ...req.body, password: hashedPassword });
    await user.save();

    return res.status(201).send({
      success: true,
      message: "User registered successfully",
      user,
    });
  } catch (error) {
    console.log(error);
    res.status(500).send({
      success: false,
      message: "Error in Register API",
      error,
    });
  }
};

// LOGIN
const loginController = async (req, res) => {
  try {
    const { email, password, role } = req.body;
    const user = await userModel.findOne({ email });

    if (!user) {
      return res.status(404).send({
        success: false,
        message: "Invalid Credentials",
      });
    }

    // role check
    if (user.role !== role) {
      return res.status(400).send({
        success: false,
        message: "Role does not match",
      });
    }

    // validate email domain based on role
    if (!validateEmailDomain(email, role)) {
      return res.status(400).send({
        success: false,
        message: `Invalid email for role ${role}`,
      });
    }

    // password check
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).send({
        success: false,
        message: "Invalid Credentials",
      });
    }

    // generate token
    const token = jwt.sign({ userId: user._id }, process.env.JWT_SECRET, {
      expiresIn: "1d",
    });

    return res.status(200).send({
      success: true,
      message: "Login Successful",
      token,
      user,
    });
  } catch (error) {
    console.log(error);
    res.status(500).send({
      success: false,
      message: "Error in Login API",
      error,
    });
  }
};

// GET CURRENT USER
const currentUserController = async (req, res) => {
  try {
    const user = await userModel.findOne({ _id: req.body.userId });
    return res.status(200).send({
      success: true,
      message: "User fetched successfully",
      user,
    });
  } catch (error) {
    console.log(error);
    return res.status(500).send({
      success: false,
      message: "Unable to get current user",
      error,
    });
  }
};

module.exports = { registerController, loginController, currentUserController };
