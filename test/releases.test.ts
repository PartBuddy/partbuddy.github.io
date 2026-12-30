// node --test test/releases.test.ts
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { test } from 'node:test';
import { parseNews, parseReleases, type RawRelease } from '../src/lib/releases.ts';

test('release-please notes become versions, sections and a download link', async () => {
  const raw = JSON.parse(await readFile('test/fixtures/releases.json', 'utf8')) as RawRelease[];
  const [latest, older, ...rest] = parseReleases(raw);
  assert.equal(rest.length, 0, 'prereleases are left out');
  assert.equal(latest.version, '0.2.0');
  assert.equal(latest.date, '2026-12-01');
  assert.equal(latest.dateLabel, '1 Dec 2026');
  assert.match(latest.downloadUrl, /PartBuddy-Setup-0\.2\.0\.exe$/);
  assert.match(latest.macUrl ?? '', /mac-universal\.dmg$/);
  assert.match(latest.linuxUrl ?? '', /linux-x86_64\.AppImage$/);
  assert.deepEqual(latest.sections, [
    { title: 'Features', items: ['desktop: sharing package lists the standard parts to buy', 'assistant chat polish with Markdown'] },
    { title: 'Bug Fixes', items: ['desktop: expired sign-in is shown in the chat'] },
  ]);
  assert.equal(older.downloadUrl, older.url, 'without an installer the button opens the release page');
  assert.equal(older.macUrl, undefined, 'without a dmg there is no Mac link');
  assert.equal(older.linuxUrl, undefined, 'without an AppImage there is no Linux link');
});

test("the hand-written What's new becomes headline, items and shot, and stays out of the change lists", () => {
  const body = "Intro.\n\n## What's new\n\n<!-- shot: logos -->\n- **Place SVG logos** on any face.\n- Drag them along an axis.\n\n---\n\n## [0.2.0](u) (2026-11-09)\n\n### Features\n\n* **desktop:** svg logos";
  const [r] = parseReleases([{ tag_name: 'v0.2.0', published_at: '2026-11-09T00:00:00Z', html_url: 'u', body }]);
  assert.deepEqual(r.news, { headline: 'Place SVG logos', items: [{ title: 'Place SVG logos', text: 'On any face.' }, { title: '', text: 'Drag them along an axis.' }], shot: 'logos' });
  const [colon] = parseReleases([{ tag_name: 'v1', published_at: '2026-11-09T00:00:00Z', html_url: 'u', body: "## What's new\n- **Logos on the part:** engraved or raised." }]);
  assert.deepEqual(colon.news?.items, [{ title: 'Logos on the part', text: 'Engraved or raised.' }]);
  assert.deepEqual(r.sections, [{ title: 'Features', items: ['desktop: svg logos'] }]);
  const [old] = parseReleases([{ tag_name: 'v0.1.0', published_at: '2026-11-08T00:00:00Z', html_url: 'u', body: '### Features\n\n* x' }]);
  assert.equal(old.news, undefined);
});

test('an empty list means not released', () => {
  assert.deepEqual(parseReleases([]), []);
});

test('breaking changes stay off the site', () => {
  const [r] = parseReleases([{ tag_name: 'v1.0.0', published_at: '2026-11-08T00:00:00Z', html_url: 'u', body: '### ⚠ BREAKING CHANGES\n\n* **desktop:** removed X\n\n### Features\n\n* **desktop:** added Y' }]);
  assert.deepEqual(r.sections, [{ title: 'Features', items: ['desktop: added Y'] }]);
});

test('the site leaves out docs, CI and prototype work', () => {
  const body = '### Features\n\n* **desktop:** added Y\n* **prototype:** dummy\n\n### Documentation\n\n* add README\n\n### Continuous Integration\n\n* add workflows';
  const [r] = parseReleases([{ tag_name: 'v1.0.0', published_at: '2026-11-08T00:00:00Z', html_url: 'u', body }]);
  assert.deepEqual(r.sections, [{ title: 'Features', items: ['desktop: added Y'] }]);
});

test('the German what-s-new file (## Neu) parses like the English section', () => {
  const news = parseNews('<!-- v0.3.18 -->\n## Neu\n\n- **Selbst gestalten:** spiegeln und drehen.\n');
  assert.equal(news?.headline, 'Selbst gestalten');
  assert.equal(news?.items[0].text, 'Spiegeln und drehen.');
});
