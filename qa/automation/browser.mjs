import assert from 'node:assert/strict';
import { chromium } from 'playwright';

const site = new URL(process.env.QA_URL ?? 'http://127.0.0.1:4173');
assert.ok(['localhost', '127.0.0.1', '[::1]'].includes(site.hostname), 'Use a local preview URL');
const browser = await chromium.launch({
  executablePath: process.env.QA_CHROMIUM || undefined,
  headless: true,
});
console.log(`Browser: Chromium ${browser.version()}`);

const player = {
  id: 'qa-player', email: 'player@example.com', username: 'qa_player', firstName: 'Test',
  lastName: 'Player', phone: '+2348000000000', country: 'Nigeria', dateOfBirth: '1995-01-01',
  displayName: 'QA Player', avatar: '\u{1f98a}', rating: 1200, tier: 'Silver',
  joinedAt: '2026-01-01T00:00:00Z', role: 'player',
};
const balance = 100000;
const codeResponse = { ok: true, expiresInSeconds: 300, resendAvailableInSeconds: 0 };
const session = { ok: true, user: player, balance };
const results = [];
const selected = process.env.QA_CASES?.split(',').map((item) => item.trim()).filter(Boolean);
const button = (page, name) => page.getByRole('button', { name, exact: typeof name === 'string' });
const visible = (locator) => locator.waitFor({ state: 'visible' });

async function run(id, name, action, { width = 390, signedIn = true, routes = {} } = {}) {
  if (selected?.length && !selected.includes(id)) return;
  const context = await browser.newContext({
    viewport: { width, height: 844 },
    isMobile: width < 600,
    hasTouch: width < 600,
    serviceWorkers: 'block',
  });
  const runtimeErrors = [];
  try {
    await context.route('**/*', async (route) => {
      const url = new URL(route.request().url());
      const handler = url.pathname.startsWith('/api/') ? routes[url.pathname] : undefined;
      if (handler) return route.fulfill(await handler(route.request()));
      if (url.pathname === '/api/auth/login') return route.fulfill({ json: session });
      if (url.pathname.endsWith('/profile') && url.pathname.startsWith('/api/users/')) {
        return route.fulfill({ status: 503, json: { ok: false, error: 'Profile fixture unavailable' } });
      }
      if (url.pathname === '/api/wallet/qa-player') return route.fulfill({ json: { ok: true, balance } });
      if (url.pathname === '/api/wallet/qa-player/transactions') return route.fulfill({ json: { ok: true, transactions: [] } });
      if (url.pathname === '/api/matches/record' || url.pathname === '/api/users/qa-player/balance') {
        return route.fulfill({ json: { ok: true, balance } });
      }
      if (url.origin === site.origin && !/^\/(api|socket\.io)(\/|$)/.test(url.pathname)) return route.continue();
      return route.abort();
    });
    await context.routeWebSocket(/.*/, (socket) => socket.close());
    const page = await context.newPage();
    page.setDefaultTimeout(5500);
    page.on('pageerror', (error) => runtimeErrors.push(error.message));
    await page.goto(site.href, { waitUntil: 'domcontentloaded' });
    if (signedIn) {
      await page.getByLabel('Email or username').fill(player.email);
      await page.getByLabel('Password', { exact: true }).fill('synthetic-password');
      await button(page, 'Sign in').click();
      await visible(page.getByRole('heading', { name: 'Choose a game' }));
    }
    await action(page);
    assert.deepEqual(runtimeErrors, [], 'Uncaught browser errors');
    results.push({ id, name, result: 'PASS' });
    console.log(`PASS ${id} ${name}`);
  } catch (error) {
    results.push({ id, name, result: 'FAIL' });
    console.log(`FAIL ${id} ${name}\n${String(error.message)}`);
  } finally {
    await context.close();
  }
}

async function assertFits(page, expectedWidth) {
  const size = await page.evaluate(() => ({
    viewport: window.innerWidth, document: document.documentElement.scrollWidth,
  }));
  assert.equal(size.viewport, expectedWidth, 'Viewport should match the device width');
  assert.ok(size.document <= size.viewport, `Horizontal overflow (${size.document} > ${size.viewport})`);
}

async function register(page, dateOfBirth) {
  await button(page, /create an account/i).click();
  for (const [label, value] of [
    ['First name', player.firstName], ['Last name', player.lastName], ['Email', player.email],
    ['Phone number', player.phone], ['Country / region', player.country], ['Date of birth', dateOfBirth],
    ['Username', player.username], ['Password', 'synthetic-password'],
  ]) await page.getByLabel(label, { exact: true }).fill(value);
  await button(page, 'Review details').click();
}

async function placeOpeningWord(page, firstSquare) {
  const hint = page.getByText(/Playable from this rack:/);
  await visible(hint);
  const text = await hint.locator('..').innerText();
  const word = text.match(/Playable from this rack:\s*([A-Z]+)/)?.[1] ??
    (await hint.innerText()).match(/Playable from this rack:\s*([A-Z]+)/)?.[1];
  assert.ok(word, 'An opening word should be available');
  const { row, column } = firstSquare ?? { row: 8, column: 8 - Math.floor(word.length / 2) };
  for (const [index, letter] of [...word].entries()) {
    await button(page, new RegExp(`^Rack tile ${letter} `)).first().click();
    await button(page, new RegExp(`^Board row ${row} column ${column + index}$`)).click();
  }
  await button(page, 'Commit word').click();
}

try {
  await run('AUTH-01', 'registration and player card recover from a failed request', async (page) => {
    await register(page, player.dateOfBirth);
    await page.getByLabel('Verification code').fill('123456');
    await button(page, 'Verify & continue').click();
    await page.getByLabel('Display name').fill(player.displayName);
    await button(page, player.avatar).click();
    await button(page, 'Enter the arena').click();
    await visible(page.getByText('Temporary QA error', { exact: true }));
    await visible(page.getByRole('heading', { name: 'Build your player card' }));
    await button(page, 'Enter the arena').click();
    await visible(page.getByRole('heading', { name: 'Choose a game' }));
  }, { signedIn: false, routes: {
    '/api/auth/request-email-code': () => ({ json: codeResponse }),
    '/api/auth/verify-email-code': () => ({ json: { ...codeResponse, verificationToken: 'qa-verification' } }),
    '/api/auth/register': (() => {
      let attempts = 0;
      return (request) => {
        const data = request.postDataJSON();
        assert.equal(data.displayName, player.displayName);
        assert.equal(data.avatar, player.avatar);
        assert.equal(data.verificationToken, 'qa-verification');
        return ++attempts === 1 ? { status: 503, json: { ok: false, error: 'Temporary QA error' } } : { json: session };
      };
    })(),
  } });

  await run('AUTH-02', 'underage registration is stopped and form fits at 320px', async (page) => {
    await register(page, '2020-01-01');
    await visible(page.getByText('You must be at least 18 years old to register.'));
    await assertFits(page, 320);
  }, { signedIn: false, width: 320 });

  await run('AUTH-03', 'password reset form rejects mismatch and accepts a valid response', async (page) => {
    await button(page, 'Forgot password?').click();
    await page.getByLabel('Email or username').fill(player.email);
    await button(page, 'Send reset code').click();
    await page.getByLabel('Reset code').fill('123456');
    await page.getByLabel('New password', { exact: true }).fill('synthetic-reset');
    await page.getByLabel('Confirm password').fill('different-password');
    await button(page, 'Reset password and sign in').click();
    await visible(page.getByText('Your password confirmation does not match.'));
    await page.getByLabel('Confirm password').fill('synthetic-reset');
    await button(page, 'Reset password and sign in').click();
    await visible(page.getByRole('heading', { name: 'Choose a game' }));
  }, { signedIn: false, routes: {
    '/api/auth/request-password-reset': () => ({ json: codeResponse }),
    '/api/auth/reset-password': (request) => {
      assert.equal(request.postDataJSON().newPassword, 'synthetic-reset');
      return { json: session };
    },
  } });

  for (const [id, game] of [
    ['SET-01', 'Ludo Rush'], ['SET-02', 'Grandline Chess'], ['SET-03', 'Whot Arena'],
    ['SET-04', 'WordForge'], ['SET-05', 'Scrabble Social'],
  ]) {
    await run(id, `${game} opens phone-width setup, offers both modes and returns Home`, async (page) => {
      await button(page, new RegExp(game)).click();
      await visible(button(page, 'Start solo match'));
      await button(page, /^Friends online\b/).click();
      await visible(button(page, /Open (?:friends|room)/));
      await assertFits(page, 390);
      await button(page, 'Back').click();
      await visible(page.getByRole('heading', { name: 'Choose a game' }));
    });
  }

  for (const [id, game] of [['CHL-01', 'WordForge'], ['CHL-02', 'Scrabble Social']]) {
    await run(id, `${game} challenge retains the selected game and stake`, async (page) => {
      await button(page, new RegExp(game)).click();
      await page.getByLabel('Solo stake').fill('2500');
      await button(page, 'Create online challenge').click();
      await visible(page.getByText('Selected game', { exact: true }));
      await visible(page.getByText(game, { exact: true }).last());
      assert.equal(await page.getByLabel('Stake per player').inputValue(), '2500');
      for (const email of ['guest@example.com', 'second@example.com']) {
        await page.getByLabel('Invite by email').fill(email);
        await button(page, 'Add email').click();
      }
      await visible(page.getByText('2 queued', { exact: true }));
      await button(page, '\u2715').click();
      await button(page, 'Home').click();
      await visible(page.getByRole('heading', { name: 'Choose a game' }));
    });
  }

  await run('WRD-01', 'WordForge solo round reaches a result', async (page) => {
    await button(page, /WordForge/).click();
    await button(page, 'Start solo match').click();
    await button(page, 'Reveal rack').click();
    await button(page, 'Finish turn').click();
    await visible(page.getByText('Match result', { exact: true }));
  });

  await run('WRD-02', 'WordForge counts and scores a valid word once', async (page) => {
    await button(page, /WordForge/).click();
    await page.getByLabel('Solo stake').fill('0');
    await page.evaluate(() => {
      // Generate three Es and four Bs before shuffling the seven-tile rack.
      let draw = 0;
      Math.random = () => (draw++ % 13 < 3 ? 0.25 : 0);
    });
    await button(page, 'Start solo match').click();
    await button(page, 'Reveal rack').click();
    const word = page.getByPlaceholder(/Type a word/);
    const play = button(page, 'Play');
    await word.fill('BE');
    await play.click();
    await visible(page.getByText('Minimum 3 letters.', { exact: true }));
    await word.fill('CAT');
    await play.click();
    await visible(page.getByText('Use only the letters shown.', { exact: true }));
    await word.fill('BEE');
    await play.click();
    await visible(page.getByText('1 valid words', { exact: true }));
    await visible(page.getByText('15 pts', { exact: true }));
    await word.fill('bee');
    await play.click();
    await visible(page.getByText('Already used.', { exact: true }));
    assert.equal(await page.getByText('1 valid words', { exact: true }).count(), 1);
    assert.equal(await page.getByText('15 pts', { exact: true }).count(), 1);
  });

  await run('LUD-07', 'Ludo rolls six and launches an available token', async (page) => {
    await page.evaluate(() => { Math.random = () => 0.99; });
    await button(page, /Ludo Rush/).click();
    await page.getByLabel('Solo stake').fill('0');
    await button(page, 'Start solo match').click();
    await button(page, 'Roll dice').click();
    await visible(page.getByText('You rolled 6. Choose a token to move.'));
    assert.equal(await button(page, /available to move$/).count(), 8);
    await button(page, /Red token 1, available to move$/).click();
    await visible(page.getByText('QA Player launches a token out of base.'));
    await visible(button(page, 'Roll dice'));
    await assertFits(page, 390);
  });

  await run('CHS-01', 'Chess opens a 64-square board, records e4 and responds', async (page) => {
    await button(page, /Grandline Chess/).click();
    await page.getByLabel('Solo stake').fill('0');
    await button(page, 'Start solo match').click();
    const squares = page.locator('.grid-cols-8 > button');
    assert.equal(await squares.count(), 64);
    await squares.nth(52).click();
    await squares.nth(36).click();
    await visible(page.getByText('e4', { exact: true }));
    await page.waitForFunction(() => {
      const moveList = [...document.querySelectorAll('div')].find((el) => el.textContent === 'Move list');
      return Boolean(moveList?.parentElement?.nextElementSibling?.querySelector('.grid > :nth-child(3)')?.textContent?.trim());
    });
    await assertFits(page, 390);
  });

  await run('CHS-02', 'Chess rejects an illegal pawn move and settles a resignation', async (page) => {
    await button(page, /Grandline Chess/).click();
    await page.getByLabel('Solo stake').fill('0');
    await button(page, 'Start solo match').click();
    const squares = page.locator('.grid-cols-8 > button');
    const pawn = await squares.nth(52).innerText();
    assert.ok(pawn);
    await squares.nth(52).click();
    await squares.nth(28).click();
    assert.equal(await squares.nth(52).innerText(), pawn);
    assert.equal(await squares.nth(28).innerText(), '');
    await button(page, 'Resign').click();
    await visible(page.getByText('Match result', { exact: true }));
    await visible(page.getByText('LOSS', { exact: true }));
  });

  await run('WHT-01', 'Whot opens a solo game and accepts a draw from the market', async (page) => {
    await button(page, /Whot Arena/).click();
    await page.getByLabel('Solo stake').fill('0');
    await button(page, 'Start solo match').click();
    const draw = button(page, 'Draw from market');
    await visible(draw);
    const handCount = async () => page.locator('button').evaluateAll((buttons) =>
      buttons.filter((element) => element.closest('.hide-scrollbar') && element.hasAttribute('aria-label')).length);
    const before = await handCount();
    assert.ok(before > 0);
    await draw.click();
    assert.ok(await handCount() > before, 'Drawing increases the player hand');
    await assertFits(page, 390);
  });

  await run('WHT-02', 'Whot hides the next player hand until reveal', async (page) => {
    await button(page, /Whot Arena/).click();
    await button(page, 'Friends online').click();
    await page.getByLabel('Stake per player').fill('0');
    await button(page, 'Open friends table').click();
    const draw = button(page, 'Draw from market');
    const reveal = button(page, 'Reveal hand');
    await visible(reveal);
    assert.equal(await draw.count(), 0);
    await reveal.click();
    await draw.click();
    await visible(reveal);
    assert.equal(await draw.count(), 0);
    await reveal.click();
    await visible(draw);
  });

  await run('SCR-01', 'Scrabble solo scores an opening word and completes the match', async (page) => {
    await button(page, /Scrabble Social/).click();
    await button(page, 'Start solo match').click();
    assert.equal(await button(page, /^Board row/).count(), 225);
    assert.equal(await button(page, /^Rack tile/).count(), 7);
    await assertFits(page, 390);
    await placeOpeningWord(page);
    await visible(page.getByText(/^[1-9]\d* pts$/).first());
    await visible(button(page, /^Rack tile/).first());
    await button(page, 'Finish match').click();
    await visible(page.getByText('Match result', { exact: true }));
  });

  await run('SCR-02', 'Scrabble handoff hides seven tiles and reveals the next rack on demand', async (page) => {
    await button(page, /Scrabble Social/).click();
    await button(page, 'Friends online').click();
    await button(page, 'Open friends board').click();
    await placeOpeningWord(page);
    await visible(button(page, 'Reveal next rack'));
    assert.equal(await button(page, /^Rack tile/).count(), 0);
    assert.equal(await button(page, 'Hidden rack tile').count(), 7);
    await button(page, 'Reveal next rack').click();
    assert.equal(await button(page, /^Rack tile/).count(), 7);
  });

  await run('SCR-03', 'Scrabble rejects an opening word that misses the centre star', async (page) => {
    await button(page, /Scrabble Social/).click();
    await page.getByLabel('Solo stake').fill('0');
    await button(page, 'Start solo match').click();
    await placeOpeningWord(page, { row: 7, column: 5 });
    await visible(page.getByText('Opening word must cover the center star.', { exact: true }));
    assert.equal(await page.getByText(/^[1-9]\d* pts$/).count(), 0);
    assert.equal(await button(page, 'Hidden rack tile').count(), 0);
  });

  await run('PRO-01', 'profile menu opens, shows locked email and birthday, and returns to Profile', async (page) => {
    await button(page, 'Profile').click();
    await button(page, 'Open profile menu').click();
    await button(page, /^Profile Settings/).click();
    for (const label of ['Registered email', 'Birthday']) {
      assert.equal(await page.getByLabel(label, { exact: true }).evaluate((element) => element.readOnly), true);
    }
    await button(page, 'Back').click();
    await visible(button(page, 'Open profile menu'));
    await assertFits(page, 390);
  });

  await run('PRO-02', 'a player can edit the registered phone number from Profile', async (page) => {
    await button(page, 'Profile').click();
    await button(page, 'Open profile menu').click();
    await button(page, /^Profile Settings/).click();
    const phone = page.getByLabel(/^(Registered )?phone number$/i);
    await visible(phone);
    assert.equal(await phone.isEditable(), true, 'Profile shows the registered phone as read-only');
  });

  await run('ADM-01', 'player navigation hides the Admin tab', async (page) => {
    assert.equal(await button(page, 'Admin').count(), 0);
    await assertFits(page, 390);
  });

  await run('WAL-01', 'Nigerian bank selection resolves and clears a stale verified name', async (page) => {
    await button(page, 'Wallet').click();
    await button(page, 'Withdraw').click();
    const bank = page.getByRole('combobox').filter({ has: page.locator('option[value="qa-bank"]') });
    await bank.selectOption('qa-bank');
    await page.getByLabel('Account number', { exact: true }).fill('0000000000');
    await button(page, 'Verify account').click();
    await visible(page.getByText('Verified as QA Account Holder', { exact: true }));
    assert.equal(await page.getByLabel('Account holder').inputValue(), 'QA Account Holder');
    await page.getByLabel('Account number', { exact: true }).fill('0000000001');
    assert.equal(await page.getByLabel('Account holder').inputValue(), '');
  }, { routes: {
    '/api/payments/config': () => ({ json: { ok: true, config: {
      provider: 'paystack', withdrawalsEnabled: true, depositsEnabled: false,
      inlineCheckoutEnabled: false, supportedDepositChannels: [], message: 'QA bank fixture',
    } } }),
    '/api/payments/banks': () => ({ json: { ok: true, banks: [{ code: 'qa-bank', name: 'QA Bank' }] } }),
    '/api/payments/banks/resolve': (request) => {
      const params = new URL(request.url()).searchParams;
      assert.equal(params.get('bankCode'), 'qa-bank');
      assert.equal(params.get('accountNumber'), '0000000000');
      return { json: { ok: true, account: {
        bankCode: 'qa-bank', bankName: 'QA Bank', accountNumber: '0000000000', accountName: 'QA Account Holder',
      } } };
    },
  } });
} finally {
  await browser.close();
}

const failed = results.filter(({ result }) => result === 'FAIL').length;
if (selected?.some((id) => !results.some((result) => result.id === id))) {
  console.error('QA_CASES includes an unknown case ID.');
  process.exitCode = 1;
}
console.log(`Browser summary: ${results.length - failed} passed, ${failed} failed, ${results.length} total.`);
if (failed) process.exitCode = 1;
