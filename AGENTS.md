# Working on this repo

Guidance for coding agents (Claude Code, Codex, or a human doing the same job).

This site ships in 20 languages. Unlike the mobile apps, translations here are
**typed and structurally enforced** — `src/tests/translations.test.ts` fails the
build if any locale's arrays don't match English element-for-element. Read this
before touching copy.

## Localization

### Layout

| Path | Role |
|---|---|
| `src/i18n/types.ts` | The `Dict` interface — the contract every locale satisfies |
| `src/i18n/locales.ts` | The 20 locale codes, native names, `htmlLang`, `dir` |
| `src/i18n/dict/en.ts` | English source of truth |
| `src/i18n/dict/<loc>.ts` | One per locale, same shape |
| `src/i18n/version.ts` | App versions — **not** in the dicts |
| `src/i18n/match.ts` | Browser language tag → site locale |
| `src/i18n/suggest.ts` | The language-suggestion banner, all 20 at once — **not** in `Dict` |
| `src/pages/<loc>/docs/*.md` | 6 translated Markdown doc pages per locale |
| `astro.config.mjs` | `i18n.locales`, `defaultLocale: "en"` |

### Adding or changing a string

Adding a key means touching **22 files**: `types.ts`, `en.ts`, and all 19 other
dicts. TypeScript will tell you which are missing — `Dict` is not optional.

1. Add the field to `Dict` in `types.ts`.
2. Add it to `en.ts`.
3. Add it to all 19 other dicts with a real translation.
4. `npx vitest run` — must be green before you commit.

Changing existing English copy is the more common failure: it leaves 19 locales
describing the old behaviour. If you edit `en.ts`, update every locale in the
same change, or you have shipped a lie in 19 languages.

### Arrays must be the same length everywhere

The test suite asserts element counts against English for `home.advantages`,
`home.features`, `home.galleryAlts`, `home.galleryIosAlts`, `home.muxItems`,
`home.demoItems`, `about.notices`, `compare.featureRows`,
`compare.agentAppsRows`, `compare.rows`, `features.groups` **and each group's
`items`**, `privacy.sections`, `privacy.permissions`, and `docsIndex.cards`.

`home.muxItems` and `home.demoItems` are indexed **positionally** against fixed
lists of video files in `FeatureVideos.astro` (`muxDemos` and `featureDemos`). A short or
reordered array does not fail to compile — it captions the wrong video.

Add one bullet to an English feature group and you have broken 19 locales. Add
it everywhere in the same change.

Every row in `compare.rows` and `compare.featureRows` must cover all
`terminalApps` in `src/data/comparison-sources.ts`. The overview uses `mobileSsh`
for the Mobile SSH column. Every `compare.agentAppsRows` entry must cover all
`agentApps` in the same file. The tables, selectors and dictionary types
use these lists. Keep product names and source URLs there.

### Placeholders and versions

App versions live in `src/i18n/version.ts` (`VERSION_NAME`, `VERSION_CODE`,
`IOS_VERSION_NAME`, `LANGUAGE_COUNT`) — never hardcode a version in a dict.
`home.versionLine` must keep `{count}`, `{version}` and `{iosVersion}`; a test
asserts all three survive translation.

### Translations must not be English copy-paste

A test compares each locale's `home.intro`, `features.intro`, `compare.intro`,
`privacy.intro`, `nav.home` and at least 4 of 7 `advantages` titles against
English and fails if they're identical. Values that are legitimately
locale-independent are exempt: URLs, pure numbers, and the names
`Mobile SSH`, `SSH`, `SFTP`, `tmux`, `Termux`, `Termius`, `Google Play`,
`Android`, `Claude Code`, `Codex`.

`pcm` (Nigerian Pidgin) is exempt from these checks — it's English-lexified, so
sharing vocabulary is correct. It should still read as Pidgin
("Links wey you fit tap"), not as untranslated English.

### The suggestion banner is translated but not in `Dict`

`src/i18n/suggest.ts` holds the "this page is also available in your language"
banner in all 20 languages at once, and it is deliberately outside `Dict`. A
dict is the strings for the page's *own* locale; this banner is shown to
someone whose browser asked for a different one, so a Chinese reader on the
English page has to see Chinese, on the English page.

That means none of the checks above see it. `src/tests/suggest.test.ts` is its
own gate: every locale present, every field set, right Unicode script, no Latin
text in a non-Latin locale, no two locales sharing a string, and short enough
for one line.

Two of those rules constrain what you may write, so read them before editing a
banner:

- **Each banner's `text` and `cta` must name its own language, in that
  language** — `español`, `中文`, `తెలుగు`, `bahasa Indonesia`. The table of
  endonyms is in the test. This is the only rule with teeth for the eight
  Latin-script locales, where "is it in the right script?" is answered yes by
  any English sentence, and the only one that catches a row pasted into a
  same-script neighbour: `zh` and `yue`, `hi` and `mr`, `ar` and `arz` all
  satisfy a script check for each other's text. Add a locale, add its endonym.
- **A banner may not name a product.** The no-Latin-letters rule for non-Latin
  locales is what catches an untranslated row, so keep `Mobile SSH` and `SSH`
  out of these strings rather than relaxing it.

`src/i18n/match.ts` decides which locale to offer, and
`src/tests/locale-match.test.ts` gates the part that AGENTS.md keeps warning
about: `ar-EG` must stay `ar`, `zh-HK` must stay `zh`, `en-NG` must stay `en`,
while `arz`, `yue`, `pcm` and legacy `in`/`in-ID` resolve when a reader names
them — including the region-qualified forms real devices send (`yue-Hant-HK`,
`pcm-NG`, `arz-EG`). Both directions are asserted, because both have been wrong.

### Doc pages

Every locale needs all six under `src/pages/<loc>/docs/`: `getting-started`,
`terminal`, `file-transfer`, `port-forwarding`, `troubleshooting`, `cloud-vpn`. Tests
require each to be over 500 characters and to reference
`../../../layouts/DocLayout.astro` — the relative depth differs from the
English pages in `src/pages/docs/`, so don't copy that frontmatter verbatim.

Two further gates, both added after the failures they describe shipped:

- **Section parity.** Each translated page must have the same `##`/`###`
  headings as English, in the same count and at the same levels. A page can be
  long, well-written and still be missing whole sections — nine locales were,
  and Russian had gone without "Choose a transport" and "Plugins" entirely.
- **A docs card must name the page it opens.** `docsIndex.cards[i].title`, the
  page's frontmatter `title:` and its `#` H1 are three separate strings for one
  page name. When they drift the link renames itself on click; that shipped in
  fifteen locales at once.

Editing an English doc means editing 19 translated copies too.

The 11 provider walkthroughs under `/docs/cloud-vpn/<provider>/` use dynamic
Astro routes and the separate typed dictionaries in `src/i18n/cloud-guides/`.
`en.ts` is their source of truth; update all 19 translations in the same change.
Keep provider names, login values and official source URLs in `providers.ts`.
`cloud-provider-guides.test.ts` checks locale coverage, step counts, technical
values, HTML structure and the links from each translated overview.

### Never translate

Product and protocol names: `SSH`, `SFTP`, `SCP`, `tmux`, `Mobile SSH`,
`Termux`, `Termius`, `Teleport`, `OSC 133`, `OSC 52`, `Ed25519`, `RSA`,
`ECDSA`, `DSA`, `OSC 8`, `authorized_keys`, `Nerd Font`, `powerline`, `Kitty`,
`VT100`, `xterm-256color`,
`JetBrains Mono`, `Source Code Pro`, `Solarized`, `Gruvbox`, `Dracula`, `Nord`,
`OTP`, `URL`, `Claude Code`, `Codex`.

Hawaiian words used in the `go-outside` post — `aloha`, `pau hana`, `mahalo`,
`ʻohana` — are kept verbatim in all twenty locales. Each is glossed in-line on
first use, and it is the **gloss** that gets translated, not the word. A test
asserts `pau hana` survives in every locale.

### RTL

`ar`, `arz` and `ur` are `dir: "rtl"` in `locales.ts`. Use logical CSS
properties (`margin-inline-start`, not `margin-left`) so layouts mirror.

### Before you commit

```bash
npx vitest run      # structural parity + translation checks
npx astro build     # 601 pages across 20 locales
```

### GitHub identity for this repository

Commit as **`dkozlov <dmitry.f.kozlov@gmail.com>`** and push to GitHub as
**`dkozlov`**. Keep `mobile.ssh.info@gmail.com` as the public project contact.

```bash
git config --local user.name dkozlov
git config --local user.email dmitry.f.kozlov@gmail.com
git config --local credential.https://github.com.username dkozlov
```

Use repository-local settings so changes to the global Git identity do not
affect this project. Check `git var GIT_AUTHOR_IDENT` and
`git var GIT_COMMITTER_IDENT` before committing. When using the GitHub CLI
credential helper, verify that `gh api user --jq .login` returns `dkozlov`
before pushing.

### Locale codes differ from the apps

The site uses `id`, `zh`, plus `arz` and `yue`. Android uses `in` (legacy
Indonesian), `zh-rCN`/`zh-rHK`, and `ar-rEG`; iOS uses `id`, `zh-Hans`/`zh-Hant`,
`ar-EG`, and `pcm`, with no `arz` or `yue` locale codes. The three lists are deliberately not identical —
`ar-rEG` (Arabic, Egypt region) and `arz` (Egyptian Arabic, a distinct
language) are not the same identifier and don't map 1:1. Don't "fix" one list
to match another without deciding which is correct.
