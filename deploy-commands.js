const { REST, Routes } = require('discord.js');

// Replace with your bot's token
const token = 'MTQ1NzEyODcwODg3NDk2MDk5MQ.GhNof_.zv4xt1mYvkj_LhbAgVlONiPsI_9P7zqGXI0Em0';
// Replace with your server's ID
const guildId = '1457122956995068152';
// Replace with your application ID (same as Client ID)
const clientId = '1457128708874960991';

const commands = [
  {
    name: 'ping',
    description: 'Replies with Pong!'
  },
];

const rest = new REST({ version: '10' }).setToken(token);

(async () => {
  try {
    console.log('Started refreshing application (/) commands.');

    await rest.put(
      Routes.applicationGuildCommands(clientId, guildId),
      { body: commands },
    );

    console.log('Successfully reloaded application (/) commands.');
  } catch (error) {
    console.error(error);
  }
})();