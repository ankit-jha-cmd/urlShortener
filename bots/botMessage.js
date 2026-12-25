const nanoId = require("nano-id");
const Url = require("../models/url");


function toValidLink(text) {
  const link = /^https?:\/\//i.test(text) ? text : "https://" + text;
  try {
    const { hostname } = new URL(link);
    return hostname.includes(".") ? link : null;
  } catch {
    return null;
  }
}

async function handleBotMessage(message) {
  if (message.author.bot) return;

  const [command, text] = message.content.trim().split(/\s+/);
  if (command !== "create") return await message.reply("Hi there!");

  try {
    const redirectUrl = text && toValidLink(text);
    if (!redirectUrl) {
      return await message.reply("Send a valid link, like: create google.com");
    }

    const shortId = nanoId(8);
    await Url.create({ shortId, redirectUrl, visitHistory: [] });

    await message.reply(`Here is your short id: ${shortId}\n${process.env.BASE_URL}${shortId}`);
  } catch (error) {
    console.error(error);
  }
}

module.exports = { handleBotMessage };