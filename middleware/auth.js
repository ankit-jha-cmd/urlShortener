const {getUser} = require("../service/auth");

function checkAuthentication(req, res, next){
  const token = req.cookies?.uid;
  if(!token)  return res.redirect("/login");
  try{
    const user= getUser(token);
    req.user=user;
    next();
  }
  catch(error){
    return res.redirect("/login");
  }
}

module.exports = {checkAuthentication};