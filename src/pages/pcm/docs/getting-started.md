---
layout: ../../../layouts/DocLayout.astro
title: "Getting started"
description: "Install Mobile SSH, check server identities, set jump hosts and keys, and back up servers, credentials and settings."
---

# Getting started

Mobile SSH na SSH client for Android and iOS wey you fit use connect to your own Linux, Unix, network, IoT, or development servers. You go provide di server address and credentials; di app go open one interactive SSH terminal.

## Wetin you need

- Android 8.0 or newer, or iOS 16 or newer (iPhone or iPad).
- Network access from di device go your SSH server.
- SSH server hostname or IP address, port, username, and either password or private key.
- For local file transfer, choose folder or files through system picker. Neither platform needs blanket storage access.

## Install di app

- **Android:** install Mobile SSH from Google Play with di link for home page. Availability depend on release track. If you dey join closed test, open im opt-in link for browser and join with di Google account wey Play dey use.
- **iOS:** di iOS app dey come as public beta for TestFlight. Install Apple TestFlight app, then open di Mobile SSH invite link from di site home page to install am and dey receive updates.

## Connect to one server

1. Open Mobile SSH.
2. Tap **+ Add Session** make you search for saved server, or add new one from dat screen.
3. Enter di host, port, username, and authentication details if you dey add new server.
4. Tap di server make e open terminal session.
5. Use **Active Sessions** for di start screen to go back to sessions wey still dey run.

Di default SSH port na `22`. If your server dey use anoda port, enter dat port for di server profile.

## Check server identities

Both apps check di SSH server identity before dem send credentials. Keys wey change stop di connection, including alternate addresses and jump hosts.

- **Android:** **Automatically accept new SSH identities** dey on by default. Di first raw host key saves automatically; later connections must match am. Turn this off for **Settings → General → Security** so you fit compare each new SHA-256 fingerprint with your administrator before accepting and reconnecting.
- **iOS** — By default, app go save new host key wey no get certificate. To check fingerprint first, turn off **Setting dem → Security → Trust new servers by itself**.

Both platforms import OpenSSH host certificate authorities and host-key revocations with their scope. iOS support Ed25519/ECDSA host certificates and separate certificate hostname when you connect by IP. SSH trust stay for each device and no enter backups. For iOS, use **Settings → Server identities → Import revoked keys** for OpenSSH `@revoked` Ed25519/ECDSA entries wey get specific scope. Revoked keys dey blocked for new connections and reconnects, even keys wey you don trust before; importing revocation no close connections wey already dey run. No remove changed or revoked key until you check why dem block am.

## Choose di transport

Wen you dey add or edit server, di **Transport** selector na im dey decide how Mobile SSH go connect:

- **SSH** -- ordinary SSH connection (na di default).
- **Eternal Terminal** -- session wey strong: e dey survive network drop, sleep, and IP change. If di host no get `etserver`, Mobile SSH fit install one over SSH for you. Check di **Terminal** guide for di full gist.

Android still get experimental **Teleport** proxy connections. Saved SSH jump-host routes need SSH transport; you no fit combine dem with Eternal Terminal.

## Direct connection dem (Android)

**Settings → General → Direct connection dem**

Turn on di terminals wey you need and open one from Home. All of dem dey off at first. If you comot for di terminal or put di app for background, di connection go close. USB serial and USB HID need phone wey support USB host mode.

- **USB serial / UART** (FTDI, CH340/CH341, CP210x, PL2303, CDC-ACM) — Use data cable or OTG adapter connect USB serial adapter. Choose port and set baud rate, data bits, parity and stop bits to match your device. Di default na `115200 8N1`. Allow USB access when e ask.
- **Bluetooth serial (SPP)** — First pair one Bluetooth Classic serial device for Bluetooth settings. Allow access to devices wey dey near you so you fit see di Bluetooth devices wey you don pair.
- **Telnet** — Enter host and port (default na `23`). Di app no go use SSH login details wey you save. **Telnet dey send password and data without encryption. Use am only for network wey you trust.**

For both serial connections, choose CR, LF or CRLF for Enter. Turn local echo off before you type password.

### USB HID

**Settings → General → USB HID → Turn on USB HID**

Show USB HID for home screen so you fit see and send device report dem. USB security key dem still dey work even if you turn this setting off. Choose USB device to see im HID report dem for hex. Keyboard, mouse and security key no dey among. Choose interface, tap **Konekt** and allow USB access.

Send go show only if di interface support output report. Enter di hex bytes wey dey for di device manual. If di device dey use report ID, put am too.

## Save servers

Saved servers dey keep di connection target and optional tunnel configuration. One saved server fit include:

- Hostname or IP address.
- SSH port.
- Username.
- Password or private key details.
- Optional local port-forwarding rules.
- Optional extra addresses for di same machine (see below).
- Optional saved jump hosts and **Attach on connect** choice: Auto, Nothing, tmux, herdr or Zellij.

Use saved servers for hosts wey you dey access plenty times. If one saved server dey point to different host pass your current active session, Mobile SSH go start fresh connection for di selected target.

### Multiple addresses (LAN/VPN roaming)

Di same machine fit dey reachable for different addresses depending on where you dey — home Wi-Fi IP versus VPN IP. Add di alternates for di server edit dialog, each one wit im own port if e need. Wen you connect, Mobile SSH go try di addresses in order until one answer, and e go remember di address wey last work and dial am first next time. Network change (for example wen you comot for di VPN) go trigger immediate reconnect to whichever address dey reachable now, instead of waiting make di dead route time out.

### Jump hosts

Save your bastion servers first, then select dem in order for di destination server jump-host settings. Both platforms support up to eight expanded SSH hops. Each hop uses its own credentials and identity checks; di destination only needs to dey reachable from di hop before am. Missing servers, loops and failed hops stop di route instead of silently connecting direct. Terminals, SFTP, local forwards and supported SSH workflows use di saved route.

## Save credentials

Di **Credentials** screen dey store username/password or username/private-key records wey you fit reuse. You fit select saved credentials from di server setup dialog so you no go need enter di same login material for every host again.

Credential records dey store local for di device — for iOS, di secrets dey stay inside di system Keychain. Protect di device wit screen lock if you save passwords, passphrases, or private keys.

## Use private keys

Mobile SSH dey support pasted private keys and key import through di system file picker. For Android di app dey support Ed25519, ECDSA (P-256/384/521), and RSA keys; for iOS e dey support Ed25519 and ECDSA (P-256/384/521) keys. DSA (`ssh-dss`) no dey supported for any of di two platforms. Di two platforms fit open key wey passphrase don encrypt — enter di passphrase for di password/passphrase field.

To use private key:

1. Open **Credentials** or di server edit dialog.
2. Paste di private key text, or choose **Import from file**.
3. Enter di key passphrase for di password/passphrase field if di key dey encrypted.
4. Save di credential or server.

Private key import dey use system file picker. Android and iOS no dey accept key file wey pass 64 KiB. Import no give access to all your storage; file transfer get im own folder and file selections.

Android still supports **FIDO2 security keys** through USB and NFC: enroll key or import OpenSSH security-key credential, then follow touch and PIN prompts. Di physical key still dey required after you export or restore that credential. **SSH agent forwarding** na separate opt-in for each server on Android: saved credentials fit answer signing requests, with optional approval before each use. Enable am only for servers wey you trust to request signatures. iOS no support security-key login or agent forwarding.

## Di home screen

Dem build di home screen make e answer "wetin I fit enter back?" instead of opening empty connection form:

- **Continue** dey list di connections wey dey live right now, wit pane count wen one connection get pass one. If you tap one row e go carry you back go dia.
- **Tmux sessions** dey list wetin dey run for your saved servers. E dey come from snapshot wey di app don already store, so e dey show sharp-sharp even wen no network dey at all — each row carry di age of di snapshot, and if you tap one e go connect and attach dat session. Snapshot dey dim after some hours and dem dey drop am after one week.
- For iOS, **Recent** dey inside **New connection** sheet; selecting entry fills di connection form.

Android **VPN** tile opens its built-in routing clients; **About** dey under Settings. Di VPN guide dey inside **Port forwarding** for this site.

If nothing dey live and nothing dey cached, di screen go tell you so and point you go **Servers**.

## Name and search saved servers

Saved server fit carry name — "Home NAS", "Prod web" — and di list go show dat one instead of di address. Di address dey come back by imsef wenever di name go confuse person: two rows wey share di same name, or search wey dey go on, so you fit always tell di rows apart.

Tap di search field for di **Saved Servers** page to filter. Search dey match di name, di user, di host, di port, di credential, and any alternate address. Di **+ Add Session** screen also dey open wit search so you fit find and connect to one saved server in one step.

You fit file servers enter folder. Folder fit collapse, e dey remember say e collapse, and you fit reorder or rename am; if you delete one, im servers dey move go **Ungrouped**, dem no dey delete dem.

## Export part of your setup

**Export selected…** for di Servers and Credentials screens dey turn di list to tick-box picker, so you fit hand over three servers witout exporting everything. Wen you tap folder header e go carry di whole folder. Export dey encrypted if you give am passphrase — witout one, di file dey hold password and private key as plain text, and di app go tell you so before e write am.

For full backup, choose **Export all (backup)** on Android or **Backup & Restore** on iOS. Full backups include servers, credentials, app settings, language, multiplexer sorting and VPN profiles for both platforms; Android no preserve managed iOS VPN profiles when you export the backup again. Use passphrase to protect di whole file.

Both apps fit read current backup format 2 and older inventory backups. Review di import preview: **Merge** applies supplied sections while keeping existing items; **Replace** replaces sections wey dey inside di file, and supplied settings section resets omitted preferences to defaults. Sections wey no dey present remain untouched. Unsupported platform settings dey identified; dem no go become usable features for di other app. Importing backup no start VPN.

Host identities, active sessions, system permissions and selected-folder access no dey restored. Verify hosts and grant local folder access for di destination device. Older app versions no fit read di new full-backup format.

Android backups still exclude prompt templates and their editor drafts, downloaded models, voice-host settings, VPN Setup cloud login details, and Chat or prompt-run caches. Set these ones again for new phone; backup no dey move or remove schedules wey already dey server.

Settings for slow connection mode and USB HID dey stay for di first phone. Android backup no carry dem.

## Active sessions

When sessions dey run, di start screen shows **Active Sessions** with count. Tap am to return to terminal grid. For Android, ongoing notification still lists active hosts and opens di active connection controls.

Going back to di start screen no go disconnect active SSH sessions; na only wen you close panes or finish di terminal activity e go disconnect dem.

## First useful settings

Open **Settings** from di start screen (e get im own page):

- Decide whether tapping di terminal go raise di keyboard. Di two platforms ship opposite default: for Android di keyboard dey show only from di ⌨ button, for iOS one tap dey raise am.
- Set di terminal **text size**, **font**, **color scheme**, and **scrollback** size, and pick app **theme** (System, Light, or Dark).
- Enable **Agent alerts** if you dey run long background tasks (Claude Code, Codex, shell scripts) and you wan make dem tell you wen di agent need your input. Check di **Terminal** guide to see how agents dey report demsef.
- For Android, **Keep sessions running in background** dey on by default, so shell and agent dey survive wen you swipe di app comot.
- Both platforms get anonymous usage analytics switch for Settings. Turning am off stops collecting new events.
- For iOS, **Dictation & suggestions** dey enabled by default. Turn am off and open new pane if you prefer direct terminal input without dictation or autocorrection.
- Remote notifications, command-finished alerts and remote clipboard reads na separate opt-in settings. Enable only di remote actions wey you want.
- For Android, **Voice assistant**, **Prompt templates** and **In-App Browser** na optional features wey dey off by default. Voice get im own Settings page; di other two dey under **General**.

## Voice assistant for Android

Voice assistant na experimental feature wey dey off by default. E fit use Gemma 4 for supported 64-bit phone, or voice service for your own Linux SSH server.

1. Open **Settings → Voice assistant** and enable di assistant.
2. For speech processing inside phone, enable **Use Gemma on this phone (no voice server)**, choose model wey app offer and tap **Download**. Or choose saved Linux voice host and follow service setup; e need Python 3.11–3.13, systemd user services and several GB of free space.
3. Start voice conversation for di terminal wey you wan control. Choose **Messages** to record, review and send, or **Live** for hands-free conversation with spoken replies. Custom voice-server address dey use Live mode.
4. Review proposed commands before you confirm dem. Gemma fit run short list of read-only checks without confirmation; commands outside that list and prompts to Claude Code or Codex need your confirmation or **Send**.

Once terminal don connect, ask Gemma make e read wetin dey show for screen without typing anything for the pane. You fit still find tmux session or socket if you talk part of the name.

Gemma fit read another tmux session or your draft. If e hold Enter back, check the text and where e dey go, then tap **Check am and send** within one minute. If you no use Gemma for five minutes, e fit take small time to load again.

Phone models dey download about 2.6–3.7 GB from Hugging Face only after you tap Download. Metered downloads need confirmation, and download wey start for Wi-Fi dey pause if connection turn metered. With Gemma, speech dey stay for phone; server option dey send audio to di voice service wey you configure. App dey ask microphone permission when you use voice feature. If offline speech voice no dey, app go offer to download one through your phone speech engine.

If another app take audio focus or headset send Stop, conversation dey pause and keep im mode and context. Use **Continue conversation** for Voice page or notification, or press headset Play. Pause wey another app audio cause go end when that audio finish.

## iOS — Voice helper

Open **Voice helper** from Home or terminal. Pick SSH voice service wey don dey run or **For this device**. For local answer you need iOS 26 or newer, Apple Intelligence wey dey on, language wey e support and models wey you don download. Siri action **Ask offline helper** dey answer one question at a time.

Type or talk, then check wetin you write before you send. Na you go choose whether to share terminal and na read only. Local reply fit use up to six questions and answers wey don complete.

For builds wey get **Show wetin dey for terminal**, use **Read am out loud** hear wetin dey the screen wey you share without Apple Intelligence. Open the helper again after you reconnect.

## Prompt templates for Android

Prompt templates na experimental feature wey dey off by default. Dem dey schedule read-only Claude Code or Codex runs for your own server. Server need Python 3.8 or newer, cron and coding agent wey don sign in.

1. Enable **Settings → General → Prompt templates**.
2. Open **Prompts** for Home or di prompt-template entry for saved server menu.
3. Create template with prompt, server, project folder and Claude Code or Codex. Choose time zone and schedule daily, weekdays, selected days or every 1–12 hours.
4. Save di template, then connect to im server to sync am. Mobile SSH dey install small helper and one crontab entry; schedules dey run for server even when phone disconnect.
5. Review output and status for each run, or choose **Run now**, **Pause** or **Remove from server**.

Templates and editor drafts dey encrypted for phone and dem no enter backups. Gemma model wey you download fit help draft and revise prompt. Turning di feature off dey hide im controls and stop phone-side syncing; e no stop or remove schedules wey already dey server. Pause or remove those schedules for Prompt templates first.

## Plugins

Plugins dey add extra workflow give Mobile SSH. Open **Plugins** from di start screen make you:

- Browse by category and search catalog of plugins wey dey available. For Android, put space between the words wey you dey search for. Every word must match the plugin, even if one dey the name and another one dey the category.
- Install di ones wey you want -- each plugin dey download as you need am and dem dey verify am wit SHA-256 checksum enter di app private storage.
- Run plugins wey you don install from di same screen.

By default, na public catalog dem dey pull plugins from. If you dey run your own, you fit point Mobile SSH go custom or private catalog source. Na only plugins wey come from source wey you trust you suppose install.

For Android, catalog plugins dey show **Update to** when newer version dey available. Updates dey use original catalog, keep plugin settings and data, and ask approval if dem need extra access. Dem no dey downgrade installed version.

iOS dey check whether plugin fit work before e install or update am. VPN Setup no fit create cloud server for iOS.

## Languages

Mobile SSH follows system language by default. Both apps now ship twenty languages: Arabic, Egyptian Arabic, Bengali, Chinese (Simplified and Traditional), English, French, German, Hindi, Indonesian, Japanese, Marathi, Nigerian Pidgin, Portuguese, Russian, Spanish, Tamil, Telugu, Turkish and Urdu.

If you want di app for language wey no be di phone own, **Settings → Language** get picker wit "System default" option. You fit still change am from Android **Settings → System → Languages** or iOS **Settings → General → Language & Region**.

## Security note

Connect only to servers wey you trust. Saved connection data stays for device unless you export or share am; Mobile SSH no provide cloud vault or automatic cross-device sync. Protect your device and backups, verify host fingerprints wey you no know, and review changed-key failures before reconnecting.
