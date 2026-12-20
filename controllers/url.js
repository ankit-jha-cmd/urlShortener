const Url = require("../models/url");
const nanoId= require("nano-id");

async function handleGenerateShortUrl(req, res){
  const body= req.body;
  if(!body || !body.url){
    return res.status(400).json({error: 'bad request'});
  }

  const shortId= nanoId(8);
  let redirectUrl = body.url;
  if(!redirectUrl.startsWith("http://") && !redirectUrl.startsWith("https://")){
    redirectUrl= "https://"+ redirectUrl;
  }

  await Url.create({
    shortId: shortId,
    redirectUrl: redirectUrl,
    visitHistory: [],
    createdBy: req.user._id
  })
  return res.render("home", {
    id: shortId
  });
}

async function handleRedirectReq(req, res){
  const shortId= req.params.shortId;
  const entry = await Url.findOne({shortId});
  if(!entry) return res.status(404).json({error: "not found"});
  entry.visitHistory.push({
    timestamp: Date.now()
  });
  await entry.save();
  return res.redirect(entry.redirectUrl);
}

async function handleGetAnalytics(req, res){
  const shortId = req.params.shortId;
  const entry = await Url.findOne({shortId});
  if(!entry) return res.status(404).json({error: "not found"});
  return res.json({
    Totalclicks: entry.visitHistory.length,
    Analytics: entry.visitHistory 
  });
}

module.exports={handleGenerateShortUrl, handleRedirectReq, handleGetAnalytics};