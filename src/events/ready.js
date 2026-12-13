const { PermissionFlagsBits } = require('discord.js');
const { restoreGames } = require('../db/restore');
const { primeAllGuilds } = require('../features/inviteTracker');

module.exports = {
  name: 'clientReady',
  once: true,

  async execute(client) {
    console.log(`✅ Logged in as ${client.user.tag}`);
    console.log(`   Serving ${client.guilds.cache.size} guild(s).`);
    console.log(`   Run "npm run deploy" once to register slash commands.`);

    // ── Invite URL ─────────────────────────────────────────────────────────
    const permissions =
      PermissionFlagsBits.ViewChannel |
      PermissionFlagsBits.SendMessages |
      PermissionFlagsBits.EmbedLinks |
      PermissionFlagsBits.ReadMessageHistory |
      PermissionFlagsBits.CreatePublicThreads |
      PermissionFlagsBits.CreatePrivateThreads |
      PermissionFlagsBits.SendMessagesInThreads |
      PermissionFlagsBits.ManageThreads |
      PermissionFlagsBits.ManageRoles |
      PermissionFlagsBits.ManageGuild; // Read invites, to say whose invite a new member used

    const inviteUrl =
      `https://discord.com/api/oauth2/authorize` +
      `?client_id=${client.user.id}` +
      `&permissions=${permissions}` +
      `&scope=bot%20applications.commands`;

    console.log(`\n🔗 Invite URL (all required permissions):\n   ${inviteUrl}\n`);

    // ── Crash recovery ─────────────────────────────────────────────────────
    try {
      await restoreGames(client);
    } catch (err) {
      console.error('[Restore] Error during game restore:', err);
    }

    // ── Invite tracking (for "joined through X's invite" in welcomes) ───────
    primeAllGuilds(client).catch((err) => {
      console.error('[InviteTracker] Failed to read invites:', err);
    });

    // ── Birthday announcements ──────────────────────────────────────────────
    try {
      client.birthdayManager.start(client);
      console.log('[BirthdayManager] Hourly birthday check scheduled (each server announces at its own hour and timezone).');
    } catch (err) {
      console.error('[BirthdayManager] Failed to start:', err);
    }
  },
};
