import type { Dict } from "../types";

export const en: Dict = {
  meta: {
    siteName: "Mobile SSH",
    languageLabel: "Language",
    languageSwitcher: "Change language"
  },
  nav: {
    blog: "Blog",
    home: "Home",
    features: "Features",
    docs: "Docs",
    compare: "Compare",
    about: "About",
    privacy: "Privacy"
  },
  footer: {
    discordCommunity: "Mobile SSH community on Discord",
    tagline: "Focused SSH, SFTP, and terminal workflows for Android and iOS devices.",
    documentation: "Documentation",
    comparison: "Comparison",
    privacy: "Privacy",
    contact: "Contact",
    feedback: "Feedback",
    beta: "Beta testing"
  },
  home: {
    metaTitle: "Mobile SSH - SSH client for Android & iOS",
    metaDescription:
      "Manage SSH sessions, share tmux labels and transfer files with SFTP on Android and iOS. Queue prompts on Android or open the assistant with Siri on iPhone.",
    eyebrow: "SSH client for Android & iOS",
    h1: "Mobile SSH",
    intro:
      "Manage servers with SSH, SFTP and VNC. Find a tmux session by its label on Android or iOS. Queue follow-ups for Claude Code or Codex on Android, or ask Siri to open the voice assistant on iPhone.",
    versionLine: "{count} languages · Android source {version} · iOS {iosVersion} · Private TestFlight",
    ctaDocs: "Read the docs",
    ctaPlay: "Get it on Google Play",
    ctaIos: "Get the iOS beta on TestFlight",
    platformAndroid: "Android",
    platformIos: "iOS — iPhone & iPad",
    advantagesHead: "Why Mobile SSH",
    advantagesIntro: "Built around the things mobile SSH clients tend to get wrong.",
    advantages: [
      { title: "No Pro tier, no ads", text: "Every feature is in the same app. No paywall splitting essential workflows behind a Pro upgrade, no ad banners on the terminal." },
      { title: "Credentials on your device", text: "Saved servers and credentials stay on your device. Mobile SSH has no required account or cloud vault; the servers and cloud accounts you connect to remain yours." },
      { title: "Saved hosts, search to connect", text: "Add a host once, then search and tap to connect — keys, ports, and tunnels come with it." },
      { title: "Agent alerts, and one tap to answer", text: "Know the moment Claude Code, Codex, or another agent needs you: the pane turns amber, a toolbar badge counts who is waiting, and the Agents list answers the prompt with one tap — no typing into the terminal." },
      { title: "Terminal keys above the keyboard", text: "A thirteen-key row — ESC, TAB, CTRL, arrows, Home, End, PgUp, PgDn — that wraps to a second row instead of scrolling, so nothing is hidden off-screen. Add F1–F12, Ctrl combos, or your own escape sequences from a preset palette." },
      { title: "Port forwarding without commands", text: "Tunnels attach to the server profile and come up automatically when you connect." },
      { title: "Survives lock and roaming", text: "Give a saved server several addresses — a home LAN IP and a VPN IP — and Mobile SSH dials whichever answers, trying the last one that worked first, and reconnects the moment the network changes. On Android a foreground service and wake locks hold shells through screen-off; on iOS auto-reconnect plus tmux auto-attach put you back where you left off." },
      { title: "Eternal Terminal", text: "An optional ET transport keeps the remote shell alive across network drops, sleep, and IP changes. No etserver on the host? Mobile SSH can install it over SSH for you." },
      { title: "Extend it with plugins", text: "Browse a public catalog and install plugins on demand to add new workflows. Each plugin is downloaded and SHA-256 verified into app-private storage." }
    ],
    sectionAHead: "Built around mobile SSH work",
    sectionAIntro:
      "Mobile SSH keeps the common admin path short: save a server, connect, keep sessions alive, move files when needed, and get back to active terminals quickly.",
    features: [
      { title: "SSH terminal", text: "xterm-256color terminal with 24-bit true color, italics, in-terminal search, OSC 133 shell integration, and pinch-to-zoom text sizing — plus a configurable font and color scheme and Nerd Font powerline/icon glyphs on Android and iOS." },
      { title: "Direct connections (Android)", text: "Open a serial console over USB/UART or paired Bluetooth Classic. Inspect USB HID reports or use Telnet on a trusted network. All four options are off by default." },
      { title: "Multi-session grid", text: "Up to eight SSH sessions in a resizable grid — tap a pane to focus, double-tap for fullscreen, pinch to resize text." },
      { title: "Clickable links", text: "URLs in the terminal are underlined and open in the browser with a tap — no copying or switching apps needed." },
      { title: "Server folders and names", text: "Organize saved servers into collapsible groups, and give a server a name that shows instead of its address. The address comes back whenever a name would be ambiguous, so rows never blur together." },
      { title: "Agent alerts", text: "Agents report through the terminal, so the app knows which one is blocked and on what. Answer from the Agents list with one tap; alerts replace rather than stack, and tapping one opens the pane that rang." },
      { title: "Private keys", text: "Use passwords or private keys, and generate Ed25519 or ECDSA keys on device (RSA too on Android). Android also supports USB/NFC FIDO2 security keys and per-server SSH agent forwarding." },
      { title: "SFTP transfer", text: "Browse local and remote files, queue transfers, rename, delete and inspect permissions. On Android, resume, retry or restart failed transfers and follow uploads from the terminal header." },
      { title: "Port forwarding", text: "Save local tunnel specs with a server profile and they open automatically on connect — including after a reconnect on a new network, without rebuilding them by hand." },
      { title: "Reconnect workflow", text: "Change network and sessions re-dial at once instead of waiting out a dead route, and a session in backoff wakes the moment a usable network appears. On iOS a server that has silently stopped answering is noticed and reconnected." },
      { title: "Backup & restore", text: "Back up servers, credentials and app settings, with optional passphrase encryption and Merge/Replace previews. Full backups on Android and iOS include VPN profiles and use the same format. Each platform restores the settings it supports." },
      { title: "Eternal Terminal", text: "Connect over Eternal Terminal (ET) for sessions that survive network drops, sleep, and IP changes — with optional automatic etserver setup over SSH." },
      { title: "Multiplexer managers", text: "Attach, rename, create, split, zoom or kill sessions through the tmux, herdr and Zellij managers on both platforms. A shared multiplexer toolbar button opens the available managers; saved servers choose what to attach on connect." },
      { title: "Plugins", text: "Browse and install checksum-verified plugins. On Android, update them from their original catalog while keeping settings and data, and review guided setup changes before approving them." },
      { title: "Server identity and jump hosts", text: "Reach servers through saved bastions on either platform. Both apps save new SSH host keys automatically by default. You can require confirmation before first use. Changed keys are blocked." },
      { title: "Remote desktops", text: "Open a VNC desktop through SSH on Android and iOS, with touch controls, keyboard input, clipboard support and remote screen sizing when the server supports it." },
      { title: "VPN and proxy clients", text: "Manage SSH VPN, SOCKS5 proxy, WireGuard, Shadowsocks and OpenVPN profiles from the home screen on Android and iOS. Android also offers a Quick Settings tile and a VPN Setup plugin for your own WireGuard server." },
      {
        "title": "Coding-agent Chat on Android",
        "text": "Read and answer an existing Claude Code or Codex conversation with formatted replies, copyable code and attachments. Chat shares the terminal draft and never starts or restarts the agent. Queue follow-ups while the agent works."
      },
      {
        "title": "Scheduled prompt templates",
        "text": "Experimental on Android and off by default: schedule read-only Claude Code or Codex work on your server. Review results, run now, pause or remove the server schedule."
      },
      {
        "title": "Voice on your terms",
        "text": "Use Gemma 4 on Android or Apple Intelligence on a supported iPhone. Both apps can also connect to a voice service running on your own SSH server."
      }
    ],
    multiHead: "One screen, several live shells",
    multiP1:
      "The terminal view can hold multiple active SSH sessions in a grid. Select a pane to type, use the extra key row for terminal controls, pinch to adjust text size, and double-tap a pane when you need fullscreen focus.",
    multiP2:
      "The home screen answers \"what can I get back into?\" — the connections live right now, and the tmux sessions waiting on your saved servers, rebuilt from a stored snapshot so they appear with no network at all.",
    multiAlt:
      "Mobile SSH on a phone showing two live SSH terminal sessions in a side-by-side split view.",
    sftpHead: "SFTP when the terminal is not enough",
    sftpBody:
      "Browse local and remote folders, queue transfers, remember each tmux session's remote directory, and open remote files in other apps. Both platforms accept shared files into a terminal session; iOS can remember a folder chosen in Files.",
    sftpCtaGuide: "File transfer guide",
    sftpCtaAll: "All features",
    sftpAlt:
      "Mobile SSH file transfer screen on a phone with local and remote file panes.",
    galleryHead: "See it on a real device",
    galleryIntro:
      "Screenshots from Android phones and iPhones — the same screens you'll use to add servers, work in terminals, run multiple sessions, and move files over SFTP.",
    carouselPrev: "Previous screenshot",
    carouselNext: "Next screenshot",
    carouselDot: "Go to position {n}",
    videoHead: "See it in action",
    videoIntro: "Short demos on both platforms. Android: the home screen answering what you can get back into, a session toolbar showing only what that server has, sending a file straight into the prompt, and the tmux, herdr, and Zellij managers. iOS: launching into a live terminal and the home screen you come back to.",
    videoAlt: "Android demo of the home screen listing tmux sessions to resume, the session toolbar, attaching a file into the prompt, and the tmux, herdr, and Zellij session managers",
    videoIosAlt: "iOS demo of opening Mobile SSH into a live SSH terminal session and returning to the home screen, with the tmux manager, Settings and the app's other screens",
    muxHead: "One video per session manager",
    muxIntro:
      "The overview demos introduce tmux, herdr and Zellij. These longer recordings show their session, window, tab and pane controls on both platforms against a live server.",
    muxItems: [
      {
        text: "Sessions, windows and panes reached from the home screen, one session flagged by a bell because something on it is asking for attention. Attach a window and the live terminal follows it; create a window and name it — no prefix chord typed at any point.",
        androidAlt:
          "Android demo of the tmux manager: the home screen's cached session list, then sessions, windows and panes, attaching a window so the terminal follows, and creating a named window.",
        iosAlt:
          "iOS demo of the tmux manager: tmux sessions with their age and a bell on one awaiting input, then windows and panes, each row offering Open, Rename and Kill."
      },
      {
        text: "Workspaces, tabs and panes carrying real agent state — one agent working, one blocked and waiting on a person. Preview the blocked one, answer it from the phone, and watch herdr reclassify it working, then done.",
        androidAlt:
          "Android demo of the herdr manager: sessions and workspaces labelled with agent state, one agent marked needs you, answering it from the phone, and a new workspace being created and renamed.",
        iosAlt:
          "iOS demo of the herdr manager: workspaces carrying agent state and a reply sheet that sends typed input to a blocked agent, followed by Enter."
      },
      {
        text: "Sessions with their age, then tabs and panes. Preview a pane's output, add a named tab, focus the one that matters, and attach — with nothing typed at the prompt.",
        androidAlt:
          "Android demo of the Zellij manager: sessions with their age, tabs and panes, previewing a pane's output, creating a named tab, and attaching a session.",
        iosAlt:
          "iOS demo of the Zellij manager: a session with attach, rename, kill and delete actions, its tabs, and a pane offering preview and both split directions."
      }
    ],
    demoHead: "Three more, filmed on Android",
    demoIntro:
      "There is no iOS take of these yet. Same live server as the demos above: a session that survives leaving the app, a key made on the phone instead of typed into it, and servers grouped the way you think about them.",
    demoItems: [
      {
        title: "The session outlives the app",
        text: "Android keeps the connection in a foreground service, and the ongoing notification names the server and offers Disconnect all. Leave while a log is streaming and return to the running session. iOS allows only brief background time, then reconnects and reattaches to your multiplexer.",
        androidAlt:
          "Android demo of a session that keeps running in the background: a live HTTP log streaming in the terminal, the notification permission prompt, the ongoing notification naming the connected server with Disconnect all, then leaving for the home screen and returning to the same stream still arriving."
      },
      {
        title: "Keys are made here, not typed",
        text: "Generate an Ed25519 key on the phone: a label, a username, an optional passphrase. The sheet that follows shows the public half to add to a server's authorized_keys, and can share or save either half.",
        androidAlt:
          "Android demo of key generation: the Generate SSH Key dialog with a label, a username, the Ed25519 key type and a passphrase, then the public key sheet offering to share or save the key."
      },
      {
        title: "Servers live in folders you name",
        text: "Group saved servers into folders and collapse the ones you are not using. The same take ends in the terminal, where a URL printed by a command is underlined and tappable rather than something to select by hand.",
        androidAlt:
          "Android demo of server folders: saved servers grouped into named folders that expand and collapse, then a terminal where URLs in command output are underlined and can be tapped."
      }
    ],
    graphicsHead: "An animated chart, inside the terminal",
    graphicsBody:
      "A 36-frame GIF streamed over the Kitty graphics protocol and decoded by the app at the file's own frame timing — not stepped from outside. Then the escape sequences a terminal is judged by: OSC 8 turns build numbers and dashboard names into things you can tap, OSC 52 lets the remote write your phone's clipboard, and OSC 777 raises a real Android notification.",
    graphicsAlt:
      "Android demo of an animated latency chart streamed into the terminal over the Kitty graphics protocol, followed by OSC 8 links, an OSC 52 clipboard write, and an OSC 777 notification.",
    lightboxClose: "Close",
    lightboxPrev: "Previous",
    lightboxNext: "Next",
    galleryAlts: [
      "Mobile SSH home screen on an Android phone with an Active Sessions banner and a Continue list of saved servers to resume, above buttons for Servers, Credentials, Settings, About, and Plugins.",
      "Add Server dialog on a phone with fields for a server name, host and port, additional addresses, credentials, private key, and port forwards.",
      "Single-session SSH terminal on a phone showing a coding agent's patch and passing test run, under the session toolbar.",
      "Two SSH sessions in a side-by-side split view on a phone.",
      "Four SSH sessions in a grid on a phone, each on a different server, with the active pane highlighted.",
      "SFTP file transfer screen on a phone with local My Phone and Remote Host panes.",
      "About dialog on a phone showing version, author, license, and website fields.",
      "Generate SSH Key dialog on a phone with label, user, key type, and passphrase fields.",
      "Public Key dialog on a phone showing the generated key with copy, share, and save options.",
      "Saved Servers screen showing servers organized into collapsible Work and Personal folder groups.",
      "SSH terminal on a phone with https:// URLs underlined as tappable clickable links.",
      "Zellij manager on an Android phone listing sessions, tabs, and panes with buttons to attach, rename, kill, and focus them.",
      "Tmux manager on a phone listing tmux sessions, windows, and panes with buttons to attach, rename, and switch.",
      "Plugins screen on a phone showing an installable plugin catalog with Tailscale, WireGuard, and Claude Code CLI.",
      "AI Chat plugin on a phone streaming a reply from a local llama3.2 model running on the remote server over SSH.",
      "Add Server dialog on a phone with the transport set to Eternal Terminal so sessions survive network drops."
    ],
    galleryIosAlts: [
      "Mobile SSH connect form on an iPhone with server, authentication, folder, and transport fields.",
      "Saved Servers on an iPhone organized into Production and Staging groups with server search.",
      "Live SSH terminal on an iPhone with a tmux status bar and the extra key row at the bottom.",
      "Two SSH sessions stacked in a grid on an iPhone with tap-to-focus panes.",
      "File Transfer on an iPhone with My Phone and Remote Host panes and a completed transfer log.",
      "Key authentication on an iPhone with an Ed25519 key generated on device and a copyable public key.",
      "Tmux manager on an iPhone listing sessions and windows with open, rename, and kill actions — a bell flags an agent awaiting input.",
      "SSH terminal on an iPhone attached to a tmux window showing code in a remote editor.",
      "Plugins catalog on an iPhone with Tailscale, WireGuard, Claude Code CLI, VS Code, and AI Chat available to install.",
      "Connect form on an iPhone with the transport set to Eternal Terminal so sessions survive network drops.",
      "Agent alert settings on an iPhone with vibration, sound, and headphones-only toggles.",
      "Mobile SSH home screen on an iPhone with an Active sessions banner and a Continue row to return to a live session, above tiles for Servers, Credentials, Logs, Settings, About, and Plugins."
    ],
    compareHead: "Compare mobile SSH clients",
    compareIntro:
      "Compare SSH clients, local shells and coding-agent apps. Check which connections work with your hardware, where your agent runs and which features need a subscription.",
    compareGuideTitle: "Comparison guide",
    compareGuideText: "Compare Mobile SSH with Termius, ConnectBot, ServerBox, Blink Shell and Termux. Explore serial terminals and coding agents on mobile.",
    privacyTitle: "Privacy policy",
    privacyText: "Review what connection data is stored locally and what is sent to your servers.",
    vpnHead: "A VPN in your own cloud account",
    vpnBody: "On a compatible Android build, the VPN Setup plugin can create a cloud server, install wg-easy and import a WireGuard client, or use an existing public server. Review each change on your phone. Your cloud account owns the resources and their running costs.",
    vpnAlt: "Mobile SSH VPN promotional video with demo screens for cloud setup and client management, followed by network illustrations and an encrypted-DNS caveat",
    vpnTranscriptLabel: "Read the scene description",
    vpnTranscript: "The video shows choosing a cloud provider, reviewing a Hetzner deployment, managing WireGuard profiles and opening saved hosts. Network illustrations show a VPN gateway joining devices, WireGuard tunnels and SSH connections. The DNS scene notes that encrypted DNS needs separate setup and that a resolver can see queries. These are illustrated examples, not a guarantee that creating a VPN automatically connects every private network. The closing message is: your cloud, your VPN.",
    vpnCtaGuide: "Set up your VPN",
    vpnCtaProviders: "Choose a cloud provider",
    carHead: "Your devbox, from the passenger seat",
    carAlt: "Animated car passenger accessing a home development computer through a VPN gateway, with Gemma running on the phone",
    carTranscript: "A car moves between mobile towers, with a phone linked through a VPN gateway to a home development computer. An installed Gemma 4 model is shown on the phone. When the signal drops, the animation illustrates local inference while the VPN reconnects; remote access returns with the connection. The IP addresses are examples. This is an illustration, not a live VPN or model test.",
    featuresPromoHead: "Your tools, in one app",
    featuresPromoAlt: "Mobile SSH on Android showing terminal grids, coding-agent Chat, SFTP, Git diffs, session managers and saved servers",
    featuresPromoTranscript: "Android screens show multiple SSH terminals, coding-agent Chat, local and remote files in SFTP, a Git diff, session managers and saved servers in folders. The closing screen links to the Mobile SSH website.",
    everydayHead: "Your tools, wherever you are",
    everydayAlt: "Animated everyday scenes with Mobile SSH on a plane, on a bus, on the go, in a meeting and while waiting in line",
    everydayTranscript: "Illustrated scenes show Gemma running locally on a phone during a flight, followed by Wi-Fi and VPN access to a home computer. Other scenes pair a bus ride with terminal sessions, a stop on the go with the tmux manager, a meeting with a Git diff, and waiting in line with saved servers. These are illustrated workflows, not live connection or model tests."
  },
  features: {
    metaTitle: "Features | Mobile SSH",
    metaDescription:
      "Connect to your servers with SSH, remote Git tools, SFTP, VNC, VPN clients and session managers.",
    eyebrow: "Feature list",
    h1: "Mobile SSH features",
    intro:
      "Connect to your servers with SSH, remote Git tools, SFTP, VNC, VPN clients and session managers. Use Gemma 4 on Android or Apple Intelligence on a supported iPhone. Both apps can also connect to a voice service running on your own SSH server.",
    groups: [
      {
        title: "Platforms",
        items: [
          "Android 8.0 or newer — Google Play availability depends on the release track; closed-test builds require opt-in",
          "iOS 16 or newer on iPhone and iPad — join the public beta on TestFlight",
          "Current Android and iOS versions share backup format 2 for inventory and settings; unsupported platform features do not become available by importing a backup",
          "This list follows the latest app source; availability varies by store and beta build, and experimental features are marked"
        ]
      },
      {
        title: "Connections",
        items: [
          "Password authentication and private key authentication",
          "Ed25519, ECDSA (P-256/384/521), and RSA private keys on Android; Ed25519 and ECDSA on iOS. Both platforms open passphrase-encrypted keys",
          "Saved server profiles with host, port, username, credential, private key, and optional tunnel specs — clone a profile to duplicate its settings into a new server",
          "Give a server a name and the list shows that instead of its address — the address returns whenever two rows would otherwise look alike",
          "Search saved servers by name, host, port, credential, or any of their alternate addresses",
          "Connect twice to the same machine under two saved rows and the app notices — it fingerprints the host key and offers to merge them into one multi-address server",
          "Search-first Add Session flow: pick a saved server from a dedicated search page and connect with one tap",
          "Multiple addresses per saved server for LAN/VPN roaming — dialed in order with the last working address tried first, and reconnection kicks in on network change",
          "Reusable credential records that can be selected from server setup",
          "A home screen built around resuming: the connections live right now, and the tmux sessions waiting on your servers — drawn from a stored snapshot, so they list with no network and each row is stamped with its age. On iOS the Recent list moved into the New connection sheet, where a tap prefills the form",
          "IPv6 end to end: bracketed literals with an optional port in the address fields, and bracketed IPv6 destinations in port-forward rules",
          "Login log for successful and failed attempts, recording the exact dialed address and, on failure, the reason",
          "Teleport proxy transport (experimental, Android): log in with username, password, and OTP or import a Teleport config or identity file, browse cluster nodes, then run terminals, SFTP, tmux, and plugins over the proxy tunnel",
          "Saved SSH jump hosts on both platforms, including ordered chains of up to eight expanded hops; each hop uses its own credentials and server identity checks",
          "Android SSH agent forwarding: opt in per server to let remote programs request signatures from saved keys, with optional approval before use; private keys stay on the phone",
          "Android FIDO2 security keys over USB or NFC: enroll or import OpenSSH security-key credentials, then respond to touch and PIN prompts"
        ]
      },
      {
        title: "Direct connections (Android)",
        items: [
          "Settings → General → Direct connections — Turn on the terminals you need and open one from Home. They’re off by default. Leaving a direct terminal or putting the app in the background disconnects it.",
          "USB serial and USB HID require a phone with USB host support.",
          "USB serial / UART (FTDI, CH340/CH341, CP210x, PL2303, CDC-ACM) — Select the port and match the baud rate, data bits, parity and stop bits to your device. The default is 115200 8N1. Allow USB access when prompted.",
          "Bluetooth serial (SPP) — Pair a Bluetooth Classic serial device in Bluetooth settings first.",
          "Telnet sends passwords and data without encryption. Use it only on a trusted network. Enter the host and port (default 23). Saved SSH credentials stay separate.",
          "Settings → General → USB HID — Show USB HID on the home screen to view and send device reports. USB security keys work independently."
        ]
      },
      {
        title: "Terminal",
        items: [
          "VT100/xterm-256color terminal behavior with 24-bit true color and italics — the shell is told TERM=xterm-256color and COLORTERM=truecolor",
          "Choose 1,000, 5,000, 10,000 or 50,000 scrollback lines, with 5,000 by default. On Android, SSH and direct terminals share a memory limit. When space runs low, they keep the newest lines. Changes apply to new panes.",
          "Find in the terminal — search the scrollback and visible screen and jump between matches (Android and iOS)",
          "Shell integration (OSC 133): step between prompts, select a whole command's output — the build error from 300 lines back, not just the last one — and get alerted when a long-running command finishes (Android and iOS)",
          "Inline images in the terminal via the Kitty graphics protocol, surviving pinch-zoom and re-wrap instead of vanishing (Android and iOS)",
          "Block, braille, and sextant mosaic glyphs drawn by the app itself, so chafa, timg, and ANSI art tile correctly on Android and iOS",
          "Touch sends mouse clicks to mouse-tracking terminal programs on both platforms, with optional dragging; iOS also offers a setting to place the cursor instead",
          "On iOS, swipe inside tmux to scroll a full-screen program that requests mouse input. At a shell prompt, a swipe opens tmux copy mode.",
          "On Android and iOS, the pane header shows the current working directory reported by tmux or by the shell via OSC 7.",
          "Extra key row of thirteen keys — ESC, TAB, CTRL, arrows, Home, End, PgUp, PgDn, keyboard toggle — that wraps to a second row rather than scrolling, folding any remainder into an overflow menu so no key is off-screen",
          "Customize the row on Android and iOS: add from a palette of about 45 presets including F1–F12, Ctrl combos, and symbols; remove, reorder, hide, define your own escape-sequence keys, and reset to defaults, with a live preview",
          "Tap-to-focus, optional tap-to-show-keyboard setting, copy and copy-all actions",
          "Pinch-to-zoom text sizing with remote terminal resize",
          "Double-tap pane fullscreen mode",
          "On Android in landscape, tap a server name to switch sessions or compare them side by side. Opening the keyboard gives the active terminal more room",
          "Long-press to select terminal text, then Copy, Paste, Share or Select all. Android keeps Copy and Paste visible in the selection toolbar without resizing panes; narrow screens use icons",
          "OSC 52 clipboard — copy text from a remote tmux or vim session straight to the phone clipboard (Android and iOS)",
          "Hardware keyboards and voice dictation on both platforms; iOS enables Dictation & suggestions by default, including autocorrection. Turn it off for direct terminal input",
          "External and Bluetooth keyboard support on Android and iOS, including arrows, function keys, and Ctrl/Alt chords",
          "Bracketed paste so multi-line clipboard content is not auto-executed",
          "Bundled Nerd Font renders powerline, starship, devicon, and Material Design icon glyphs on Android and iOS that the system font would otherwise show as empty boxes",
          "Wide CJK, emoji, and combining characters are measured and drawn correctly on Android and iOS, including grapheme clusters and zero-width joiners",
          "Configurable terminal font (system monospace, JetBrains Mono, or Source Code Pro) and ANSI color scheme (Solarized, Gruvbox, Dracula, Nord) on Android and iOS, applied live to open panes",
          "Adjust terminal text size in Settings or by pinching. On Android and in recent iOS betas, terminal colors follow the app theme by default. Solarized switches between light and dark palettes. Turn off Match terminal to app theme to keep a fixed palette.",
          "Connection throughput and stalled-link indicators help distinguish a busy remote command from an unresponsive connection; optional dimming and vibration",
          "Android enables Slow connection mode by default to reduce typing lag. Large outputs can take longer to display. Reconnect after changing this setting",
          "Settings control remote notifications, command-finished alerts and remote clipboard reads; these permissions are off by default",
          "Terminal games can opt into directional swipes that send arrow keys on Android and iOS; ordinary scrolling remains the default",
          "On Android, reorder or hide toolbar actions and add installed-plugin shortcuts in Top icons. Search and Remote desktop are hidden by default. On Android and in recent iOS betas, choose separately whether the toolbar and extra keys hide in full screen. By default the toolbar hides and the keys stay visible."
        ]
      },
      {
        title: "Sessions",
        items: [
          "Up to eight concurrent SSH sessions",
          "Grid layout for active sessions",
          "Background and screen-lock resilience: on Android a foreground service keeps shells and agents running after you swipe the app away; on iOS tmux auto-attach re-attaches your shell",
          "Keepalive and reconnect attempts with exponential backoff — up to ten tries, and failures against a network you have already left do not count toward the limit",
          "Switching Wi-Fi, cellular, or VPN re-dials at once rather than waiting out the dead route, and a session already in backoff retries the moment a usable network appears",
          "Unanswered keepalive probes detect a server that has stopped responding and trigger reconnects on Android and iOS",
          "Active Sessions entry point from the start screen; ongoing notification lists sessions — tap to open",
          "tmux command tracking and reattach hints, with per-server choices of Auto, Nothing, tmux, herdr or Zellij on Android and iOS; session identity is retained across tmux socket switches",
          "Agents report themselves through the terminal, so the app knows the agent, the tool it is running, and whether it is blocked on you — the pane turns amber, its header reads \"claude · needs you\", and a toolbar badge counts who is waiting",
          "Answer an agent's question with one tap from the Agents list; the reply goes over a separate channel, so it never types into what is on screen",
          "Agent integration runs on your server. Android Chat offers installation of Claude Code or Codex lifecycle hooks; iOS provides Install Agent Hook in Agent alerts settings",
          "Eternal Terminal (ET) transport for sessions that survive network drops, sleep, and IP changes, with optional automatic etserver setup over SSH",
          "Tmux manager: list and switch sessions, windows, and panes — attach, rename, create, split, zoom, or kill, with name/date sorting and a 🔔 for agents awaiting input",
          "Label a tmux session without renaming it. Android and iOS share searchable labels when connected to the same tmux socket.",
          "One multiplexer toolbar button opens the tmux, herdr and Zellij managers; Herdr supports pane previews, focus and replies, and Zellij supports live and exited sessions",
          "Search loaded tmux, herdr and Zellij sessions, sockets, windows/tabs and panes while keeping matching results in their parent context; unopened remote branches are not searched",
          "Android tmux cleanup removes leftover sockets from stopped servers and forgets saved sockets whose files are gone; sockets used by a listening tmux server are kept",
          "On Android and in the private iOS beta, a new SSH shell discards pending keystrokes and pastes. Refresh the session list before retrying an interrupted switch."
        ]
      },
      {
        title: "Files and tunnels",
        items: [
          "Dual-pane SFTP browser for local and remote files, with a transfer log that shows every transfer and scrolls",
          "On iOS, tap My Phone to choose a folder. Use Go to Folder… in the remote menu to enter a path. Pull down to refresh either pane",
          "Queue uploads and downloads and share files into Mobile SSH. Android uses the open terminal and can continue uploads after reconnecting; iOS Share Extension uploads target the last successfully connected server",
          "On Android, if opening an SFTP upload channel times out, the app retries once before writing any data",
          "Recursive folder upload and download between phone and remote host",
          "Remote rename, delete, create, edit, compress to .tar.gz, permissions (chmod/chown), and details flows",
          "Open a downloaded file in another app on both platforms — on iOS downloads also appear in the Files app under \"On My iPhone\"",
          "File Transfer remembers remote directories by host and tmux session on both platforms; iOS also remembers an external local folder chosen through Files",
          "Sort by name or date with per-host persistence, and jump back to recent remote paths",
          "File sizes in binary units, matching what ls -h shows in the terminal one tab away",
          "Local port forwarding saved with server profiles and brought up automatically on connect",
          "Follows the system light or dark theme across the app and file browser — choose System, Light, or Dark on Android and iOS",
          "Add, edit or remove local port forwards in a live session on Android and iOS; changes survive reconnects without rewriting the saved server profile",
          "iOS attachment uploads verify completion and file size before publishing the final filename or inserting its path, preserving existing files",
          "Android failed transfers offer Resume, Retry, Restart and Retry all, checking partial data before resuming. Pull down on a file list to refresh",
          "Android terminal uploads show progress, speed, waiting or stalled status and Stop in the header; sharing a file reuses the open terminal window"
        ]
      },
      {
        title: "Localization",
        items: [
          "Twenty app languages on both platforms: Arabic, Egyptian Arabic, Bengali, Chinese (Simplified and Traditional), English, French, German, Hindi, Indonesian, Japanese, Marathi, Nigerian Pidgin, Portuguese, Russian, Spanish, Tamil, Telugu, Turkish and Urdu",
          "Follows the system language by default, and Settings has a language picker if you want the app in something other than the phone's language"
        ]
      },
      {
        title: "Keys and backup",
        items: [
          "Generate new Ed25519 or ECDSA keys on the device (RSA too on Android), with an optional passphrase",
          "Android and iOS accept private key files up to 64 KiB. On iOS, selecting a larger file leaves the existing key intact",
          "Copy, share, or save a generated public key to add to the server's authorized_keys",
          "Full backups include servers, credentials, app settings, language, multiplexer sorting and VPN profiles on both platforms; Android does not preserve managed iOS VPN profiles when re-exporting a backup",
          "Use selected or inventory-only exports for a smaller scope; preview a full backup and choose Merge or Replace, with optional passphrase encryption",
          "Unencrypted backups contain passwords and private keys. SSH host trust, active sessions, system permissions and local folder grants are not portable; security-key credentials still need the physical key"
        ]
      },
      {
        title: "Security",
        items: [
          "Secure screen: on Android, block screenshots and screen recording and hide the app from the recents thumbnail; on iOS, blank the app-switcher preview and block screen recording and mirroring (a manual screenshot cannot be blocked on iOS) — an opt-in setting for when passwords, keys, or tokens are on screen",
          "Saved servers, credentials and keys are stored on the device, with no required cloud account or sync; see the privacy page for storage protections and their limits",
          "Optional usage analytics require explicit consent on Android and iOS; all features work without analytics, and events exclude servers, credentials, commands and file contents",
          "SSH host identities are verified before authentication. Both platforms automatically trust new raw host keys by default, offer a setting to require approval, and reject changed keys",
          "Both platforms import scoped OpenSSH host certificate authorities and host-key revocations. iOS supports Ed25519/ECDSA host certificates and an explicit certificate hostname for connecting by IP. SSH trust stays on each device and is excluded from backups"
        ]
      },
      {
        title: "Plugins",
        items: [
          "Browse, search, install and run catalog plugins. Android shows Update to when a newer compatible version is available from the original catalog, preserving plugin settings and data",
          "iOS checks plugin compatibility before installation or updates. VPN Setup cannot provision cloud servers on iOS",
          "Android plugin search matches every word across the name, description, category and short ID. You can also enter the exact full ID",
          "Plugins download on demand from a public catalog and are SHA-256 verified into app-private storage",
          "A plugin declares what it needs — SSH commands, a tunnel, storage — and the app refuses anything it did not ask for",
          "Review and approve server changes before they run. Android guided workflows show labelled review sections with raw details available, and can be paused and resumed",
          "Configure a custom or private catalog source, or install from a folder on your own server",
          "Android plugin updates do not downgrade versions and ask before granting additional access; unfinished workflows keep the plugin version that started them",
          "VPN Setup on compatible Android builds can create a cloud VM or use an existing public Ubuntu server, install wg-easy and import clients. Cloud credentials use protected native forms; setup changes require approval"
        ]
      },
      {
        title: "Remote desktops",
        items: [
          "VNC desktops through an SSH tunnel on Android and iOS, without exposing a VNC port to the public internet",
          "Touch pointer controls, hardware and on-screen keyboard input, clipboard exchange and desktop bell support",
          "Choose a remote screen-size preset or custom dimensions when the VNC server supports resizing; unsupported resize requests are reported",
          "iOS supports Mac Screen Sharing account authentication with desktop credentials separate from SSH, and uses your saved extra-key layout",
          "On Android, VNC resolution choices reflect available memory. Hidden desktops release their display buffers and rebuild them when you return"
        ]
      },
      {
        title: "VPN and proxy clients",
        items: [
          "Manage SSH VPN, SOCKS5 proxy, WireGuard, Shadowsocks and OpenVPN profiles from the home screen on Android and iOS",
          "SSH VPN carries TCP and DNS through a saved SSH server, with domain routing; other UDP assigned to SSH is blocked. WireGuard and OpenVPN use their own route configuration",
          "SOCKS5 serves apps configured to use the local proxy. Android can run it alongside another VPN; on iOS it stops when Mobile SSH enters the background",
          "Import WireGuard .conf files, supported Shadowsocks ss:// links, or self-contained OpenVPN .ovpn profiles with verified server certificates",
          "Android supports app selection; iOS per-app VPN requires device management. Android app selections cannot directly select iOS apps",
          "On Android, switch profiles or use the Mobile SSH VPN Quick Settings tile to stop or start the remembered VPN profile; the tile excludes SOCKS proxies",
          "Android allows one device VPN at a time; iOS allows one Mobile SSH VPN or proxy at a time. These clients do not provide always-on or lockdown guarantees; Tailscale uses its separate app"
        ]
      },
      {
        title: "Remote Git tools",
        items: [
          "Open lazygit in a separate SSH terminal on Android and iOS, using the current repository; iOS also accepts an explicit path. Git and lazygit must be installed on the server",
          "Optional delta diffs follow the terminal palette with supported lazygit versions; your original shell stays open",
          "Android can also open the separately installed Git plugin for diffs, history, whole-file staging, commits, fetch, fast-forward pull and push; repositories stay on the server"
        ]
      },
      {
        title: "In-app browser",
        items: [
          "Open forwarded HTTP or HTTPS services inside Mobile SSH on Android and iOS; HTTPS still requires a valid certificate",
          "Android In-App Browser is off by default: enable it under Settings → General. It adds terminal link actions, page search, bookmarks, history, desktop mode and per-site browser preferences"
        ]
      },
      {
        title: "Voice assistant (experimental, Android)",
        items: [
          "Off by default; enable it in Settings. Gemma 4 can run on the phone itself: download a model once from Hugging Face and speech stays on the device, with no voice server",
          "Ask about the server or the screen, open servers and sessions, hear a coding agent's reply, or dictate a prompt for it; commands beyond a short list of read-only checks need your yes",
          "Talk to Gemma without a terminal. When connected, find a tmux session or socket by part of its name, or ask Gemma to read the screen without typing into the terminal",
          "Spoken replies show controls to stop, continue, repeat or skip only when each action is available",
          "Or host voice on your own Linux SSH server, with Messages or Live conversation and the server assistant, Codex or Claude; terminal input and multiplexer changes require a separate opt-in",
          "Gemma requires a supported 64-bit phone and a separate model download of about 2.6–3.7 GB. Metered downloads need confirmation, and a Wi-Fi download pauses if it moves to a metered connection",
          "Continue a paused conversation from the Voice page, notification or headset Play. A pause caused by another app taking audio resumes when that audio ends",
          "Ask Gemma to read your draft, name the current tmux socket or read another session’s output without switching sessions",
          "If Voice holds back Enter, choose “Review and send” within one minute. Voice checks the agent, terminal and draft, then sends Enter without retyping the text",
          "Gemma unloads after five idle minutes, or one minute when Android needs memory. The next request reloads it automatically"
        ]
      },
      {
        "title": "Coding-agent Chat (Android)",
        "items": [
          "Open Chat for a Claude Code or Codex conversation already running on your server; follow the current tmux pane or search and select a conversation by title",
          "Formatted replies include copyable code, tables, task lists and links. Your prompts are highlighted with previous/next navigation",
          "Drag the scrollbar or tap a marker to revisit a prompt. Select and copy text from tables",
          "Chat and terminal input share a draft. Send prompts and attach files after installing the offered agent hooks; provider trust or reload may still be needed",
          "Chat installs a small helper on the server and needs Python 3.8 or newer. It never launches or restarts the coding agent",
          "Queue up to 16 prompts per pane while the agent works or waits for approval. Chat sends them in order to the original conversation",
          "Switching conversations or disconnecting pauses delivery. Before resuming, check the conversation and remove any prompt whose delivery is uncertain. Closing the pane or stopping the app clears the queue",
          "Opening Chat or Voice blocks late keyboard edits from reaching the terminal"
        ]
      },
      {
        "title": "Prompt templates (experimental, Android)",
        "items": [
          "Off by default: enable Settings → General → Prompt templates, then open Prompts on Home or a saved server’s menu",
          "Save a prompt, server, project folder, Claude Code or Codex and a time zone; schedule daily, weekdays, selected days or every 1–12 hours",
          "Runs are read-only and need Python 3.8 or newer, cron and a signed-in agent on the server. The app installs a helper and one crontab entry",
          "Sync templates and results over SSH, inspect output and status, or choose Run now, Pause and Remove from server. A downloaded Gemma model can draft or revise a prompt",
          "Templates are encrypted on the phone and excluded from backups. Turning the feature off does not stop server schedules; remove them from the server first"
        ]
      },
      {
        title: "Voice assistant (iOS)",
        items: [
          "Use the Mobile SSH voice service already running on your SSH server. The assistant can read the current terminal when sharing is on. It cannot type commands or switch servers.",
          "On supported devices with iOS 26 or later, Apple Intelligence can answer in your language after the model downloads. Stop a reply as it appears. Follow-up questions can use up to six completed exchanges.",
          "Ask offline assistant · Siri can open the assistant. The separate offline question action has no terminal access. Siri may process speech online.",
          "In private TestFlight builds, choose On this device → Show terminal output to select text or use Read aloud. This works without Apple Intelligence or a voice server. Reopen the assistant after an SSH reconnect."
        ]
      }
    ],
    security:
      "Security note: The current app stores saved server and credential records locally on the device (secrets live in the system Keychain on iOS). It does not provide cloud sync. Protect the device with a strong screen lock and avoid saving credentials on shared devices."
  },
  compare: {
    metaTitle: "Compare mobile SSH clients | Mobile SSH",
    metaDescription:
      "Compare Mobile SSH with Termius, ConnectBot, ServerBox, Blink Shell and Termux. Explore serial terminals and coding agents on mobile.",
    eyebrow: "Mobile SSH options",
    h1: "Compare mobile SSH clients",
    intro:
      "ConnectBot on Android and Blink Shell on iOS both support SSH and Mosh. ServerBox monitors servers, Termius lets teams share hosts, and Termux runs Linux tools on Android. See how each compares with Mobile SSH.",
    need: "Need",
    compareWith: "Compare Mobile SSH with",
    allApps: "All apps",
    rows: [
      {
        need: "Primary purpose",
        mobileSsh: "SSH, SFTP, VNC and tmux on Android and iOS. Android also offers coding-agent Chat and serial consoles.",
        termux: "Android terminal emulator and Linux environment with APT packages.",
        termius: "SSH, SFTP, Mosh and Telnet on mobile and desktop. Mosh requires a compatible server.",
        connectbot: "Open-source SSH and Mosh client for Android.",
        serverbox: "Server monitoring with SSH and Mosh terminals.",
        blink: "SSH, Mosh and local Unix tools on iPhone and iPad."
      },
      {
        need: "Setup style",
        mobileSsh: "Save a server and its credentials, optionally select jump hosts, then connect with server identity checks before authentication.",
        termux: "Install packages such as OpenSSH, configure shell tools, and work from a Linux-like command line.",
        termius: "Starter stores your connections in a free local vault. Pro adds sync across devices and Team adds a shared vault.",
        connectbot: "Save the host and verify its key.",
        serverbox: "Add a server over SSH or use ServerBox Monitor.",
        blink: "Save a host or run ssh directly."
      },
      {
        need: "Mobile terminal controls",
        mobileSsh: "Pinch to zoom or use an external keyboard. Android and recent iOS betas let you hide the toolbar and extra keys separately in full screen.",
        termux: "Powerful terminal environment; terminal behavior depends on installed tools and configuration.",
        termius: "Mobile keyboard add-on, gestures, tabs, autocomplete, snippets, and polished terminal UX.",
        connectbot: "Keep Ctrl, Esc and arrows visible.",
        serverbox: "Double-tap a modifier to lock it. Adjust the scrollback limit.",
        blink: "Remap keys and customize keyboard shortcuts."
      },
      {
        need: "File transfer",
        mobileSsh: "Dual-pane SFTP, tmux-aware folder history, remote file sharing and incoming shared files on both platforms; iOS can remember an external Files folder.",
        termux: "Use command-line tools such as scp, sftp, rsync, or installed file utilities.",
        termius: "Built-in SFTP and host/key management features.",
        connectbot: "Send and receive files over SSH with ZMODEM.",
        serverbox: "Paste an image to upload it and insert its path, or browse files over SFTP.",
        blink: "Use SFTP in the Files app or run scp."
      },
      {
        need: "Multi-session work",
        mobileSsh: "Up to eight panes. Android supports side-by-side comparison in landscape. After SSH reconnects, Android and private iOS betas discard unsent keystrokes.",
        termux: "Use terminal multiplexers such as tmux inside Termux or remote shells.",
        termius: "Tabs and split-view style workflows, depending on platform and plan.",
        connectbot: "Switch between open terminals.",
        serverbox: "Split panes and send input to several at once.",
        blink: "Use tabs and multiple windows on iPad."
      },
      {
        need: "Data model",
        mobileSsh: "Profiles and credentials stay on the device. Both apps can back up settings and VPN profiles. SSH host trust stays local.",
        termux: "Local Linux-like filesystem and packages inside the Termux app environment.",
        termius: "Encrypted vaults for hosts, keys, snippets, forwarding rules, known hosts, and team sharing.",
        connectbot: "Android backups can include locally stored host settings.",
        serverbox: "Encrypted backups and sync via WebDAV or iCloud.",
        blink: "Optional iCloud sync for saved hosts."
      },
      {
        need: "Best fit",
        mobileSsh: "You want a simple app on Android or iOS for connecting to servers, transferring files, and keeping sessions alive.",
        termux: "You want a full command-line environment on Android and are comfortable installing/configuring packages.",
        termius: "You want cross-device sync, polished productivity features, vaults, and collaboration.",
        connectbot: "Quick server checks and SSH tunnels on Android.",
        serverbox: "Track resource usage and manage containers.",
        blink: "Code on an iPad with an external keyboard."
      }
    ],
    cards: [
      {
        title: "Choose Mobile SSH when",
        body: "You want direct SSH access from your phone or tablet — Android or iOS — without setting up a full Linux environment or a cloud-synced account model. It is especially suited to saved servers, SFTP, tmux sessions, and quick local tunnel workflows."
      },
      {
        title: "Choose Termux when",
        body: "You need package management, shells, compilers, scripting, rsync, curl, Git, Python, Node.js, or other Linux-style tools directly on the Android device."
      },
      {
        title: "Choose Termius when",
        body: "You want a commercial, cross-platform SSH workspace with encrypted vault sync, team sharing, keychain management, snippets, and a consistent app on multiple devices."
      }
    ],
    alternativesHeading: "Which terminal fits your workflow?",
    hardwareHeading: "Serial terminals for Android",
    alternatives: {
      connectbot: "For Android SSH sessions that need to survive network changes, ConnectBot offers Mosh. Mobile SSH offers Eternal Terminal. Each needs its own server software.",
      serverbox: "ServerBox combines monitoring, Docker and tmux pane controls. Mobile SSH shares searchable session labels between Android and recent iOS betas when both use the same tmux socket.",
      blink: "Blink Shell syncs SFTP locations with Files on iPhone and iPad. In recent Mobile SSH betas, pull down on either SFTP pane to refresh just that side.",
      serialUsb: "For a microcontroller connected by USB, Serial USB Terminal offers a line-based console. Mobile SSH also handles USB/UART on Android, with configurable baud rate, parity and stop bits.",
      serialBluetooth: "Mobile SSH connects to paired Bluetooth Classic SPP devices on Android. For a BLE UART, check whether Serial Bluetooth Terminal supports your adapter."
    },
    sources: "Sources",
    yes: "Yes",
    no: "No",
    featureHeading: "Feature by feature",
    featureRows: [
      { category: "Connection", feature: "Runs on Android and iOS",             mobile: "yes",    termux: "Android only", termius: "yes", connectbot: "Android only", serverbox: "yes", blink: "iOS / iPadOS" },
      { category: "Connection", feature: "Saved server profiles",               mobile: "yes",    termux: "via ssh config", termius: "yes", connectbot: "yes", serverbox: "yes", blink: "yes" },
      { category: "Connection", feature: "Search saved servers",                mobile: "yes",    termux: "no",           termius: "yes", connectbot: "yes", serverbox: "yes", blink: "Not documented" },
      { category: "Connection", feature: "Server folders / groups",             mobile: "yes",    termux: "no",           termius: "yes", connectbot: "Not documented", serverbox: "Tags", blink: "Not documented" },
      { category: "Connection", feature: "Search-first Add Session picker",     mobile: "Android", termux: "no",          termius: "no", connectbot: "Not documented", serverbox: "yes", blink: "Not documented" },
      { category: "Connection", feature: "Multiple addresses per server (LAN/VPN roaming)", mobile: "yes", termux: "no",     termius: "no", connectbot: "Not documented", serverbox: "yes", blink: "Not documented" },
      { category: "Connection", feature: "Reusable credential records",         mobile: "yes",    termux: "no",           termius: "yes", connectbot: "SSH keys", serverbox: "yes", blink: "SSH keys" },
      { category: "Connection", feature: "Home screen lists what to resume",    mobile: "yes",    termux: "no",           termius: "partial", connectbot: "partial", serverbox: "Workspaces", blink: "Not documented" },
      { category: "Connection", feature: "Offline tmux session list (no connection needed)", mobile: "yes", termux: "no",  termius: "no", connectbot: "Not documented", serverbox: "Not documented", blink: "Not documented" },
      { category: "Connection", feature: "Named servers shown instead of the address", mobile: "yes", termux: "via ssh config",       termius: "yes", connectbot: "yes", serverbox: "yes", blink: "yes" },
      { category: "Connection", feature: "Login log",                           mobile: "yes",    termux: "no",           termius: "Pro", connectbot: "Not documented", serverbox: "yes", blink: "Not documented" },
      { category: "Connection", feature: "Teleport proxy transport (experimental)", mobile: "Android", termux: "no",      termius: "no", connectbot: "Not documented", serverbox: "Not documented", blink: "Not documented" },
      { category: "Connection", feature: "IPv6 hosts and forward destinations", mobile: "yes",    termux: "yes",          termius: "partial", connectbot: "partial", serverbox: "Not documented", blink: "Not documented" },
      { category: "Connection", feature: "Serial terminal", mobile: "Android · USB/UART", termux: "termux-usb + additional tools", termius: "Android", connectbot: "Not documented", serverbox: "Proxmox VE / libvirt", blink: "Not documented" },
      { category: "Connection", feature: "Bluetooth Classic serial (paired devices, SPP)", mobile: "Android", termux: "Not documented", termius: "Not documented", connectbot: "Not documented", serverbox: "Not documented", blink: "Not documented" },
      { category: "Connection", feature: "Telnet (unencrypted)", mobile: "Android", termux: "BusyBox", termius: "yes", connectbot: "yes", serverbox: "Not documented", blink: "Not documented" },
      { category: "Connection", feature: "USB HID reports in hex", mobile: "Android", termux: "termux-usb + additional tools", termius: "Not documented", connectbot: "Not documented", serverbox: "Not documented", blink: "Not documented" },
      { category: "Connection", feature: "Options for slow connections", mobile: "Slow connection mode (on by default on Android)", termux: "ssh -C / Mosh", termius: "Mosh", connectbot: "Mosh", serverbox: "Mosh", blink: "Mosh" },
      { category: "Terminal",   feature: "SSH terminal",                        mobile: "yes",    termux: "via OpenSSH",  termius: "yes", connectbot: "yes", serverbox: "yes", blink: "yes" },
      { category: "Terminal",   feature: "xterm-256color emulation",            mobile: "yes",    termux: "yes",          termius: "yes", connectbot: "yes", serverbox: "xterm_plus", blink: "yes" },
      { category: "Terminal",   feature: "Configurable scrollback (1k–50k lines)", mobile: "configurable · Shared memory limit on Android", termux: "configurable", termius: "partial", connectbot: "configurable", serverbox: "configurable", blink: "Not documented" },
      { category: "Terminal", feature: "Read terminal output aloud", mobile: "Gemma (Android) · private iOS beta", termux: "termux-tts-speak", termius: "Not documented", connectbot: "Not documented", serverbox: "Screen reader", blink: "Not documented" },
      { category: "Terminal",   feature: "In-terminal search (scrollback)",    mobile: "yes",    termux: "no",           termius: "no", connectbot: "partial", serverbox: "Not documented", blink: "Not documented" },
      { category: "Terminal",   feature: "Extra key row (ESC/TAB/CTRL/…)",      mobile: "yes",    termux: "yes",          termius: "yes", connectbot: "yes", serverbox: "yes", blink: "yes" },
      { category: "Terminal",   feature: "Pinch-to-zoom text sizing",           mobile: "yes",    termux: "yes",          termius: "yes", connectbot: "yes", serverbox: "Not documented", blink: "yes" },
      { category: "Terminal",   feature: "Double-tap pane to fullscreen",       mobile: "yes",    termux: "no",           termius: "no", connectbot: "Not documented", serverbox: "partial", blink: "Not documented" },
      { category: "Terminal",   feature: "Tappable URLs in terminal output",    mobile: "yes",    termux: "partial",      termius: "yes", connectbot: "yes", serverbox: "Not documented", blink: "partial" },
      { category: "Terminal",   feature: "Text selection: copy / share / select all", mobile: "yes", termux: "yes",      termius: "yes", connectbot: "partial", serverbox: "partial", blink: "partial" },
      { category: "Terminal",   feature: "Hardware / Bluetooth keyboard support", mobile: "yes",   termux: "yes",         termius: "yes", connectbot: "yes", serverbox: "yes", blink: "yes" },
      { category: "Terminal",   feature: "Shell integration (OSC 133)",          mobile: "yes",    termux: "no",           termius: "no", connectbot: "Not documented", serverbox: "yes", blink: "Not documented" },
      { category: "Terminal",   feature: "Inline images (Kitty graphics)",       mobile: "yes",    termux: "no",           termius: "no", connectbot: "yes", serverbox: "Not documented", blink: "Not documented" },
      { category: "Terminal",   feature: "App-drawn mosaic glyphs (chafa, ANSI art)", mobile: "yes", termux: "font-dependent", termius: "no", connectbot: "Not documented", serverbox: "Not documented", blink: "Not documented" },
      { category: "Terminal",   feature: "Tap acts as a click in mouse-mode TUIs", mobile: "yes", termux: "yes",       termius: "no", connectbot: "partial", serverbox: "Not documented", blink: "partial" },
      { category: "Terminal",   feature: "Nerd Font / powerline glyph rendering", mobile: "yes",     termux: "configurable", termius: "partial", connectbot: "configurable", serverbox: "configurable", blink: "configurable" },
      { category: "Sessions",   feature: "Multiple concurrent SSH sessions",    mobile: "up to 8", termux: "yes",    termius: "yes", connectbot: "yes", serverbox: "yes", blink: "yes" },
      { category: "Sessions",   feature: "Grid pane layout",                    mobile: "yes",    termux: "via tmux",     termius: "Tabs and split view", connectbot: "Not documented", serverbox: "yes", blink: "iPadOS Split View" },
      { category: "Sessions",   feature: "tmux-aware scrolling",               mobile: "yes",    termux: "yes",          termius: "no", connectbot: "Not documented", serverbox: "partial", blink: "tmux (mouse on)" },
      { category: "Sessions",   feature: "tmux reattach hints on reconnect",   mobile: "yes",    termux: "no",           termius: "no", connectbot: "Not documented", serverbox: "Auto-attach", blink: "tmux attach" },
      { category: "Sessions",   feature: "Agent alerts (Claude Code / Codex)", mobile: "yes",    termux: "no",           termius: "no", connectbot: "Not documented", serverbox: "OSC 7501", blink: "Not documented" },
      { category: "Sessions", feature: "Queue follow-ups in Chat for Claude Code or Codex", mobile: "Android · 16 per pane", termux: "Not documented", termius: "Not documented", connectbot: "Not documented", serverbox: "Not documented", blink: "Not documented" },
      { category: "Sessions",   feature: "Ongoing notification with session list", mobile: "Android", termux: "partial", termius: "no", connectbot: "Android", serverbox: "Android", blink: "Not documented" },
      { category: "Sessions",   feature: "Foreground service & wake lock",     mobile: "Android", termux: "yes",         termius: "partial", connectbot: "Android", serverbox: "Android", blink: "Not documented" },
      { category: "Sessions",   feature: "Auto-reconnect with backoff",        mobile: "yes",    termux: "via autossh",  termius: "yes", connectbot: "Auto-reconnect", serverbox: "Auto-reconnect", blink: "Not documented" },
      { category: "Files",      feature: "Built-in SFTP file transfer UI",     mobile: "yes",    termux: "no",           termius: "yes", connectbot: "Z-Modem (no SFTP)", serverbox: "yes", blink: "Files.app" },
      { category: "Files",      feature: "Dual-pane local + remote browser",   mobile: "yes",    termux: "no",           termius: "yes", connectbot: "Not documented", serverbox: "partial", blink: "Not documented" },
      { category: "Files",      feature: "Upload / download queue",            mobile: "yes",    termux: "no",           termius: "yes", connectbot: "Not documented", serverbox: "partial", blink: "Files.app" },
      { category: "Files",      feature: "Remote rename / delete / create",    mobile: "yes",    termux: "sftp",           termius: "yes", connectbot: "via CLI", serverbox: "yes", blink: "Files.app" },
      { category: "Files",      feature: "Remote file permissions view",       mobile: "yes",    termux: "sftp (ls -l)",           termius: "Not documented", connectbot: "via CLI", serverbox: "yes", blink: "via CLI" },
      { category: "Files",      feature: "Sort by name or date per host",      mobile: "yes",    termux: "no",           termius: "partial", connectbot: "Not documented", serverbox: "Not documented", blink: "Not documented" },
      { category: "Tunnels",    feature: "Local port forwarding",              mobile: "yes",    termux: "via CLI",      termius: "yes", connectbot: "yes", serverbox: "yes", blink: "yes" },
      { category: "Tunnels",    feature: "Saved tunnels with server profile",  mobile: "yes",    termux: "via ssh config", termius: "yes", connectbot: "yes", serverbox: "yes", blink: "LocalForward" },
      { category: "Tunnels",    feature: "Runtime add / remove tunnels",       mobile: "yes",     termux: "OpenSSH (ssh -O)",           termius: "yes", connectbot: "yes", serverbox: "Not documented", blink: "ControlMaster" },
      { category: "Keys",       feature: "Password authentication",            mobile: "yes",    termux: "yes",          termius: "yes", connectbot: "yes", serverbox: "yes", blink: "yes" },
      { category: "Keys",       feature: "Private key authentication",         mobile: "yes",    termux: "yes",          termius: "yes", connectbot: "yes", serverbox: "yes", blink: "yes" },
      { category: "Keys",       feature: "On-device key generation",           mobile: "yes",    termux: "via ssh-keygen", termius: "yes", connectbot: "yes", serverbox: "yes", blink: "yes" },
      { category: "Keys",       feature: "Share / save generated public key",  mobile: "yes",    termux: "yes",          termius: "yes", connectbot: "yes", serverbox: "Not documented", blink: "ssh-copy-id" },
      { category: "Backup",     feature: "Export / import server backup",      mobile: "yes",    termux: "via termux-backup", termius: "Pro cloud vault", connectbot: "JSON", serverbox: "yes", blink: "iCloud (Optional sync)" },
      { category: "Backup",     feature: "Encrypted local backup file",        mobile: "yes",    termux: "no",           termius: "no", connectbot: "Not documented", serverbox: "yes", blink: "Not documented" },
      { category: "Backup",     feature: "No account required",               mobile: "yes",    termux: "yes",          termius: "partial", connectbot: "yes", serverbox: "yes", blink: "yes" },
      { category: "Privacy & cost", feature: "Free SSH, SFTP and local port forwarding",                 mobile: "yes",    termux: "OpenSSH",          termius: "Starter", connectbot: "SSH + Tunnels", serverbox: "yes", blink: "Free trial" },
      { category: "Privacy & cost", feature: "No ads",                         mobile: "yes",    termux: "yes",          termius: "yes", connectbot: "yes", serverbox: "yes", blink: "Not documented" },
      { category: "Privacy & cost", feature: "Analytics opt-out",              mobile: "yes", termux: "no analytics", termius: "partial", connectbot: "GitHub · no analytics", serverbox: "yes", blink: "Not documented" },
      { category: "Privacy & cost", feature: "Local-only data (no cloud sync)", mobile: "yes",  termux: "yes",          termius: "Starter", connectbot: "Backup (Android)", serverbox: "Optional sync", blink: "Optional sync" },
      { category: "Privacy & cost", feature: "Secure screen (block screen capture)", mobile: "Android · iOS (recording and mirroring)",  termux: "no",         termius: "no", connectbot: "Not documented", serverbox: "Not documented", blink: "Not documented" },
      { category: "Sessions",   feature: "Eternal Terminal (resilient sessions)", mobile: "yes", termux: "via CLI",   termius: "no", connectbot: "Not documented", serverbox: "Not documented", blink: "Not documented" },
      { category: "Sessions",   feature: "Auto-install etserver over SSH",     mobile: "yes",    termux: "no",           termius: "no", connectbot: "Not documented", serverbox: "Not documented", blink: "Not documented" },
      { category: "Sessions",   feature: "tmux session manager",               mobile: "yes",    termux: "via CLI",      termius: "no", connectbot: "via CLI", serverbox: "yes", blink: "via CLI" },
      { category: "Sessions", feature: "Searchable tmux session labels", mobile: "Android · iOS (TestFlight)", termux: "Not documented", termius: "Not documented", connectbot: "Not documented", serverbox: "Not documented", blink: "Not documented" },
      { category: "Sessions",   feature: "herdr and Zellij session managers",  mobile: "yes",     termux: "via CLI",     termius: "no", connectbot: "via CLI", serverbox: "via CLI", blink: "via CLI" },
      { category: "Sessions",   feature: "One-tap replies to a blocked agent", mobile: "yes",    termux: "no",           termius: "no", connectbot: "Not documented", serverbox: "Not documented", blink: "Not documented" },
      { category: "Plugins",    feature: "Plugin support",                     mobile: "yes",    termux: "via packages", termius: "no", connectbot: "Not documented", serverbox: "yes", blink: "Not documented" },
      { category: "Plugins",    feature: "Install-on-demand plugin catalog",   mobile: "yes",    termux: "no",           termius: "no", connectbot: "Not documented", serverbox: "yes", blink: "Not documented" }
    ],
    agentAppsHeading: "Mobile SSH vs AI coding-agent apps",
    agentAppsIntro:
      "Mobile SSH connects directly over SSH. Android and iOS share tmux session labels when they use the same server and socket. In Android Chat, queue follow-ups while Claude Code or Codex works or waits for approval. Chat sends them in order to the original conversation and pauses the queue if you switch conversations or disconnect.",
    agentAppsRows: [
      { feature: "Agent chat or live transcript", mobile: "Android · Claude Code, Codex", cursor: "yes", copilot: "yes", chatgpt: "yes", claude: "yes", onepilot: "yes", happy: "yes", moshi: "Pro", orca: "yes", t3code: "yes", paseo: "yes" },
      { feature: "Queue follow-ups while an agent is busy", mobile: "Android · 16 per pane", cursor: "Grok Build TUI", copilot: "Copilot CLI", chatgpt: "Codex Remote", claude: "claude.ai/code", onepilot: "Not documented", happy: "Happy Agent", moshi: "Cursor CLI · Pro", orca: "Chat", t3code: "yes", paseo: "yes" },
      { feature: "Supports multiple coding agents", mobile: "yes", cursor: "Grok Build", copilot: "Copilot, Claude, Codex", chatgpt: "Codex only", claude: "Claude Code only", onepilot: "yes", happy: "Claude Code, Codex, Gemini, Grok + ACP", moshi: "yes", orca: "yes", t3code: "Supported providers", paseo: "Supported providers + ACP" },
      { feature: "Runs on your own machine (not a vendor cloud)", mobile: "yes", cursor: "Grok Build TUI", copilot: "Copilot CLI", chatgpt: "Codex Remote", claude: "Remote Control", onepilot: "yes", happy: "yes", moshi: "yes", orca: "yes", t3code: "yes", paseo: "yes" },
      { feature: "Direct SSH — no cloud relay", mobile: "yes", cursor: "no", copilot: "no", chatgpt: "no", claude: "no", onepilot: "yes", happy: "no", moshi: "yes", orca: "no", t3code: "Desktop only", paseo: "Desktop/CLI only" },
      { feature: "General SSH terminal (run any command)", mobile: "yes", cursor: "no", copilot: "no", chatgpt: "no", claude: "no", onepilot: "yes", happy: "no", moshi: "yes", orca: "Paired desktop terminal", t3code: "Paired host terminal", paseo: "Terminal via daemon" },
      { feature: "SFTP file transfer", mobile: "yes", cursor: "no", copilot: "no", chatgpt: "no", claude: "no", onepilot: "Not documented", happy: "no", moshi: "Conflicting docs", orca: "Desktop only", t3code: "Not documented", paseo: "Not documented" },
      { feature: "Local port forwarding", mobile: "yes", cursor: "Not documented", copilot: "Not documented", chatgpt: "no", claude: "no", onepilot: "yes", happy: "no", moshi: "Dev previews (Pro)", orca: "Desktop only", t3code: "Desktop only", paseo: "HTTP service previews" },
      { feature: "tmux session manager", mobile: "yes", cursor: "Not documented", copilot: "Not documented", chatgpt: "no", claude: "no", onepilot: "Not documented", happy: "no", moshi: "Pro", orca: "Not documented", t3code: "Not documented", paseo: "Not documented" },
      { feature: "Works with an agent you installed yourself", mobile: "yes", cursor: "Grok Build", copilot: "Copilot CLI", chatgpt: "Codex", claude: "Claude Code", onepilot: "yes", happy: "yes", moshi: "yes", orca: "yes", t3code: "yes", paseo: "yes" },
      { feature: "Agent alerts (when a connected agent needs input)", mobile: "yes", cursor: "yes", copilot: "Not documented", chatgpt: "yes", claude: "yes", onepilot: "yes", happy: "yes", moshi: "yes", orca: "yes", t3code: "T3 Connect account", paseo: "yes" },
      { feature: "One-tap approve/deny of agent prompts", mobile: "yes", cursor: "Allow once (TUI)", copilot: "Copilot CLI", chatgpt: "yes", claude: "yes", onepilot: "Claude Code", happy: "yes", moshi: "Pro after trial", orca: "Supported agents", t3code: "yes", paseo: "Supported agents" },
      { feature: "Zero server or SSH setup", mobile: "no", cursor: "Cloud Agents", copilot: "yes", chatgpt: "Codex Cloud", claude: "claude.ai/code", onepilot: "no", happy: "Desktop pairing", moshi: "no", orca: "Desktop pairing", t3code: "Server + pairing", paseo: "Daemon + pairing" },
      { feature: "Android and iOS", mobile: "yes", cursor: "yes", copilot: "yes", chatgpt: "yes", claude: "yes", onepilot: "iOS only", happy: "yes", moshi: "yes", orca: "yes", t3code: "yes", paseo: "yes" },
      { feature: "No account required", mobile: "yes", cursor: "no", copilot: "no", chatgpt: "no", claude: "no", onepilot: "yes", happy: "yes", moshi: "yes", orca: "LAN/Tailscale; Relay needs an account", t3code: "LAN/Tailscale; T3 Connect needs an account", paseo: "yes" },
      { feature: "No Pro paywall (all features free)", mobile: "yes", cursor: "no", copilot: "Copilot Free · Chat", chatgpt: "free tier", claude: "no", onepilot: "no", happy: "free tier", moshi: "no", orca: "yes", t3code: "free tier", paseo: "yes" },
      { feature: "Open source", mobile: "Apache 2.0", cursor: "no", copilot: "no", chatgpt: "no", claude: "no", onepilot: "no", happy: "MIT", moshi: "no", orca: "MIT", t3code: "MIT", paseo: "Apache 2.0" }
    ],
    agentAppsNote:
      "Chat requires Python 3.8 or later on the server. Sending messages or files also requires agent hooks. Happy, Orca, T3 Code and Paseo connect to companion software. ChatGPT (Codex Remote) and Claude (Remote Control) can each control their own agent running on your computer.",
    agentAppsSourcesNote: "Grok Build (Cursor) requires a plan with Cloud Agents. Remote Control can run tools on your computer. GitHub Mobile lets you approve requests from a local Copilot CLI session. Paid Copilot plans support cloud tasks, self-hosted GitHub Actions runners and previews of Claude and Codex, subject to organization policies. Moshi lists SFTP on Google Play and documents SCP for uploads. Agent providers may charge separately. Checked 2026-12-31.",
  },
  privacy: {
    metaTitle: "Privacy Policy | Mobile SSH",
    metaDescription:
      "How Mobile SSH handles saved data, server identities, backups, SSH and VPN traffic, files, voice, prompt templates, analytics and permissions on Android and iOS.",
    eyebrow: "Privacy",
    h1: "Privacy Policy",
    intro:
      "Mobile SSH stores its configuration on your device and connects to the servers and services you choose. It requires no Mobile SSH account or cloud sync. Optional VPN clients on Android and iOS also route selected device traffic through your configured servers. On Android, the experimental voice assistant can run a speech model on your phone, and experimental prompt templates can run on your own servers on a schedule; both stay off until you turn them on.",
    sections: [
      {
        heading: "Information stored on your device",
        body: "Saved data includes server profiles, credentials, private keys, host identities, jump hosts, tunnel rules, session snapshots, login history, file paths, folder-access grants and app settings. Both platforms store VPN/proxy configurations and their secrets. iOS secrets use Keychain. Android encrypts inventory with a Keystore-backed key, but can save it in plain text if encryption is unavailable; WireGuard, Shadowsocks and OpenVPN profile storage requires encryption. Android cloud backup is disabled. Optional debug logs are stored locally. Android also stores prompt templates and editor drafts (encrypted), recent coding-agent Chat pages and prompt-run results (kept for up to 30 days, excluded from backups), in-app browser bookmarks and history, cloud credentials you ask VPN Setup to remember (Keystore-encrypted, never given to plugins), and any speech model you download."
      },
      {
        heading: "Information sent over the network",
        body: "SSH authentication goes to your configured servers and jump hosts after their identity checks. Terminal, SFTP, VNC and forwarded traffic goes to the endpoints you choose. Plugin catalogs and downloads contact their configured sources. VPN and proxy profiles on Android and iOS can send other apps' traffic and DNS through your SSH, WireGuard, Shadowsocks or OpenVPN servers, according to the selected routes. This traffic is not sent to Mobile SSH analytics or cloud storage. When you tap Download for an on-device speech model, the app fetches the file from Hugging Face; Hugging Face receives an ordinary download request, not your voice, servers or credentials. With the optional VPN Setup plugin, the app uses the cloud credentials you enter to send requests that create, check or delete servers directly from the phone to the cloud provider you select."
      },
      { heading: "Direct connections (Android)", body: "Telnet sends passwords and data without encryption. Use it only on a trusted network. Saved SSH credentials stay separate." },
      { heading: "Voice assistant on Android (experimental)", body: "The voice assistant is experimental and off by default; it does nothing until you enable it in Settings. The microphone records only while a conversation you started is active, while you hold a microphone button, or while you record a voice profile; Android shows a notification while a conversation can listen. With Gemma on this phone, speech is recognized and answered on the device: audio and transcripts are not sent to Mobile SSH, to a voice server or to Google. Commands Gemma proposes run only on the server the conversation controls and only after you confirm them, except a short list of read-only checks. A prompt you dictate for Claude Code or Codex is typed into that agent on your server only after you confirm it or tap Send; the agent then handles it like a prompt typed in its terminal and sends it to its provider under your account. Replies are spoken by text-to-speech voices installed on your phone; if one is missing, the app can ask your phone's speech engine to download it. With a voice server you run, audio, transcripts and replies go to that server: over your SSH connection when the app set it up on one of your saved servers, or over an encrypted (wss) connection when you enter a custom voice server address. That server may send them to speech or AI providers you configured there, under their terms. If you use ElevenLabs speech, the phone uses the API key saved in the ElevenLabs plugin to get a single-use token from ElevenLabs and passes only that token to your voice server, which sends reply text to ElevenLabs to be spoken. Android speech recognition and keyboard voice typing are handled by your phone's speech provider, which may use online services. A voice profile for voice matching is sent only to your voice server and stored there. Voice audio is never sent to analytics; debug recordings include it only if you separately turn that on." },
      { heading: "Prompt templates on Android (experimental)", body: "Prompt templates are an experimental feature that stays off until you turn it on in Settings. Templates are stored encrypted on the phone and are not included in backups. When a saved server has templates, the app installs a small helper in your home folder on that server and adds one marked line to your user crontab, which runs the helper every minute. The helper keeps copies of the templates and their run results on the server and runs them with the Claude Code or Codex command-line tool already installed and signed in there; that tool sends the prompt and the files it reads to its provider under your account and that provider's terms. Runs are read-only. The phone syncs templates and reads results over SSH when you connect, and keeps results encrypted for up to 30 days. Writing or revising a template with Gemma happens on the phone. Remove from server deletes the helper and its crontab line, and can also delete the templates and run history kept on the server. Mobile SSH does not receive your templates, prompts or results." },
      { heading: "Coding-agent Chat on Android", body: "To show Claude Code or Codex conversations, the app uploads a small helper to your server and reads the agents' session files there over SSH. The helper may cache conversation pages in your home folder, and the phone keeps recent pages in private app storage for up to 30 days, excluded from backups. If you install agent hooks, the helper adds Mobile SSH entries to the agents' hook settings on that server. Text you send from Chat is delivered to that agent on your server, which handles it like a prompt typed in its terminal. Queued messages stay in the pane’s memory until sent or removed. Closing the pane clears its queue." },
      { heading: "Cloud VPN setup on Android", body: "The optional VPN Setup plugin creates a WireGuard server in a cloud account you own. The credentials you enter are used by the app itself to sign requests to that provider only; plugins do not receive them. If you choose to remember them, they are stored with Android Keystore encryption on this device. The server, its configuration and any charges belong to your cloud account until you delete them. An exported client configuration or QR code contains a private key." },
      {
        heading: "File transfer and storage access",
        body: "File transfer uses folders and files you select, without broad storage permission. Android retains access to the folder you grant. iOS can use the app's folder or remember a folder chosen in Files, and imports documents, photos and shared files through system interfaces. A selected file provider may store data in its own cloud service. Opening or sharing a file sends it to the app or destination you choose."
      },
      {
        heading: "Logs and troubleshooting",
        body: "Login attempts are recorded locally as you connect. Debug recording is optional: Android's recorder warns that terminal diagnostics include every key you type, including passwords, and exports an archive. iOS debug logs record connection addresses, failures, reconnects, network changes and tmux diagnostics. Review logs before sharing them; they can reveal server details and, on Android, typed secrets."
      },
      { heading: "Usage analytics", body: "Android and iOS require your explicit consent on each device. Backups cannot grant consent. When enabled, Mobile SSH on Android sends Aptabase feature interactions (including VPN/proxy use and terminal multiplexer type), connection diagnostics, app/OS versions, device model, language and a temporary session ID over HTTPS to improve the app. iOS sends similar device and session details for app launches, connections, key generation, multiplexer changes and remote desktops. It excludes VPN activity. Aptabase processes the request IP address and User-Agent to derive country/region and a daily pseudonymous identifier. It does not store the original IP address or User-Agent with analytics. Events exclude browsing traffic, DNS queries, server addresses, usernames, credentials, commands, file contents, voice audio, transcripts, prompts and templates. All features work without analytics. Turning analytics off in Settings stops collection, clears pending events and attempts to cancel active requests. Data already received by Aptabase remains. See [Aptabase's data processing agreement](https://aptabase.com/legal/dpa)." },
      { heading: "Backups you export", body: "Full backups on Android and iOS include inventory, app settings and saved VPN and proxy profiles, including their secrets. A passphrase encrypts the file; without one, it contains passwords and private keys in plain text. You choose where it is saved or shared. SSH host trust, active sessions and system folder grants are excluded. Import previews show which sections and security preferences will be applied. Prompt templates, downloaded speech models, voice host settings, VPN Setup credentials and cached Chat or run history are not included. Android backups leave slow connection mode and USB HID settings on the original device." },
      { heading: "VPN routing on Android", body: "Device VPN routing requires Android's consent and continues until stopped or ended by the system. Only one device VPN can run at a time; a local SOCKS proxy can coexist with another VPN. SSH routing carries TCP and DNS, while other UDP assigned to SSH is blocked. Stopping, switching or terminating the app ends the old VPN's protection; Mobile SSH does not provide always-on or lockdown guarantees." },
      { heading: "Voice assistant (iOS)", body: "Local mode keeps dictation and replies on your device. Server mode sends messages over SSH to your voice service. Sharing visible terminal output is on by default. Turn it off before displaying sensitive information. Siri can open the assistant. The separate offline question action has no terminal access. Siri may process speech online." }
    ],
    permissionsHeading: "Permissions",
    permissions: [
      { label: "Internet", body: "used for your SSH, file-transfer, desktop, VPN and plugin connections, and enabled analytics." },
      { label: "Wake lock and Wi-Fi lock", body: "used on Android to keep active SSH sessions alive while the device sleeps." },
      { label: "Foreground service and notifications", body: "used on Android for active connection handling in the background; on iOS, notifications are used for agent alerts." },
      { label: "File access", body: "granted through system folder, document and photo pickers; iOS can remember an external Files folder. Neither platform requests blanket storage permission." },
      { label: "VPN consent (Android / iOS)", body: "required before a built-in VPN client can route device traffic. A SOCKS-only proxy does not occupy the device VPN slot. iOS asks separately to install the VPN configuration. Restoring a backup does not grant VPN consent." },
      { label: "USB and NFC (Android)", body: "used to communicate with a physical FIDO2 security key for enrollment or SSH signing, with USB access and touch/PIN confirmation as required." },
      { label: "USB serial / UART · USB HID (Android)", body: "Android asks for access to each USB adapter or HID device. The app processes HID reports locally and clears the displayed history on disconnect." },
      { label: "Bluetooth (Android)", body: "Nearby devices access lets you select and connect to a paired Bluetooth Classic SPP device. The app does not scan or request location." },
      { label: "Microphone (Android)", body: "used only for voice conversations and push-to-talk you start and for recording a voice profile. A notification is shown while a conversation can listen." },
      { label: "Audio settings (Android)", body: "used to play the assistant through the phone, speaker, headset or car audio." },
      { label: "Default assistant (Android, optional)", body: "if you choose Mobile SSH as the phone's assistant, a headset long press can start or resume a conversation, also while the phone is locked; conversation text stays hidden until you unlock." },
      { label: "Background data transfer (Android)", body: "keeps a guided VPN setup running when you leave its screen." },
      { label: "Microphone (iOS)", body: "Allow microphone and speech recognition access in iOS Settings to use dictation, or type your message. In server mode, Apple’s speech recognition may send audio to Apple. Review your text before sending." }
    ],
    securityHeading: "Security responsibilities",
    securityBody:
      "Protect your device and exported backups. To verify a new SSH host key yourself, turn off automatic trust on Android or iOS before the first connection. Compare the fingerprint with your administrator over a trusted channel. Investigate changed-key failures before replacing a saved identity. Secure screen blocks screenshots and recording on Android; iOS hides the app-switcher preview and recording/mirroring, but cannot block manual screenshots.",
    contactHeading: "Contact",
    contactBody: "Support contact: [mobile.ssh.info@gmail.com](mailto:mobile.ssh.info@gmail.com)."
  },
  docsIndex: {
    metaTitle: "Documentation | Mobile SSH",
    metaDescription: "End-user documentation for Mobile SSH on Android and iOS.",
    eyebrow: "User guide",
    h1: "Mobile SSH documentation",
    intro:
      "Guides to SSH identity checks and jump hosts, terminals and VNC, multiplexer managers, SFTP, backups, local tunnels and Android VPN clients, with platform differences explained.",
    cards: [
      { slug: "getting-started",  title: "Getting started",    text: "Install, verify server identities, configure jump hosts and keys, and back up your setup." },
      { slug: "terminal",         title: "Terminal",           text: "Use terminal controls, tmux, herdr, Zellij, agent alerts and VNC desktops." },
      { slug: "file-transfer",    title: "File transfer",      text: "Transfer files, remember folders, and share files into sessions or other apps." },
      { slug: "port-forwarding",  title: "Port forwarding",    text: "Configure local tunnels and Android SSH VPN, SOCKS5, WireGuard, Shadowsocks and OpenVPN." },
      { slug: "troubleshooting",  title: "Troubleshooting",    text: "Diagnose identity, jump-host, terminal, transfer, backup and VPN problems." },
      { slug: "cloud-vpn", title: "Cloud VMs and wg-easy", text: "Provision a public-IP VM, connect over SSH, and install wg-easy, with plugin availability and cleanup explained." }
    ]
  },
  docsNav: {
    home: "Docs home",
    gettingStarted: "Getting started",
    terminal: "Terminal",
    fileTransfer: "File transfer",
    portForwarding: "Port forwarding",
    troubleshooting: "Troubleshooting",
    cloudVpn: "Cloud VMs and wg-easy"
  },
  about: {
    metaTitle: "About | Mobile SSH",
    metaDescription:
      "About Mobile SSH: version, author, license, and open-source notices for the Android and iOS SSH client.",
    eyebrow: "About",
    h1: "About Mobile SSH",
    intro: "SSH, SFTP, VPN, VNC and multiplexer managers for Android and iOS, with local backups, verified server identities and jump hosts. Android also includes hardware security-key support.",
    appHeading: "About the app",
    versionLabel: "Version",
    iosChannel: "Private TestFlight",
    authorLabel: "Author",
    authorValue: "Dmitry Kozlov",
    licenseLabel: "License",
    licenseValue: "Apache 2.0",
    websiteLabel: "Website",
    privacyLabel: "Privacy policy",
    privacyLinkText: "Privacy policy",
    noticesHeading: "Open source notices",
    noticesIntro:
      "Mobile SSH is built on the following open-source libraries and third-party components. Each is used under its respective license.",
    notices: [
      { name: "JSch (mwiede fork) — Android",        license: "BSD 3-clause", url: "https://github.com/mwiede/jsch", licenseUrl: "/licenses/android-third-party-notices.txt" },
      { name: "usb-serial-for-android — Android", license: "MIT", url: "https://github.com/mik3y/usb-serial-for-android", licenseUrl: "/licenses/usb-serial-for-android-MIT.txt" },
      { name: "JZlib (bundled in JSch) — Android",   license: "BSD 3-clause", licenseUrl: "/licenses/android-third-party-notices.txt" },
      { name: "jBCrypt (bundled in JSch) — Android", license: "ISC", licenseUrl: "/licenses/android-third-party-notices.txt" },
      { name: "Ed25519 / Ed448 Java — Android",      license: "CC0 (public domain)", url: "https://github.com/str4d/ed25519-java", licenseUrl: "/licenses/android-third-party-notices.txt" },
      { name: "StringFog — Android",                 license: "Apache 2.0", url: "https://github.com/megatronking/stringfog", licenseUrl: "/licenses/android-third-party-notices.txt" },
      { name: "SwiftNIO & SwiftNIO SSH — iOS",       license: "Apache 2.0", url: "https://github.com/apple/swift-nio-ssh", licenseUrl: "https://github.com/apple/swift-nio-ssh/blob/main/LICENSE.txt" },
      { name: "Swift Crypto — iOS",                  license: "Apache 2.0", url: "https://github.com/apple/swift-crypto", licenseUrl: "https://github.com/apple/swift-crypto/blob/main/LICENSE.txt" },
      { name: "WireGuard Android — Android", license: "Apache-2.0", url: "https://github.com/WireGuard/wireguard-android", licenseUrl: "/licenses/wireguard-android-APACHE-2.0.txt" },
      { name: "wireguard-go — Android", license: "MIT", url: "https://github.com/WireGuard/wireguard-go", licenseUrl: "/licenses/wireguard-go-MIT.txt" },
      { name: "Go / golang.org/x/crypto / golang.org/x/net / golang.org/x/sys — Android", license: "BSD-3-Clause", licenseUrl: "/licenses/wireguard-third-party-notices.txt" },
      { name: "hev-socks5-tunnel / hev-socks5-core / hev-task-system — Android", license: "MIT", url: "https://github.com/heiher/hev-socks5-tunnel", licenseUrl: "/licenses/android-third-party-notices.txt" },
      { name: "lwIP — Android", license: "BSD-3-Clause", url: "https://savannah.nongnu.org/projects/lwip/", licenseUrl: "/licenses/android-third-party-notices.txt" },
      { name: "shadowsocks-rust — Android", license: "MIT / Apache-2.0 / BSD / ISC / Unicode-3.0", url: "https://github.com/shadowsocks/shadowsocks-rust", licenseUrl: "/licenses/shadowsocks-NOTICES.txt" },
      { name: "OpenVPN 3 Core — Android", license: "MPL-2.0", url: "https://github.com/OpenVPN/openvpn3", licenseUrl: "/licenses/openvpn3-MPL-2.0.txt" },
      { name: "mbed TLS — Android", license: "Apache-2.0", url: "https://github.com/Mbed-TLS/mbedtls", licenseUrl: "/licenses/openvpn-NOTICES.txt" },
      { name: "Asio — Android", license: "BSL-1.0", url: "https://github.com/chriskohlhoff/asio", licenseUrl: "/licenses/openvpn-NOTICES.txt" },
      { name: "LZ4 / xxHash — Android", license: "BSD-2-Clause", licenseUrl: "/licenses/openvpn-NOTICES.txt" },
      { name: "LiteRT-LM — Android", license: "Apache-2.0", url: "https://github.com/google-ai-edge/LiteRT-LM", licenseUrl: "/licenses/litert-lm-LICENSE.txt" },
      { name: "LiteRT NPU runtimes (Google Tensor, Qualcomm) — Android", license: "Apache-2.0", url: "https://github.com/google-ai-edge/LiteRT", licenseUrl: "/licenses/litert-npu-runtime-LICENSE.txt" },
      { name: "Qualcomm QNN runtime — Android", license: "Qualcomm AI Stack License (proprietary)", licenseUrl: "/licenses/qnn-runtime-NOTICE.txt" },
      { name: "OkHttp / Okio — Android", license: "Apache-2.0", url: "https://github.com/square/okhttp", licenseUrl: "https://github.com/square/okhttp/blob/master/LICENSE.txt" },
      { name: "ZXing — Android", license: "Apache-2.0", url: "https://github.com/zxing/zxing", licenseUrl: "https://github.com/zxing/zxing/blob/master/LICENSE" },
      { name: "AndroidX JavaScriptEngine / Browser — Android", license: "Apache-2.0", url: "https://github.com/androidx/androidx", licenseUrl: "https://github.com/androidx/androidx/blob/androidx-main/LICENSE.txt" },
      { name: "Opus — Android", license: "BSD-3-Clause", url: "https://opus-codec.org/", licenseUrl: "/licenses/opus-BSD-3-Clause.txt" },
      { name: "Markwon — Android", license: "Apache-2.0", url: "https://github.com/noties/Markwon", licenseUrl: "/licenses/markwon-APACHE-2.0.txt" },
      { name: "commonmark-java — Android", license: "BSD-2-Clause", url: "https://github.com/commonmark/commonmark-java", licenseUrl: "/licenses/commonmark-java-BSD-2-Clause.txt" },
      { name: "AndroidSVG — Android", license: "Apache-2.0", url: "https://github.com/BigBadaboom/androidsvg", licenseUrl: "/licenses/androidsvg-APACHE-2.0.txt" },
    ],
    openvpnSourceHeading: "OpenVPN source code",
    openvpnSourceBody: "OpenVPN 3 Core is used under MPL 2.0. Download the exact covered source and dependency versions, license texts and native build information.",
    openvpnSourceLabel: "Download source archive",
    certificatesHeading: "Certificates",
    apkCertificateLabel: "Sideload APK signing certificate (PEM)",
    apkCertificateBody: "This public certificate identifies Mobile SSH's sideload APK signer. Google Play may sign downloads with a different certificate.",
    serverCertificateBody: "SSH and VPN server certificates must come from your server administrator or VPN provider. Verify their fingerprints through a trusted channel; this signing certificate is not a VPN CA.",
    signingHelpLabel: "Android signing documentation",
    contactHeading: "Contact",
    contactBody: "Support contact: [mobile.ssh.info@gmail.com](mailto:mobile.ssh.info@gmail.com)."
  }
};
