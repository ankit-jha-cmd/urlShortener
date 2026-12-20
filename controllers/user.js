const User = require("../models/user");
const { setUser } = require("../service/auth");

async function handleUserSignUp(req, res){
  const {name, email, password}= req.body;
  await User.create({
    name, 
    email,
    password
  });
  console.log("user signup entry created");
  res.redirect("/login");
}

async function handleUserLogin(req, res){
  const {email, password} = req.body;
  const user= await User.findOne({email, password});
  if(!user){
    return res.render("login", {
      error: "wrong email or password"
    });
  }
  const token = setUser(user);
  res.cookie("uid", token);
  res.redirect("/");
}

module.exports = {handleUserSignUp, handleUserLogin};