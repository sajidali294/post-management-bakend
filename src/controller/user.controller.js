const User = require("../model/user.model");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

const registerUser = async (req, res) => {
  try {
    const { name, email, phone, password, confirmPassword } = req.body;
    console.log("data coming", name, email, phone, password, confirmPassword);

    if (password !== confirmPassword) {
      res.status(500).json({
        success: false,
        message: "Password doesn't matched!!",
      });
    }
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      res.status(500).json({
        success: false,
        message: "Email already Register!!",
      });
    }
    const hashpassword = await bcrypt.hash(password, 10);
    const newUser = await User.create({
      name,
      email,
      phone,
      password: hashpassword,
    });

    res.status(201).json({
      success: true,
      message: "User Register Successfully!!",
      data: newUser,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;
    console.log("data coming", email, password);
    const existingUser = await User.findOne({ email });
    console.log("existingUser", existingUser);
    
    if (!existingUser) {
      res.status(500).json({
        success: false,
        message: "Email Not Register!!",
      });
    }

    const token = await jwt.sign({email: existingUser.email, role: existingUser.role}, process.env.JWT_SECRET_KEY)

    res.status(200).json({
      success: true,
      message: "User Login Successfully!!",
      token: token,
      user: {
        id: existingUser._id,
        name: existingUser.name,
        phone: existingUser.phone,
        email: existingUser.email,
        role: existingUser.role
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = {
  registerUser,
  loginUser,
};
