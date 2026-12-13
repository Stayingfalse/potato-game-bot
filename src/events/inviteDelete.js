'use strict';

const { onInviteDelete } = require('../features/inviteTracker');

module.exports = {
  name: 'inviteDelete',

  execute(invite) {
    onInviteDelete(invite);
  },
};
