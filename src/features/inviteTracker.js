'use strict';

/**
 * Works out which invite a new member used.
 *
 * Discord does not say which invite a member joined with, so we keep each
 * guild's invite use counts in memory and, when someone joins, look for the
 * invite whose count went up. That needs the bot to have Manage Server (to
 * list invites) and the GuildInvites intent (to hear about new and deleted
 * invites). Without them, or when it can't tell (two people joined at once,
 * or they came from Server Discovery), it returns null and the welcome simply
 * leaves the invite line out.
 */

/** guildId -> { invites: Map<code, { uses, maxUses, inviterId }>, vanityUses: number|null } */
const cache = new Map();

function snapshotInvite(invite) {
  return {
    uses: invite.uses ?? 0,
    maxUses: invite.maxUses ?? 0,
    inviterId: invite.inviter?.id ?? invite.inviterId ?? null,
  };
}

async function fetchInviteSnapshot(guild) {
  const invites = new Map();
  const fetched = await guild.invites.fetch({ cache: false });
  for (const invite of fetched.values()) {
    invites.set(invite.code, snapshotInvite(invite));
  }

  let vanityUses = null;
  if (guild.vanityURLCode && typeof guild.fetchVanityData === 'function') {
    const vanity = await guild.fetchVanityData().catch(() => null);
    if (vanity) vanityUses = vanity.uses ?? 0;
  }
  return { invites, vanityUses, vanityCode: guild.vanityURLCode || null };
}

/** Records the guild's current invite counts. Fails quietly without Manage Server. */
async function primeGuild(guild) {
  if (!guild) return;
  try {
    cache.set(guild.id, await fetchInviteSnapshot(guild));
  } catch (err) {
    cache.delete(guild.id);
    if (err?.code !== 50013) { // 50013 = Missing Permissions
      console.error(`[InviteTracker] Could not read invites for ${guild.id}:`, err.message);
    }
  }
}

async function primeAllGuilds(client) {
  await Promise.all([...client.guilds.cache.values()].map((guild) => primeGuild(guild)));
}

function onInviteCreate(invite) {
  const entry = invite.guild && cache.get(invite.guild.id);
  if (entry) entry.invites.set(invite.code, snapshotInvite(invite));
}

function onInviteDelete(invite) {
  // Keep it: a single-use invite is deleted the moment it's used, and the join
  // handler needs the old entry to see that. It's dropped at the next join.
  const entry = invite.guild && cache.get(invite.guild.id);
  const known = entry?.invites.get(invite.code);
  if (known) known.deleted = true;
}

/**
 * Finds the invite the newest member used, and updates the cache.
 * Returns { kind: 'invite', code, inviterId, uses }, { kind: 'vanity', code, uses }, or null.
 */
async function resolveJoinInvite(guild) {
  if (!guild) return null;
  const before = cache.get(guild.id);

  let after;
  try {
    after = await fetchInviteSnapshot(guild);
  } catch {
    return null;
  }
  cache.set(guild.id, after);
  if (!before) return null;

  const candidates = [];
  for (const [code, now] of after.invites) {
    const then = before.invites.get(code);
    const thenUses = then ? then.uses : 0;
    if (now.uses > thenUses) {
      candidates.push({ kind: 'invite', code, inviterId: now.inviterId, uses: now.uses, increase: now.uses - thenUses });
    }
  }

  // An invite that vanished on its last allowed use (e.g. single-use links).
  for (const [code, then] of before.invites) {
    if (after.invites.has(code)) continue;
    if (then.maxUses > 0 && then.uses + 1 >= then.maxUses) {
      candidates.push({ kind: 'invite', code, inviterId: then.inviterId, uses: then.uses + 1, increase: 1 });
    }
  }

  if (after.vanityUses != null && before.vanityUses != null && after.vanityUses > before.vanityUses) {
    candidates.push({ kind: 'vanity', code: after.vanityCode, uses: after.vanityUses, increase: after.vanityUses - before.vanityUses });
  }

  // Only answer when exactly one link moved, by exactly one use.
  if (candidates.length !== 1 || candidates[0].increase !== 1) return null;
  const { increase, ...result } = candidates[0];
  return result;
}

function ordinal(n) {
  const mod100 = n % 100;
  if (mod100 >= 11 && mod100 <= 13) return `${n}th`;
  switch (n % 10) {
    case 1: return `${n}st`;
    case 2: return `${n}nd`;
    case 3: return `${n}rd`;
    default: return `${n}th`;
  }
}

/** The sentence added to the welcome, or '' when nothing useful is known. */
function describeJoinInvite(info) {
  if (!info || !(info.uses > 0)) return '';
  const nth = ordinal(info.uses);
  if (info.kind === 'vanity') {
    const link = info.code ? ` (discord.gg/${info.code})` : '';
    return `They came in through the server's own invite link${link}, the ${nth} person to join that way.`;
  }
  if (info.kind === 'invite' && info.inviterId) {
    return `They came in through <@${info.inviterId}>'s invite link, the ${nth} person to join that way.`;
  }
  return '';
}

function _resetForTests() {
  cache.clear();
}

module.exports = {
  primeGuild,
  primeAllGuilds,
  onInviteCreate,
  onInviteDelete,
  resolveJoinInvite,
  describeJoinInvite,
  ordinal,
  _resetForTests,
};
