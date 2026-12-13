'use strict';

const { onInviteCreate } = require('../features/inviteTracker');

module.exports = {
  name: 'inviteCreate',

  execute(invite) {
    onInviteCreate(invite);
  },
};
