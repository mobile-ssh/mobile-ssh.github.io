---
layout: ../../layouts/DocLayout.astro
title: Getting started
description: Install Mobile SSH, verify server identities, configure jump hosts and keys, and back up servers, credentials and settings.
---

# Getting started

Mobile SSH is an SSH client for Android and iOS for connecting to your own Linux, Unix, network, IoT, or development servers. You provide the server address and credentials; the app opens an interactive SSH terminal.

## Requirements

- Android 8.0 or newer, or iOS 16 or newer (iPhone or iPad).
- Network access from the device to your SSH server.
- SSH server hostname or IP address, port, username, and either a password or private key.
- For local file transfer, choose a folder or files through the system picker. Neither platform needs blanket storage access.

## Install the app

- **Android:** install Mobile SSH from Google Play using the link on the home page. Availability depends on the release track. If you are joining a closed test, open its opt-in link in a browser and join with the Google account used by Play.
- **iOS:** the iOS app ships as a public beta on TestFlight. Install Apple's TestFlight app, then open the Mobile SSH invite link from the site's home page to install and receive updates.

## Connect to a server

1. Open Mobile SSH.
2. Tap **+ Add Session** and search for a saved server, or add a new one from that screen.
3. Enter the host, port, username, and authentication details if adding a new server.
4. Tap the server to open a terminal session.
5. Use **Active Sessions** on the start screen to return to sessions that are still running.

The default SSH port is `22`. If your server uses another port, enter that port in the server profile.

## Verify server identities

Both apps check the SSH server's identity before sending credentials. Changed keys stop the connection, including on alternate addresses and jump hosts.

- **Android:** **Automatically accept new SSH identities** is on by default. The first raw host key is saved automatically; later connections must match it. Turn this off under **Settings → General → Security** to compare each new SHA-256 fingerprint with your administrator before accepting and reconnecting.
- **iOS** — New raw keys are saved by default. To check the fingerprint first, turn off **Settings → Security → Automatically trust new servers**.

Both platforms import scoped OpenSSH host certificate authorities and host-key revocations. iOS supports Ed25519/ECDSA host certificates and an explicit certificate hostname for connecting by IP. SSH trust stays on each device and is excluded from backups. On iOS, use **Settings → Server identities → Import revoked keys** for scoped OpenSSH `@revoked` Ed25519/ECDSA entries. Revoked keys are blocked on new connections and reconnects, including previously trusted keys; importing a revocation does not close existing connections. Do not remove a changed or revoked key until you have checked why it was blocked.

## Choose a transport

When adding or editing a server, the **Transport** selector chooses how Mobile SSH connects:

- **SSH** -- a standard SSH connection (the default).
- **Eternal Terminal** -- a resilient session that survives network drops, sleep, and IP changes. If the host has no `etserver`, Mobile SSH can install one over SSH for you. See the **Terminal** guide for details.

Android also offers experimental **Teleport** proxy connections. Saved SSH jump-host routes require SSH transport; they cannot be combined with Eternal Terminal.

## Direct connections (Android)

**Settings → General → Direct connections**

Turn on the terminals you need and open one from Home. They’re off by default. Leaving a direct terminal or putting the app in the background disconnects it. USB serial and USB HID require a phone with USB host support.

- **USB serial / UART** (FTDI, CH340/CH341, CP210x, PL2303, CDC-ACM) — Connect a USB serial adapter with a data cable or OTG adapter. Select the port and match the baud rate, data bits, parity and stop bits to your device. The default is `115200 8N1`. Allow USB access when prompted.
- **Bluetooth serial (SPP)** — Pair a Bluetooth Classic serial device in Bluetooth settings first. Allow access to nearby devices to see paired Bluetooth devices.
- **Telnet** — Enter the host and port (default `23`). Saved SSH credentials stay separate. **Telnet sends passwords and data without encryption. Use it only on a trusted network.**

For either serial connection, set Enter to CR, LF or CRLF. Turn off local echo before typing a password.

### USB HID

**Settings → General → USB HID → Enable USB HID**

Show USB HID on the home screen to view and send device reports. USB security keys work independently. Choose a USB device to see its HID reports in hex. Keyboards, mice and security keys are excluded. Select the interface, tap **Connect** and allow USB access.

**Send** appears only if the interface supports output reports. Enter the hex bytes from the device manual, including the report ID if the device uses one.

## Save servers

Saved servers keep the connection target and optional tunnel configuration. A saved server can include:

- Hostname or IP address.
- SSH port.
- Username.
- Password or private key details.
- Optional local port-forwarding rules.
- Optional additional addresses for the same machine (see below).
- Optional saved jump hosts and an **Attach on connect** choice: Auto, Nothing, tmux, herdr or Zellij.

Use saved servers for hosts you access repeatedly. If a saved server points to a different host than your current active session, Mobile SSH starts a fresh connection for the selected target.

### Multiple addresses (LAN/VPN roaming)

The same machine is often reachable at different addresses depending on where you are — a home Wi-Fi IP versus a VPN IP. Add the alternates in the server's edit dialog, each with its own port if needed. When you connect, Mobile SSH tries the addresses in order until one answers, and it remembers the address that last worked and dials it first next time. A network change (for example leaving the VPN) triggers an immediate reconnect to whichever address is now reachable, instead of waiting for the dead route to time out.

### Jump hosts

Save your bastion servers first, then select them in order in the destination server's jump-host settings. Both platforms support up to eight expanded SSH hops. Each hop uses its own credentials and identity checks; the destination need only be reachable from the preceding hop. Missing servers, loops and failed hops stop the route instead of silently connecting directly. Terminals, SFTP, local forwards and supported SSH workflows use the saved route.

## Save credentials

The **Credentials** screen stores reusable username/password or username/private-key records. Saved credentials can be selected from the server setup dialog so you do not re-enter the same login material for every host.

Credential records are stored locally on the device — on iOS, secrets are kept in the system Keychain. Protect the device with a screen lock if you save passwords, passphrases, or private keys.

## Use private keys

Mobile SSH supports pasted private keys and key import through the system file picker. On Android the app supports Ed25519, ECDSA (P-256/384/521), and RSA keys; on iOS it supports Ed25519 and ECDSA (P-256/384/521) keys. DSA (`ssh-dss`) is not supported on either platform. Both platforms can open a passphrase-encrypted key — enter the passphrase in the password/passphrase field.

To use a private key:

1. Open **Credentials** or the server edit dialog.
2. Paste the private key text, or choose **Import from file**.
3. Enter the key passphrase in the password/passphrase field if the key is encrypted.
4. Save the credential or server.

Private key import uses the system file picker. Android and iOS refuse key files larger than 64 KiB. Import does not grant access to the rest of your storage; file transfer has its own folder and file selections.

Android also supports **FIDO2 security keys** over USB and NFC: enroll a key or import an OpenSSH security-key credential, then follow the touch and PIN prompts. The physical key is still required after exporting or restoring that credential. **SSH agent forwarding** is a separate per-server opt-in on Android: saved credentials can answer signing requests, with optional approval before each use. Enable it only on servers you trust to request signatures. iOS does not support security-key authentication or agent forwarding.

## The home screen

The home screen is built to answer "what can I get back into?" rather than to open a blank connection form:

- **Continue** lists the connections that are live right now, with a pane count when a connection has more than one. Tapping a row takes you back to it.
- **Tmux sessions** lists what is running on your saved servers. It is drawn from a snapshot the app already stored, so it appears instantly with no network at all — each row is stamped with the snapshot's age, and tapping one connects and attaches that session. Snapshots dim after a few hours and are dropped after a week.
- On iOS, **Recent** is in the **New connection** sheet, where selecting an entry fills the connection form.

Android's **VPN** tile opens its built-in routing clients; **About** is under Settings. The VPN guide is part of **Port forwarding** on this site.

If nothing is live and nothing is cached, the screen says so and points you at **Servers**.

## Name and search saved servers

A saved server can carry a name — "Home NAS", "Prod web" — and the list shows that instead of the address. The address comes back on its own whenever the name would be ambiguous: two rows sharing a name, or a search in progress, so you can always tell rows apart.

Tap the search field on the **Saved Servers** page to filter. Search matches the name, the user, the host, the port, the credential, and any alternate addresses. The **+ Add Session** screen also opens with search so you can find and connect to a saved server in one step.

Servers can be filed into folders. A folder collapses, remembers that it was collapsed, and can be reordered or renamed; deleting one moves its servers to **Ungrouped** rather than deleting them.

## Export part of your setup

**Export selected…** on the Servers and Credentials screens turns the list into a tick-box picker, so you can hand over three servers without exporting everything. Tapping a folder header takes the whole folder. Exports are encrypted if you give them a passphrase — without one, the file holds passwords and private keys in plain text, and the app says so before it writes.

For a full backup, choose **Export all (backup)** on Android or **Backup & Restore** on iOS. Full backups include servers, credentials, app settings, language, multiplexer sorting and VPN profiles on both platforms; Android does not preserve managed iOS VPN profiles when re-exporting a backup. Use a passphrase to protect the whole file.

Both apps read current backup format 2 and older inventory backups. Review the import preview: **Merge** applies supplied sections while keeping existing items; **Replace** replaces sections present in the file, and a supplied settings section resets omitted preferences to defaults. Missing sections remain untouched. Unsupported platform settings are identified rather than becoming usable features on the other app. Importing a backup does not start a VPN.

Host identities, active sessions, system permissions and selected-folder access are not restored. Verify hosts and grant local folder access on the destination device. Older app versions cannot read the new full-backup format.

Android backups also exclude prompt templates and their editor drafts, downloaded models, voice-host settings, VPN Setup cloud credentials, and Chat or prompt-run caches. Configure these again on a new phone; a backup does not move or remove schedules already installed on a server.

Android backups leave slow connection mode and USB HID settings on the original device.

## Active sessions

When sessions are running, the start screen shows **Active Sessions** with a count. Tap it to return to the terminal grid. On Android, an ongoing notification also lists active hosts and opens the active connection controls.

Going back to the start screen does not disconnect active SSH sessions; closing panes or finishing the terminal activity disconnects them.

## First useful settings

Open **Settings** from the start screen (it has its own page):

- Decide whether tapping the terminal raises the keyboard. The two platforms ship opposite defaults: on Android the keyboard appears only from the ⌨ button, on iOS a tap raises it.
- Set the terminal **text size**, **font**, **color scheme**, and **scrollback** size, and pick an app **theme** (System, Light, or Dark).
- Enable **Agent alerts** if you run long background tasks (Claude Code, Codex, shell scripts) and want to be told when the agent needs your input. See the **Terminal** guide for how agents report themselves.
- On Android, **Keep sessions running in background** is on by default, so shells and agents survive swiping the app away.
- Both platforms have an anonymous usage analytics switch in Settings. Turning it off stops collecting new events.
- On iOS, **Dictation & suggestions** is enabled by default. Turn it off and open a new pane if you prefer direct terminal input without dictation or autocorrection.
- Remote notifications, command-finished alerts and remote clipboard reads are separate opt-in settings. Enable only the remote actions you want.
- On Android, **Voice assistant**, **Prompt templates** and **In-App Browser** are optional and off by default. Voice has its own Settings page; the other two are under **General**.

## Voice assistant on Android

The voice assistant is experimental and off by default. It can use Gemma 4 on a supported 64-bit phone or a voice service on your own Linux SSH server.

1. Open **Settings → Voice assistant** and enable the assistant.
2. For local speech processing, enable **Use Gemma on this phone (no voice server)**, choose an offered model and tap **Download**. Alternatively, choose a saved Linux voice host and follow the service setup; it needs Python 3.11–3.13, systemd user services and several GB of free space.
3. Start a voice conversation for the terminal you want to control. Choose **Messages** to record, review and send, or **Live** for hands-free conversation with spoken replies. A custom voice-server address uses Live mode.
4. Review proposed commands before confirming them. Gemma can run a short list of read-only checks without confirmation; commands beyond that list and prompts sent to Claude Code or Codex need your confirmation or **Send**.

With a terminal connected, Gemma can read the visible output aloud without typing into the pane. You can also find a tmux session or socket by saying part of its name.

Gemma can read another tmux session or your draft. If Enter was withheld, check the draft and destination before tapping **Review and send** within one minute. After five idle minutes, Gemma may need a moment to reload.

Phone models download about 2.6–3.7 GB from Hugging Face only after you tap Download. Metered downloads need confirmation, and a download started on Wi-Fi pauses if the connection becomes metered. Speech stays on the phone with Gemma; the server option sends audio to your configured voice service. Microphone permission is requested when you use a voice feature. If an offline speech voice is missing, the app offers to download one through your phone's speech engine.

If another app takes audio focus or a headset sends Stop, the conversation pauses with its mode and context preserved. Use **Continue conversation** on the Voice page or notification, or press headset Play. A pause caused by another app's audio resumes when that audio ends.

## iOS — Voice assistant

Open **Voice assistant** from Home or a terminal. Choose an existing SSH voice service or **On this device**. Local answers require iOS 26+, Apple Intelligence enabled, a supported language and downloaded models. Siri’s **Ask offline assistant** answers standalone questions.

Type or dictate, then review before sending. Terminal sharing is optional and read-only. Local replies can use up to six completed exchanges.

In builds with **Show terminal output**, use **Read aloud** to hear the shared screen without Apple Intelligence. Reopen the assistant after reconnecting.

## Prompt templates on Android

Prompt templates are experimental and off by default. They schedule read-only Claude Code or Codex runs on your own server. The server needs Python 3.8 or newer, cron and a signed-in coding agent.

1. Enable **Settings → General → Prompt templates**.
2. Open **Prompts** on Home or the prompt-template entry in a saved server's menu.
3. Create a template with a prompt, server, project folder and Claude Code or Codex. Choose a time zone and schedule runs daily, on weekdays, on selected days or every 1–12 hours.
4. Save the template, then connect to its server to sync it. Mobile SSH installs a small helper and one crontab entry; schedules run on the server even while the phone is disconnected.
5. Review each run's output and status, or choose **Run now**, **Pause** or **Remove from server**.

Templates and editor drafts are encrypted on the phone and excluded from backups. A downloaded Gemma model can help draft and revise a prompt. Turning the feature off hides its controls and stops phone-side syncing; it does not stop or remove schedules already installed on a server. Pause or remove those schedules in Prompt templates first.

## Plugins

Plugins extend Mobile SSH with extra workflows. Open **Plugins** from the start screen to:

- Browse by category and search a catalog of available plugins. On Android, separate search terms with spaces. A plugin must match every term, even if one matches the name and another the category.
- Install the ones you want -- each plugin is downloaded on demand and verified by SHA-256 checksum into the app's private storage.
- Run installed plugins from the same screen.

Plugins are fetched from a public catalog by default. If you maintain your own, you can point Mobile SSH at a custom or private catalog source. Only install plugins from sources you trust.

On Android, catalog plugins show **Update to** when a newer version is available. Updates use the original catalog, preserve plugin settings and data, and ask for approval if they need additional access. They do not downgrade an installed version.

iOS checks plugin compatibility before installation or updates. VPN Setup cannot provision cloud servers on iOS.

## Languages

Mobile SSH follows the system language by default. Both apps now ship twenty languages: Arabic, Egyptian Arabic, Bengali, Chinese (Simplified and Traditional), English, French, German, Hindi, Indonesian, Japanese, Marathi, Nigerian Pidgin, Portuguese, Russian, Spanish, Tamil, Telugu, Turkish and Urdu.

If you want the app in a language other than the phone's, **Settings → Language** has a picker with a "System default" option. You can also still change it from Android **Settings → System → Languages** or iOS **Settings → General → Language & Region**.

## Security note

Only connect to servers you trust. Saved connection data stays on the device unless you export or share it; Mobile SSH provides no cloud vault or automatic cross-device sync. Protect the device and backups, verify unfamiliar host fingerprints, and review changed-key failures before reconnecting.
