require("dotenv").config({ path: require("path").join(__dirname, "../key.env") });
const { Client, GatewayIntentBits } = require("discord.js");
const { handleBotMessage } = require("./botMessage");
const connectMongoDb = require("../connection");

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent,
  ],
});

client.once("clientReady", () => {
  console.log(`connected as ${client.user.tag}`);
});

client.on("messageCreate", handleBotMessage);

client.on("interactionCreate", async (interaction) => {
  if (!interaction.isChatInputCommand()) return;
  if (interaction.commandName === "ping") await interaction.reply("pong");
});

async function start() {
  await connectMongoDb("mongodb://127.0.0.1:27017/short-url");
  await client.login(process.env.DISCORD_TOKEN);
}

start().catch(console.error);