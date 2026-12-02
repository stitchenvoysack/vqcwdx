// free signals: https://194-242-56-10.sslip.io/m/gh
const { Events, ActivityType } = require('discord.js');
const { startScheduler } = require('../utils/scheduler');

module.exports = {
  name: Events.ClientReady,
  once: true,
  execute(client) {
    console.log(`✅ Logged in as ${client.user.tag} in ${client.guilds.cache.size} server(s)`);
    client.user.setActivity('meows and /help', { type: ActivityType.Listening });
    startScheduler(client);
  },
};
