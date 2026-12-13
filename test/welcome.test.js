'use strict';

/** Welcome automation: welcomes come from the templates. */

const { src } = require('./helpers/env');
const { describe, it } = require('node:test');
const assert = require('node:assert/strict');

const settingsRepo = src('dashboard/SettingsRepository');
const { handleWelcomeAutomationMemberJoin } = src('features/welcomeAutomationFeature');

const INTRO_CHANNEL = '100000000000000001';

function memberJoining(guildId) {
  const sent = [];
  const channel = { isTextBased: () => true, send: async msg => { sent.push(msg.content ?? msg); } };
  const member = {
    id: '42',
    user: { bot: false },
    toString: () => '<@42>',
    guild: { id: guildId, channels: { fetch: async id => (id === INTRO_CHANNEL ? channel : null) } },
  };
  return { member, sent };
}

describe('welcome on join', () => {
  it('posts a template welcome that mentions the member and the introduce channel', async () => {
    settingsRepo.setFeature('g1', 'welcomeautomation', true, null, {
      triggerChannelId: INTRO_CHANNEL,
      templates: ['Pull up a chair, %s!'],
    });
    const { member, sent } = memberJoining('g1');
    await handleWelcomeAutomationMemberJoin(member);
    assert.deepEqual(sent, [`Pull up a chair, <@42>! Please introduce yourself in <#${INTRO_CHANNEL}>.`]);
  });

  it('posts nothing when welcome automation is off', async () => {
    const { member, sent } = memberJoining('g2');
    await handleWelcomeAutomationMemberJoin(member);
    assert.deepEqual(sent, []);
  });
});

describe('welcome says whose invite was used', () => {
  const tracker = src('features/inviteTracker');

  function guildWithInvites(guildId, invites, vanity = null) {
    const sent = [];
    const channel = { isTextBased: () => true, send: async msg => { sent.push(msg); } };
    const state = { invites, vanity };
    const guild = {
      id: guildId,
      vanityURLCode: vanity ? 'potato' : null,
      fetchVanityData: async () => ({ code: 'potato', uses: state.vanity }),
      invites: { fetch: async () => new Map(state.invites.map(i => [i.code, i])) },
      channels: { fetch: async id => (id === INTRO_CHANNEL ? channel : null) },
    };
    const member = { id: '42', user: { bot: false }, toString: () => '<@42>', guild };
    return { guild, member, sent, state };
  }

  function enable(guildId, extra = {}) {
    settingsRepo.setFeature(guildId, 'welcomeautomation', true, null, {
      triggerChannelId: INTRO_CHANNEL,
      templates: ['Welcome, %s.'],
      ...extra,
    });
  }

  it('names the inviter and how many joined through that link, without pinging them', async () => {
    enable('g3');
    const { guild, member, sent, state } = guildWithInvites('g3', [
      { code: 'abc', uses: 1, maxUses: 0, inviter: { id: '7' } },
      { code: 'def', uses: 5, maxUses: 0, inviter: { id: '8' } },
    ]);
    await tracker.primeGuild(guild);
    state.invites = [
      { code: 'abc', uses: 2, maxUses: 0, inviter: { id: '7' } },
      { code: 'def', uses: 5, maxUses: 0, inviter: { id: '8' } },
    ];
    await handleWelcomeAutomationMemberJoin(member);
    assert.equal(sent.length, 1);
    assert.equal(sent[0].content,
      `Welcome, <@42>. They came in through <@7>'s invite link, the 2nd person to join that way. Please introduce yourself in <#${INTRO_CHANNEL}>.`);
    assert.deepEqual(sent[0].allowedMentions, { users: ['42'] });
  });

  it('spots a single-use invite that was deleted when used', async () => {
    enable('g4');
    const { guild, member, sent, state } = guildWithInvites('g4', [
      { code: 'once', uses: 0, maxUses: 1, inviter: { id: '9' } },
    ]);
    await tracker.primeGuild(guild);
    state.invites = [];
    await handleWelcomeAutomationMemberJoin(member);
    assert.match(sent[0].content, /<@9>'s invite link, the 1st person/);
  });

  it('names the vanity link', async () => {
    enable('g5');
    const { guild, member, sent, state } = guildWithInvites('g5', [], 10);
    await tracker.primeGuild(guild);
    state.vanity = 11;
    await handleWelcomeAutomationMemberJoin(member);
    assert.match(sent[0].content, /server's own invite link \(discord\.gg\/potato\), the 11th person/);
  });

  it('leaves the line out when it cannot tell, or when turned off', async () => {
    enable('g6');
    const a = guildWithInvites('g6', [
      { code: 'a', uses: 0, maxUses: 0, inviter: { id: '1' } },
      { code: 'b', uses: 0, maxUses: 0, inviter: { id: '2' } },
    ]);
    await tracker.primeGuild(a.guild);
    a.state.invites = [
      { code: 'a', uses: 1, maxUses: 0, inviter: { id: '1' } },
      { code: 'b', uses: 1, maxUses: 0, inviter: { id: '2' } },
    ];
    await handleWelcomeAutomationMemberJoin(a.member);
    assert.equal(a.sent[0].content, `Welcome, <@42>. Please introduce yourself in <#${INTRO_CHANNEL}>.`);

    enable('g7', { showInviter: false });
    const b = guildWithInvites('g7', [{ code: 'a', uses: 0, maxUses: 0, inviter: { id: '1' } }]);
    await tracker.primeGuild(b.guild);
    b.state.invites = [{ code: 'a', uses: 1, maxUses: 0, inviter: { id: '1' } }];
    await handleWelcomeAutomationMemberJoin(b.member);
    assert.equal(b.sent[0].content, `Welcome, <@42>. Please introduce yourself in <#${INTRO_CHANNEL}>.`);
  });

  it('writes ordinals correctly', () => {
    assert.deepEqual([1, 2, 3, 4, 11, 12, 13, 21, 22, 101, 111].map(tracker.ordinal),
      ['1st', '2nd', '3rd', '4th', '11th', '12th', '13th', '21st', '22nd', '101st', '111th']);
  });
});
