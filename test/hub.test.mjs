import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { test } from 'node:test';
import { mkdtemp, writeFile, rm, readFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { documentReferences, localTarget, validateMarketplace, validateHashes, validateProductProvenance, verify } from '../tools/verify.mjs';

test('the distributed hub closes links, source identity and asset hashes', async () => {
  const result = await verify();
  assert.equal(result.inventory, 392);
  assert.equal(result.nativeEntries, 344);
  assert.equal(result.exports, 1);
  assert.equal(result.exportFiles, 74);
});

test('the catalog attributes all eight products to their own hosts', async () => {
  const inventory = JSON.parse(await readFile(new URL('../docs/skill-inventory.json', import.meta.url), 'utf8'));
  assert.deepEqual(inventory.products.map(product => product.id).sort(), ['claude', 'codex', 'gravity', 'grok', 'hermes', 'muse', 'opencode', 'pi']);
});

test('the standalone Grok export pins the LitGrok humanizer final public release commit', async () => {
  const inventory = JSON.parse(await readFile(new URL('../docs/skill-inventory.json', import.meta.url), 'utf8'));
  const entry = inventory.exports.find((item) => item.id === 'lit-humanizer');
  assert.equal(entry.product, 'grok');
  assert.equal(entry.sourceVersion, '1.1.23');
  assert.equal(entry.sourceCommit, '400baf35c0c695e116fd52ce2299dce74ebe52a3');
  assert.equal(entry.sourcePath, '.grok/skills/lit-humanizer');
  assert.equal(entry.destinationPath, 'skills/grok/lit-humanizer');
  assert.equal(entry.files.length, 74);
});

test('the hub binds the 2026-12-28 and 2026-12-29 public release commits', async () => {
  const release = {
  "claude": {
    "version": "1.1.23",
    "sourceCommit": "37ec82f0477adc415a1dc83b09761df02e0d2ee9",
    "repository": "https://github.com/wjgoarxiv/litclaude",
    "name": "LitClaude"
  },
  "hermes": {
    "version": "1.1.25",
    "sourceCommit": "5bba1d7ffd83ceff8c6d5122771ecf737602c8c7",
    "repository": "https://github.com/wjgoarxiv/lithermes",
    "name": "LitHermes"
  },
  "codex": {
    "version": "1.1.25",
    "sourceCommit": "415014ab29ce9266b26303b0011afd4c0f47750d",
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
    "version": "1.1.23",
    "sourceCommit": "400baf35c0c695e116fd52ce2299dce74ebe52a3",
    "repository": "https://github.com/wjgoarxiv/litgrok",
    "name": "LitGrok"
  },
  "muse": {
    "version": "1.1.23",
    "sourceCommit": "bfdf4b934c4af24129c079bff9863497fc8c7952",
    "repository": "https://github.com/wjgoarxiv/litmuse",
    "name": "LitMuse"
  },
  "gravity": {
    "version": "1.1.24",
    "sourceCommit": "84d773f0dd5c3bf3f71daca83d995215a006396d",
    "repository": "https://github.com/wjgoarxiv/litgravity",
    "name": "LitGravity"
  },
  "pi": {
    "version": "0.1.7",
    "sourceCommit": "5293d9e0e8dc862eade2c2d4daca6000aa1c7ccb",
    "repository": "https://github.com/wjgoarxiv/litpi",
    "name": "LitPi"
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
  // LitPi names its skills after itself, and one of them, litpi-extras, stands for all ten extensions.
  const pi = inventory.entries.filter((entry) => entry.product === 'pi');
  assert.equal(pi.length, 31);
  assert.ok(pi.every((entry) => entry.id.startsWith('litpi-') && entry.path === `skills/${entry.id}/SKILL.md` && entry.role === 'native-entry' && entry.classification === 'host-dependent'), 'pi entry records');
  for (const id of ['litpi-humanizer', 'litpi-extras', 'litpi-now', 'litpi-hijack', 'litpi-brainstorm', 'litpi-team', 'litpi-plan', 'litpi-start-work', 'litpi-review', 'litpi-handoff']) {
    assert.ok(pi.some((entry) => entry.id === id), `pi lacks ${id}`);
  }
  const skills = await readFile(new URL('../docs/skills.md', import.meta.url), 'utf8');
  for (const entry of pi) assert.ok(skills.includes('| `' + entry.id + '` | Native product | [' + entry.path + '](' + entry.sourceUrl + ') |'), `skills.md does not list ${entry.id}`);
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

test('both hub READMEs lead with the sunset motion cover and their reference pages show the eight product covers', async () => {
  const expected = {
  "litfamily-cover-motion": "941f117439b72e2454554921fc50517d360734c9634117cd036c5604ddd83567",
  "litfamily-cover-motion-still": "9cbf0203610a1f0be1bdf1d11079dd1f14c02914db46c75601b3766644f6c7a4",
  "claude-cover": "ee9ac76c186f436a4311ff31e8af574875e7982987376d8fb439baed12aec121",
  "hermes-cover": "78cefba2faa25d190a02b0c356ac0a80ef6ab9f20b5f2b8a188e930b5efc4989",
  "codex-cover": "c4631f03d65abc3e4db10b5c2983d37993d00ed36662d79f25a77c7924a7944c",
  "opencode-cover": "25ceb979392bc0ade45a2e77d67e5c5ef59a2cfd71f6eb7c5d8bcbf550e00f98",
  "grok-cover": "6aeb07ed030a0266817cd92b9e8f7b3db7781c126526d0d5a91d35b61fff8434",
  "muse-cover": "853a128f5906cef2cd5c8d77f55dfd2da7323d07ce5db31f2051871b5f3b96d4",
  "gravity-cover": "8b44164bbbac42e357e3cf8d2443ca8ac563c9150c8f418ea29be714ede3d245",
  "pi-cover": "324f1ff19f2e0ee37cfc2af6442eccc454a129b13de5cd783402118723089b8c"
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
    for (const slug of ['claude', 'hermes', 'codex', 'opencode', 'grok', 'muse', 'gravity', 'pi']) {
      assert.ok(reference.includes(`../assets/brand/exports/${slug}-cover.webp`), `${page} shows the ${slug} cover`);
      assert.ok(text.includes(`https://github.com/wjgoarxiv/lit${slug}`), `${name} links lit${slug} canonical`);
    }
  }
});

test('the reference showcase shows every product drawing its own screen, then one labelled extension row', async () => {
  const own = ['claude-inbox', 'codex-hud', 'hermes-goal-card', 'opencode-card-lanes', 'grok-status-line', 'muse-install', 'pi-card'];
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
    for (const id of ['muse', 'gravity', 'pi']) {
      assert(text.includes('npx @litfamily/lit' + id + ' install'));
      assert(reference.includes('https://www.npmjs.com/package/@litfamily/lit' + id));
    }
    assert(text.includes('Muse Code'));
    assert(text.includes('Antigravity CLI'));
    assert(text.includes('oh-my-pi'));
    assert(reference.includes('lit start plans/<slug>.md'));
    assert(text.includes('Meta'));
  }
  const gallery = await readFile(new URL('../assets/brand/gallery.html', import.meta.url), 'utf8');
  for (const id of ['muse', 'gravity', 'pi']) {
    for (const suffix of ['-cover.svg', '-cover.webp', '-icon.svg', '-social.png']) assert(gallery.includes(id + suffix));
  }
});

test('the catalog pins the 2026-12-28 and 2026-12-29 releases and the brand gallery installs the same ones', async () => {
  const catalogued = { claude: '1.1.23', hermes: '1.1.25', codex: '1.1.25', opencode: '1.1.24', grok: '1.1.23', muse: '1.1.23', gravity: '1.1.24', pi: '0.1.7' };
  const current = { claude: '1.1.23', hermes: '1.1.25', codex: '1.1.25', opencode: '1.1.24', grok: '1.1.23', muse: '1.1.23', gravity: '1.1.24', pi: '0.1.7' };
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
    for (const id of ['claude', 'hermes', 'codex', 'opencode', 'grok', 'muse', 'gravity', 'pi']) {
      assert(text.includes('@litfamily/lit' + id + ' '), name + ': ' + id + ' install line');
      assert(!new RegExp('@litfamily/lit' + id + '@\\d', 'u').test(text), name + ': ' + id + ' is pinned');
    }
    assert(!text.includes('@latest'));
  }
});

test('no page still counts the family as seven', async () => {
  const pages = ['README.md', 'README_ko-KR.md', 'docs/reference.md', 'docs/reference_ko-KR.md', 'docs/skills.md', 'docs/release-status.md', 'docs/marketplaces.md', 'assets/brand/README.md', 'assets/brand/gallery.html', 'TRADEMARK.md', 'PRIVACY.md', 'CONTRIBUTING.md'];
  for (const name of pages) {
    // The published report keeps its title, and "the other seven" counts the family without one product.
    const text = (await readFile(new URL('../' + name, import.meta.url), 'utf8'))
      .replaceAll('One workflow ported to seven coding-agent harnesses', '').replaceAll(/other seven (?:products|sources)/gu, '');
    assert.doesNotMatch(text, /\bseven\b|일곱/iu, name);
    assert.match(text, /LitPi|eight/u, name);
  }
});
