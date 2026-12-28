import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { test } from 'node:test';
import { mkdtemp, writeFile, rm, readFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { documentReferences, localTarget, validateMarketplace, validateHashes, validateProductProvenance, verify } from '../tools/verify.mjs';

test('the distributed hub closes links, source identity and asset hashes', async () => {
  const result = await verify();
  assert.equal(result.inventory, 361);
  assert.equal(result.nativeEntries, 313);
  assert.equal(result.exports, 1);
  assert.equal(result.exportFiles, 74);
});

test('the catalog attributes all seven products to their own hosts', async () => {
  const inventory = JSON.parse(await readFile(new URL('../docs/skill-inventory.json', import.meta.url), 'utf8'));
  assert.deepEqual(inventory.products.map(product => product.id).sort(), ['claude', 'codex', 'gravity', 'grok', 'hermes', 'muse', 'opencode']);
});

test('the standalone Grok export pins the LitGrok humanizer final public release commit', async () => {
  const inventory = JSON.parse(await readFile(new URL('../docs/skill-inventory.json', import.meta.url), 'utf8'));
  const entry = inventory.exports.find((item) => item.id === 'lit-humanizer');
  assert.equal(entry.product, 'grok');
  assert.equal(entry.sourceVersion, '1.1.21');
  assert.equal(entry.sourceCommit, '40fdf659a727b99b9e6f071199ad99a62dea3d29');
  assert.equal(entry.sourcePath, '.grok/skills/lit-humanizer');
  assert.equal(entry.destinationPath, 'skills/grok/lit-humanizer');
  assert.equal(entry.files.length, 74);
});

test('the hub binds the 2026-12-28 public release commits', async () => {
  const release = {
  "claude": {
    "version": "1.1.20",
    "sourceCommit": "f753a1d1db50eb1d7ed4f7f813e0da5456809605",
    "repository": "https://github.com/wjgoarxiv/litclaude",
    "name": "LitClaude"
  },
  "hermes": {
    "version": "1.1.23",
    "sourceCommit": "b56311f78c4bf8748d9fec25dc37ac4a446b7ff7",
    "repository": "https://github.com/wjgoarxiv/lithermes",
    "name": "LitHermes"
  },
  "codex": {
    "version": "1.1.23",
    "sourceCommit": "1525cfe0776700ab256696d083f1c6ee33c15398",
    "repository": "https://github.com/wjgoarxiv/litcodex",
    "name": "LitCodex"
  },
  "opencode": {
    "version": "1.1.24",
    "sourceCommit": "d3fd153142bd33ffe6a11bc18519b296428502a6",
    "repository": "https://github.com/wjgoarxiv/litopencode",
    "name": "LitOpenCode"
  },
  "grok": {
    "version": "1.1.21",
    "sourceCommit": "40fdf659a727b99b9e6f071199ad99a62dea3d29",
    "repository": "https://github.com/wjgoarxiv/litgrok",
    "name": "LitGrok"
  },
  "muse": {
    "version": "1.1.22",
    "sourceCommit": "a1339ce15cb2878ce5d7fe88542c119e40fa6160",
    "repository": "https://github.com/wjgoarxiv/litmuse",
    "name": "LitMuse"
  },
  "gravity": {
    "version": "1.1.22",
    "sourceCommit": "96facd1dd9a62f23284d53556254336ff5710c66",
    "repository": "https://github.com/wjgoarxiv/litgravity",
    "name": "LitGravity"
  }
};
  const inventory = JSON.parse(await readFile(new URL('../docs/skill-inventory.json', import.meta.url), 'utf8'));
  for (const [id, expected] of Object.entries(release)) {
    const product = inventory.products.find((entry) => entry.id === id);
    assert.equal(product.version, expected.version);
    assert.equal(product.sourceCommit, expected.sourceCommit);
    assert.equal(product.sourceHistory, 'curated-public');
    assert.equal(product.sourceUrl, `${expected.repository}/tree/${expected.sourceCommit}`);
    assert.ok(inventory.entries.filter((entry) => entry.product === id).every((entry) => entry.version === expected.version), `${id} entry versions`);
  }
  const marketplace = JSON.parse(await readFile(new URL('../.claude-plugin/marketplace.json', import.meta.url), 'utf8'));
  assert.equal(marketplace.plugins[0].source.sha, release.claude.sourceCommit);
  const status = await readFile(new URL('../docs/release-status.md', import.meta.url), 'utf8');
  for (const expected of Object.values(release)) {
    const row = status.split('\n').find((line) => line.startsWith(`| ${expected.name} | ${expected.version} | ${expected.state ?? 'published'} |`));
    assert(row && row.includes(expected.sourceCommit), `Missing release row for ${expected.name}`);
  }
});

test('the catalog lists the new skills at canonical vendor paths without the retired ones', async () => {
  const inventory = JSON.parse(await readFile(new URL('../docs/skill-inventory.json', import.meta.url), 'utf8'));
  assert.ok(inventory.entries.every((entry) => !/(?:^|\/)vendor\/\d{3}_/u.test(entry.path)), 'Numbered vendor directory in the catalog');
  for (const product of ['claude', 'hermes', 'codex', 'opencode', 'grok', 'muse', 'gravity']) {
    const native = inventory.entries.filter((entry) => entry.product === product && entry.role === 'native-entry').map((entry) => entry.id);
    for (const id of ['lit-humanizer', 'lit-docx', 'lit-pptx', 'lit-diagram-drawer', 'lit-typographic-motion', 'readme-studio', 'lit-adhd', 'lit-hijack', 'lit-schematic', 'ultra-brainstorm', 'lit-team']) {
      assert.ok(native.includes(id), `${product} lacks ${id}`);
    }
    assert.ok(!native.includes('lit-korean'), `${product} still lists lit-korean as a native entry`);
  }
  const skills = await readFile(new URL('../docs/skills.md', import.meta.url), 'utf8');
  for (const id of ['lit-adhd', 'lit-rewind', 'lit-hijack', 'lit-schematic']) assert.ok(skills.includes('`' + id + '`'), `skills.md does not name ${id}`);
  assert.match(skills, /Grok `lit-scientific-visualization` is now a pointer stub/u);
  for (const product of ['claude', 'hermes', 'codex', 'opencode', 'grok', 'muse', 'gravity']) {
    const pointers = inventory.entries.filter((entry) => entry.product === product && entry.classification === 'extension-pointer');
    const expected = ['frontend-ui-ux', 'lit-diagram-drawer', 'lit-docx', 'lit-pptx', 'lit-schematic', 'lit-scientific-visualization', 'lit-typographic-motion', 'lit-xlsx', 'readme-studio', 'visual-qa'];
    assert.deepEqual(pointers.map((entry) => entry.id).sort(), expected.sort(), `${product} extension pointers`);
    assert.ok(pointers.every((entry) => entry.role === 'native-entry' && entry.extension?.repository === 'https://github.com/wjgoarxiv/wjgoarxiv-skills'), `${product} pointer records`);
  }
  assert.ok(inventory.entries.every((entry) => !/(?:^|\/)skills\/lit-recap\/SKILL\.md$/u.test(entry.path)), 'lit-recap is folded into lit-adhd');
});

test('both hub READMEs lead with the sunset motion cover and their reference pages show the seven product covers', async () => {
  const expected = {
  "litfamily-cover-motion": "96aab82b87ed188387c2451ce11a05494f09940543feb072efb3a38ba84f6f8a",
  "litfamily-cover-motion-still": "8dcc6a91f85a2d0747adb2d8aa2e4953ec31fd7f83623d839b34ebd1446d434e",
  "claude-cover": "4d2c685e8b85aa2af1331d8f8dcc0f81338d61b6bbf834a0cc6b20c41befbc22",
  "hermes-cover": "914518887a88082528cfcc037ec98daf8679f7f07e69e1bd425c379ff2d143e6",
  "codex-cover": "e64c82448126ed097bab8e7a33b5fbfb0473e4462feabe47821379f6d80172a4",
  "opencode-cover": "9d7f730df4c9d75d71c8cf57be4b92ea3b0ad32dda1347603e519cb4b275e12c",
  "grok-cover": "945576d2e0ad3174a9c4b83e967d5698bd2f3705d10637e24badae168ea81c55",
  "muse-cover": "22139cdceb5bbcb70faed327c014d7a66e326f1668f86e4f33cdd6df403d7488",
  "gravity-cover": "81de33ae0477377fd22f50eb65d95be05b6096870a35135001dccc144d35d4a9"
};
  const manifest = JSON.parse(await readFile(new URL('../assets/brand/artifact-manifest.json', import.meta.url), 'utf8'));
  for (const [slug, hash] of Object.entries(expected)) {
    const asset = await readFile(new URL(`../assets/brand/exports/${slug}.webp`, import.meta.url));
    assert.equal(createHash('sha256').update(asset).digest('hex'), hash, `${slug} hash`);
    assert.equal(manifest.find((item) => item.path === `exports/${slug}.webp`)?.sha256, hash, `${slug} manifest hash`);
  }
  const retired = /litfamily-machines\.png|litfamily-armory|litfamily-cover-film|-emphasis\.webp|-ignition-1600|-continuity-1600|ignition-(?:poster|film|demo|motion-still)|family-poster|family-cover\.svg/u;
  assert.ok(manifest.every((item) => !retired.test(item.path)), 'the manifest lists no robot or Ignition film art');
  for (const [name, page] of [['README.md', 'docs/reference.md'], ['README_ko-KR.md', 'docs/reference_ko-KR.md']]) {
    const text = await readFile(new URL(`../${name}`, import.meta.url), 'utf8');
    const reference = await readFile(new URL(`../${page}`, import.meta.url), 'utf8');
    assert.ok(text.includes(`](${page})`), `${name} links ${page}`);
    assert.match(text, /^<p align="center"><picture><source media="\(prefers-reduced-motion: reduce\)" srcset="assets\/brand\/exports\/litfamily-cover-motion-still\.webp" \/><img src="assets\/brand\/exports\/litfamily-cover-motion\.webp"/u);
    const header = text.slice(0, text.indexOf('\n# '));
    assert.equal((header.match(/<img /gu) ?? []).length, 1, `${name} shows exactly one picture above the title`);
    assert.ok(header.includes('href="assets/brand/exports/litfamily-cover-motion-still.webp"'), `${name} links the still frame`);
    assert.doesNotMatch(header, /robot|로봇/u, `${name} cover text describes the sunset cover`);
    assert.doesNotMatch(text + reference, retired, `${name} and ${page} show no robot or Ignition film art`);
    for (const slug of ['claude', 'hermes', 'codex', 'opencode', 'grok', 'muse', 'gravity']) {
      assert.ok(reference.includes(`../assets/brand/exports/${slug}-cover.webp`), `${page} shows the ${slug} cover`);
      assert.ok(text.includes(`https://github.com/wjgoarxiv/lit${slug}`), `${name} links lit${slug} canonical`);
    }
  }
});

test('the reference showcase shows every product drawing its own screen, then one labelled extension row', async () => {
  const own = ['claude-inbox', 'codex-hud', 'hermes-goal-card', 'opencode-card-lanes', 'grok-status-line', 'muse-install'];
  const extension = ['pid-column', 'deck-newsroom', 'docx-report', 'ui-dashboard'];
  for (const [name, gravity, heading] of [['docs/reference.md', 'gravity-adhd', '\n## Made with the extension pack'], ['docs/reference_ko-KR.md', 'gravity-adhd-ko', '\n## 확장 묶음으로 만든 파일']]) {
    const text = await readFile(new URL(`../${name}`, import.meta.url), 'utf8');
    const split = text.indexOf(heading);
    assert.ok(split > 0, `${name} labels the extension row`);
    for (const shot of [...own, gravity]) assert.ok(text.slice(0, split).includes(`assets/showcase/${shot}.webp`), `${name} shows ${shot} before the extension row`);
    const tail = text.slice(split, text.indexOf('\n## ', split + 1));
    assert.ok(tail.includes('https://github.com/wjgoarxiv/wjgoarxiv-skills'), `${name} points the extension row at the extension pack`);
    assert.deepEqual([...tail.matchAll(/assets\/showcase\/([a-z-]+)\.webp/gu)].map((match) => match[1]), extension, `${name} keeps one row of four extension pictures`);
    assert.ok(text.includes('assets/showcase/codex-activation.webp'), `${name} shows the local activation shot`);
    const readme = await readFile(new URL(`../${name.replace('docs/reference', 'README')}`, import.meta.url), 'utf8');
    assert.doesNotMatch(text + readme, /raw\.githubusercontent\.com|lit (?:adhd )?recap|showcase\/recap-|1\.0\.43/u, `${name} and its README carry no pinned remote screenshot, removed recap map or era label`);
  }
});

test('source provenance requires an immutable commit and a product-owned license hash', () => {
  const product = { id: 'grok', repository: 'https://github.com/wjgoarxiv/litgrok', sourceHistory: 'curated-public', sourceCommit: 'a'.repeat(40), sourceUrl: 'https://github.com/wjgoarxiv/litgrok/tree/' + 'a'.repeat(40), licensePath: 'licenses/grok-MIT.txt', licenseSha256: 'b'.repeat(64), licenseBytes: 100 };
  validateProductProvenance(product);
  validateProductProvenance({ ...product, sourceHistory: 'local-candidate', releaseStatus: 'pending' });
  assert.throws(() => validateProductProvenance({ ...product, sourceHistory: 'local-candidate' }));
  assert.throws(() => validateProductProvenance({ ...product, sourceCommit: 'main' }));
  assert.throws(() => validateProductProvenance({ ...product, sourceCommit: undefined }));
  assert.throws(() => validateProductProvenance({ ...product, licensePath: '../foreign/LICENSE' }));
  assert.throws(() => validateProductProvenance({ ...product, licenseSha256: '' }));
  assert.throws(() => validateProductProvenance({ ...product, sourceHistory: 'private' }));
  assert.throws(() => validateProductProvenance({ ...product, sourceUrl: product.repository + '/tree/main' }));
});

test('the marketplace pins the same curated Claude commit as the source catalog', () => {
  const sha = 'a'.repeat(40);
  const source = { source: 'git-subdir', url: 'https://github.com/wjgoarxiv/litclaude.git', path: 'plugins/litclaude', sha };
  const marketplace = { name: 'litfamily', owner: { name: 'wjgoarxiv' }, plugins: [{ name: 'litclaude', strict: true, source }] };
  validateMarketplace(marketplace, sha);
  assert.throws(() => validateMarketplace({ ...marketplace, plugins: [{ ...marketplace.plugins[0], source: { ...source, sha: undefined } }] }, sha));
  assert.throws(() => validateMarketplace({ ...marketplace, plugins: [{ ...marketplace.plugins[0], source: { ...source, sha: 'main' } }] }, sha));
  assert.throws(() => validateMarketplace(marketplace, 'b'.repeat(40)));
});

test('a nonexistent GitHub subdirectory schema cannot masquerade as the native source', () => {
  const marketplace = { name: 'litfamily', owner: { name: 'wjgoarxiv' }, plugins: [{ name: 'litclaude', strict: true, source: { source: 'github', repo: 'wjgoarxiv/litclaude', path: 'plugins/litclaude' } }] };
  assert.throws(() => validateMarketplace(marketplace));
});

test('relative resources cannot escape the independently copied distribution', () => {
  assert.throws(() => localTarget('/bundle', '/bundle/SKILL.md', '../vendor/helper.py'));
  assert.throws(() => localTarget('/bundle', '/bundle/SKILL.md', '%2e%2e/secret'));
  assert.throws(() => localTarget('/bundle', '/bundle/SKILL.md', '/private/file'));
  assert.equal(localTarget('/bundle', '/bundle/SKILL.md', 'references/guide.md'), '/bundle/references/guide.md');
});

test('a mutated or missing asset fails the same hash check used for distributed files', async () => {
  const directory = await mkdtemp(path.join(tmpdir(), 'litfamily-hash-'));
  try {
    await writeFile(path.join(directory, 'asset.txt'), 'changed');
    await assert.rejects(validateHashes(directory, [{ path: 'asset.txt', bytes: 7, sha256: '0'.repeat(64) }]));
    await assert.rejects(validateHashes(directory, [{ path: 'missing.txt', bytes: 0, sha256: '0'.repeat(64) }]));
  } finally {
    await rm(directory, { recursive: true });
  }
});


test('README HTML assets and motion posters are enrolled in local link validation', () => {
  assert.deepEqual(documentReferences('<p><img src="mark.svg"><a href="docs/skills.md">Docs</a></p>\n[film](film.mp4)', true), ['mark.svg', 'docs/skills.md', 'film.mp4']);
  assert.deepEqual(documentReferences("<video poster='poster.png'><source src='film.mp4'></video>"), ['poster.png', 'film.mp4']);
  for (const reference of documentReferences('<img src="../outside.svg"><a href="%2e%2e/private">escape</a>', true)) {
    assert.throws(() => localTarget('/bundle', '/bundle/README.md', reference));
  }
});

test('new member installation and native registration remain host-specific', async () => {
  for (const name of ['README.md', 'README_ko-KR.md']) {
    const text = await readFile(new URL('../' + name, import.meta.url), 'utf8');
    const reference = await readFile(new URL('../docs/' + name.replace('README', 'reference'), import.meta.url), 'utf8');
    for (const id of ['muse', 'gravity']) {
      assert(text.includes('npx @litfamily/lit' + id + ' install'));
      assert(reference.includes('https://www.npmjs.com/package/@litfamily/lit' + id));
    }
    assert(text.includes('Muse Code'));
    assert(text.includes('Antigravity CLI'));
    assert(reference.includes('lit start plans/<slug>.md'));
    assert(text.includes('Meta'));
  }
  const gallery = await readFile(new URL('../assets/brand/gallery.html', import.meta.url), 'utf8');
  for (const id of ['muse', 'gravity']) {
    for (const suffix of ['-cover.svg', '-cover.webp', '-icon.svg', '-social.png']) assert(gallery.includes(id + suffix));
  }
});

test('the catalog pins the 2026-12-28 releases and the brand gallery installs the 2026-12-28 releases', async () => {
  const catalogued = { claude: '1.1.20', hermes: '1.1.23', codex: '1.1.23', opencode: '1.1.24', grok: '1.1.21', muse: '1.1.22', gravity: '1.1.22' };
  const current = { claude: '1.1.20', hermes: '1.1.23', codex: '1.1.23', opencode: '1.1.24', grok: '1.1.21', muse: '1.1.22', gravity: '1.1.22' };
  const inventory = JSON.parse(await readFile(new URL('../docs/skill-inventory.json', import.meta.url), 'utf8'));
  assert.equal(inventory.state, 'released');
  for (const product of inventory.products) {
    assert.equal(product.version, catalogued[product.id]);
    assert.equal(product.sourceHistory, 'curated-public');
    assert.equal(product.releaseStatus, undefined);
  }
  const gallery = await readFile(new URL('../assets/brand/gallery.html', import.meta.url), 'utf8');
  for (const [id, version] of Object.entries(current)) assert(gallery.includes('@litfamily/lit' + id + '@' + version + ' '), 'gallery: ' + id);
  assert(!gallery.includes('@latest'));
});

test('both READMEs install every product without a version pin', async () => {
  for (const name of ['README.md', 'README_ko-KR.md']) {
    const text = await readFile(new URL('../' + name, import.meta.url), 'utf8');
    for (const id of ['claude', 'hermes', 'codex', 'opencode', 'grok', 'muse', 'gravity']) {
      assert(text.includes('@litfamily/lit' + id + ' '), name + ': ' + id + ' install line');
      assert(!new RegExp('@litfamily/lit' + id + '@\\d', 'u').test(text), name + ': ' + id + ' is pinned');
    }
    assert(!text.includes('@latest'));
  }
});
