const userModel = require("../models/user.model");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const blacklistTokenModel = require("../models/blacklist.model");
/**
 * @name registerUserController
 * @description This route is used to register a new user
 * @access Public
 */

async function registerUserController(req, res) {
  const { username, email, password } = req.body;

  if (![username, email, password].every(value => typeof value === "string" && value.trim())) {
    return res.status(400).json({ message: "All fields are required" });
  }
  const isUserAlreadyExists = await userModel.findOne({
    $or: [{ username: username }, { email: email }],
  });
  if (isUserAlreadyExists) {
    return res
      .status(400)
      .json({ message: "User with this email or username already exists" });
  }
  const hash = await bcrypt.hash(password, 10);

  const user = await userModel.create({
    username,
    email,
    password: hash,
  });
  const token = jwt.sign(
    { id: user._id, username: user.username },
    process.env.JWT_SECRET,
    { expiresIn: "1d" },
  );

  res.cookie("token", token, { httpOnly: true, secure: process.env.NODE_ENV === "production", sameSite: "lax", maxAge: 86400000 });
  res.status(201).json({ message: "User created successfully", user:{
    id: user._id,
    username: user.username,
    email: user.email,
  }
  })
}

/***
 * @name loginUserController
 * @description This route is used to login a user
 * @access Public
 */
async function loginUserController(req, res) {
  const { email, password } = req.body;
  if (typeof email !== "string" || typeof password !== "string") return res.sendStatus(400);
  const user = await userModel.findOne({ email: email });

  if(!user){
    return res.status(400).json({ message: "Invalid email or password" });
  }
  const isPasswordValid = await bcrypt.compare(password, user.password);
  if(!isPasswordValid){
    return res.status(400).json({ message: "Invalid email or password" });
  }
  const token = jwt.sign(
    { id: user._id, username: user.username },
    process.env.JWT_SECRET,
    { expiresIn: "1d" },
  );

  res.cookie("token", token, { httpOnly: true, secure: process.env.NODE_ENV === "production", sameSite: "lax", maxAge: 86400000 });
  res.status(200).json({ message: "Login successful", user:{
    id: user._id,
    username: user.username,
    email: user.email,
  }
  })
}

/***
 * @name logoutUserController
 * @description This route is used to logout a user
 * @access Public
 */
async function logoutUserController(req, res) {
    const token = req.cookies.token;
  if (token) {
    await blacklistTokenModel.create({ token });
   
  } 
  res.clearCookie("token");
    res.status(200).json({ message: "Logout successful" });
}
/***
 * @name getMeController
 * @description This route is used to get the current logged in user details
 * @access Private
 */

async function getMeController(req, res) {

    const user = await userModel.findById(req.user.id);
     res.status(200).json({ 
        message: "User details fetched successfully",
        user:{
        id: user._id,
        username: user.username,
        email: user.email
        }
    })
     


}

module.exports = { registerUserController, loginUserController, logoutUserController, getMeController };
