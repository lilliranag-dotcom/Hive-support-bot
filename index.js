const { Client, GatewayIntentBits } = require('discord.js');

const client = new Client({
  intents: [GatewayIntentBits.Guilds],
});

client.once('ready', () => {
  console.log(`Logged in as ${client.user.tag}`);
});


client.on('interactionCreate', async interaction => {
  if (!interaction.isChatInputCommand()) return;

  if (interaction.commandName === 'ping') {
    await interaction.reply('Pong!');
  }
});

const fs = require('fs');

function addTwitchPoints(userId, activity) {
  if (!points[userId]) points[userId] = { total: 0, lastBitTime: 0 };

  switch(activity.type) {
    case 'watchTime':
      points[userId].total += Math.floor(activity.minutes / 10) * 2;
      break;

    case 'chat':
      points[userId].total += Math.floor(activity.minutes / 3) * 3;
      break;

    case 'raid':
      points[userId].total += 1;
      break;

    case 'sub':
      points[userId].total += 3;
      break;

    case 'bits':
      const now = Date.now();
      const lastBitTime = points[userId].lastBitTime || 0;

      if (now - lastBitTime >= 5 * 60 * 1000) { // 5 minutes cooldown
        const pointsToAdd = Math.floor(activity.bits / 25);
        points[userId].total += pointsToAdd;
        points[userId].lastBitTime = now;
      }
      break;

    default:
      console.log('Unknown activity:', activity.type);
  }

  fs.writeFileSync(pointsFile, JSON.stringify(points, null, 2));
}

const pointsFile = './points.json';
let points = require(pointsFile);

client.on('interactionCreate', async interaction => {
  if (!interaction.isChatInputCommand()) return;

  if (interaction.commandName === 'addpoints') {
    // Example: /addpoints @user 5
    const user = interaction.options.getUser('user');
    const amount = interaction.options.getInteger('amount');

    if (!user || !amount) {
      return interaction.reply('Please specify a user and a point amount.');
    }

    if (!points[user.id]) {
      points[user.id] = { total: 0 };
    }

    points[user.id].total += amount;
    fs.writeFileSync(pointsFile, JSON.stringify(points, null, 2));

    await interaction.reply(`${user.username} now has ${points[user.id].total} points.`);
  }

  if (interaction.commandName === 'reset') {
    for (const userId in points) {
      points[userId].total = 0;
    }
    fs.writeFileSync(pointsFile, JSON.stringify(points, null, 2));
    await interaction.reply('All points have been reset to 0 for the new week!');
  }


if (interaction.commandName === 'report') {
  if (Object.keys(points).length === 0) {
    return interaction.reply('No points have been recorded yet.');
  }

  let report = 'Current points:\n';
  for (const userId in points) {
    const user = await client.users.fetch(userId); // ✅ inside async function
    const total = points[userId].total;
    report += `${user.username}: ${total} points\n`;
  }

  if (report.length > 1990) report = report.substring(0, 1990) + '...';
  await interaction.reply(report);
}
if (interaction.commandName === 'simulate') {
  const user = interaction.options.getUser('user');
  const activityType = interaction.options.getString('activity');
  const value = interaction.options.getInteger('value') || 0;

  if (!user || !activityType) {
    return interaction.reply('Please specify a user and an activity type.');
  }

  let activityData = {};

  switch(activityType) {
    case 'watchTime':
    case 'chat':
      activityData = { type: activityType, minutes: value };
      break;

    case 'bits':
      activityData = { type: 'bits', bits: value };
      break;

    case 'raid':
    case 'sub':
      activityData = { type: activityType };
      break;

    default:
      return interaction.reply('Unknown activity type.');
  }

  addTwitchPoints(user.id, activityData);

  await interaction.reply(`Simulated ${activityType} for ${user.username}. Total points: ${points[user.id].total}`);
}
if (interaction.commandName === 'mypoints') {
  const userId = interaction.user.id;

  if (!points[userId]) {
    return interaction.reply("You don't have any points yet.");
  }

  await interaction.reply(`You currently have ${points[userId].total} points.`);
}
});
client.login('MTQ1NzEyODcwODg3NDk2MDk5MQ.GhNof_.zv4xt1mYvkj_LhbAgVlONiPsI_9P7zqGXI0Em0');