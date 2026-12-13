'use strict';

const { primeGuild } = require('../features/inviteTracker');

module.exports = {
  name: 'guildCreate',

  async execute(guild) {
    await primeGuild(guild);
  },
};
