const jwt = require("jsonwebtoken");
require("dotenv").config();
const secretKey= process.env.JWT_SECRET;

function setUser(user){
  const payload={
    _id: user._id,
    email: user.email
  }
  return jwt.sign(payload, secretKey);
}

function getUser(token){
  return jwt.verify(token, secretKey);
}


module.exports={
  setUser,
  getUser
};