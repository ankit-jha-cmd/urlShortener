const express = require("express");
const router= express.Router();
const {handleGenerateShortUrl, handleRedirectReq, handleGetAnalytics}= require('../controllers/url');
const {checkAuthentication}= require("../middleware/auth")

router.post('/', checkAuthentication, handleGenerateShortUrl);

router.get('/:shortId', handleRedirectReq);

router.get('/analytics/:shortId', checkAuthentication, handleGetAnalytics);

module.exports=router;