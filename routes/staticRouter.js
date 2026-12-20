const express= require("express");
const staticRouter= express.Router();
const urls = require("../models/url");
const {checkAuthentication}= require("../middleware/auth")

staticRouter.get("/" , checkAuthentication, async( req, res)=>{
  const url = await urls.find({
    createdBy: req.user._id
  });
  return res.render("home", {url});
})

staticRouter.get("/signup", async(req, res)=>{
  return res.render("signup");
})

staticRouter.get("/login", async(req, res)=>{
  return res.render("login");
})

module.exports= staticRouter;