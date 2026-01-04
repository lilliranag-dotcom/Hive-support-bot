const { REST, Routes, SlashCommandBuilder } = require('discord.js');

const TOKEN = 'MTQ1NzEyODcwODg3NDk2MDk5MQ.GhNof_.zv4xt1mYvkj_LhbAgVlONiPsI_9P7zqGXI0Em0';
const GUILD_ID = '1457122956995068152';
const CLIENT_ID = '1457128708874960991';

const commands = [
  new SlashCommandBuilder()
    .setName('ping')
    .setDescription('Replies with Pong!'),

  new SlashCommandBuilder()
    .setName('addpoints')
    .setDescription('Add points to a user')
    .addUserOption(option =>
      option.setName('user')
        .setDescription('User to give points to')
        .setRequired(true))
    .addIntegerOption(option =>
      option.setName('amount')
        .setDescription('Number of points to add')
        .setRequired(true)),

  new SlashCommandBuilder()
    .setName('reset')
    .setDescription('Reset all points to 0 for the week'),

  new SlashCommandBuilder()
    .setName('report')
    .setDescription('Show all users and their points'),

  new SlashCommandBuilder()
    .setName('simulate')
    .setDescription('Simulate Twitch activity for a user')
    .addUserOption(option =>
      option.setName('user')
        .setDescription('User to simulate activity for')
        .setRequired(true))
    .addStringOption(option =>
      option.setName('activity')
        .setDescription('Type of activity: watchTime, chat, raid, sub, bits')
        .setRequired(true))
    .addIntegerOption(option =>
      option.setName('value')
        .setDescription('Minutes (watch/chat) or bits (bits)')
        .setRequired(false)),

  new SlashCommandBuilder()
    .setName('mypoints')
    .setDescription('Check your personal points total')
].map(command => command.toJSON());


const rest = new REST({ version: '10' }).setToken(TOKEN);

(async () => {
  try {
    console.log('Registering commands...');

    await rest.put(
      Routes.applicationGuildCommands(CLIENT_ID, GUILD_ID),
      { body: commands }
    );

    console.log('Commands registered successfully!');
  } catch (error) {
    console.error(error);
  }
})();
