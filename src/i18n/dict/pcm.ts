import type { Dict } from "../types";

export const pcm: Dict = {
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
    discordCommunity: "Mobile SSH community wey dey Discord",
    beta: "Join di beta",
    tagline: "Focused SSH, SFTP and terminal workflow wey dey work on Android and iOS.",
    documentation: "Documentation",
    comparison: "Comparison",
    privacy: "Privacy",
    contact: "Contact",
    feedback: "Feedback"
  },
  home: {
    metaTitle: "Mobile SSH — SSH client for Android & iOS",
    metaDescription:
      "Manage SSH sessions, share tmux labels and move files with SFTP for Android and iOS. Queue message for Android or use Siri open di helper for iPhone.",
    eyebrow: "SSH client for Android & iOS",
    h1: "Mobile SSH",
    intro:
      "Use SSH, SFTP and VNC manage your server. Find tmux session with im label for Android or iOS. For Android, put follow-up message for Claude Code or Codex for queue. For iPhone, tell Siri make e open voice helper.",
    versionLine: "{count} languages · Android source {version} · iOS {iosVersion} · Private beta for TestFlight",
    ctaDocs: "Read di docs",
    ctaPlay: "Get am for Google Play",
    ctaIos: "Get di iOS beta for TestFlight",
    platformAndroid: "Android",
    platformIos: "iOS — iPhone & iPad",
    advantagesHead: "Why Mobile SSH",
    advantagesIntro: "We build am wit di tins wey mobile SSH apps dey miss for mind.",
    advantages: [
      { title: "No Pro level, no ads", text: "All di features dey for di same app. No paywall wey go hide important work behind Pro upgrade, no ad banner for di terminal." },
      { title: "Your login details dey your device", text: "Servers and login details wey you save dey stay for your device. Mobile SSH no require account or cloud vault; na you still own the servers and cloud accounts wey you connect to." },
      { title: "Saved hosts, search to connect", text: "Add host once, then search and tap to connect — wit key, port, and any tunnel wey you don set." },
      { title: "Agent alerts, and one tap to answer am", text: "Sabi di moment wey Claude Code, Codex, or anoda agent need you: di pane go turn amber, badge for di toolbar dey count who dey wait, and di Agents list dey answer di prompt wit one tap — you no go type anything inside di terminal." },
      { title: "Terminal keys for top di keyboard", text: "Row of thirteen key — ESC, TAB, CTRL, arrows, Home, End, PgUp, PgDn — wey dey wrap go second row instead of scroll, so nothing dey hide comot for screen. Add F1–F12, Ctrl combos, or your own escape sequences from preset palette." },
      { title: "Port forwarding witout command", text: "Tunnels dey attach to di server profile and dey come up automatic wen you connect." },
      { title: "E dey survive lock and roaming", text: "Give one saved server plenty address — home LAN IP and VPN IP — and Mobile SSH go dial whichever one answer, e go first try di last one wey work, and e go reconnect di moment di network change. For Android, foreground service and wake locks dey hold di shell across screen-off; for iOS, auto-reconnect plus tmux auto-attach go carry you back where you stop." },
      { title: "Eternal Terminal", text: "Optional ET transport dey keep di remote shell alive across network drop, sleep, and IP change. Di host no get etserver? Mobile SSH fit install am over SSH for you." },
      { title: "Extend am wit plugins", text: "Browse public catalog and install plugins as you need dem to add new workflow. Each plugin dey download and SHA-256 verified enter app-private storage." }
    ],
    sectionAHead: "Make for mobile SSH work",
    sectionAIntro:
      "Mobile SSH dey keep di admin road short: save server, connect, keep session dey alive, move file wen you need am, and quick return to live terminal.",
    features: [
      { title: "SSH terminal", text: "xterm-256color terminal wit 24-bit true color, italics, in-terminal search, OSC 133 shell integration, and pinch-to-zoom text sizing — plus font and color scheme wey you fit configure and Nerd Font powerline/icon glyphs for Android and iOS." },
      { title: "Direct connection dem (Android)", text: "Use USB/UART or Bluetooth Classic device wey you don pair to connect to console, or check USB HID report dem. Use Telnet only for network wey you trust. All di options dey off at first." },
      { title: "Multi-session grid", text: "Up to eight SSH session for resizable grid — tap pane to focus, double-tap for fullscreen, pinch to resize text." },
      { title: "Clickable links", text: "URLs wey dey inside di terminal dey underline and go open for browser wit one tap — no need to copy or switch app." },
      { title: "Server folders and name", text: "Arrange saved servers for collapsible groups, and give server name wey go show instead of im address. Di address dey come back wenever name go confuse person, so di rows no dey blur together." },
      { title: "Agent alerts", text: "Agents dey report demsef through di terminal, so di app sabi which one block and na for wetin. Answer from di Agents list wit one tap; alerts dey replace demsef instead of stack, and wen you tap one e dey open di pane wey ring." },
      { title: "Private keys", text: "Use password or private key, and create Ed25519 or ECDSA key for your device (Android fit create RSA too). Android still support FIDO2 security keys through USB/NFC and SSH agent forwarding wey you fit enable for each server." },
      { title: "SFTP transfer", text: "Browse files for phone and server, queue transfers, rename, delete and check permissions. For Android, you fit resume, retry or restart transfers wey fail, and follow uploads from terminal header." },
      { title: "Port forwarding", text: "Save local tunnel spec wit server profile and dem dey open automatic wen you connect — including after reconnect on new network, witout you rebuilding dem by hand." },
      { title: "Reconnect workflow", text: "Change network and di sessions go re-dial one time instead of waiting make di dead route timeout, and session wey dey backoff go wake di moment usable network show. For iOS, wen server quietly stop to answer, di app go notice am and reconnect." },
      { title: "Backup & restore", text: "Back up servers, credentials and app settings. You fit encrypt am with passphrase and preview Merge or Replace. Android and iOS backups include VPN profiles. Current Android and iOS backups use di same format, with platform settings kept where dem support am." },
      { title: "Eternal Terminal", text: "Connect over Eternal Terminal (ET) for sessions wey dey survive network drop, sleep, and IP change — wit optional automatic etserver setup over SSH." },
      { title: "Multiplexer managers", text: "Attach, rename, create, split, zoom or kill sessions with tmux, herdr and Zellij managers for both platforms. One multiplexer toolbar button opens di managers wey dey available; saved servers let you choose wetin go attach when you connect." },
      { title: "Plugins", text: "Browse and install plugins wey checksum don verify. For Android, update dem from their original catalog without losing settings or data, and review setup changes before you approve dem." },
      {
        "title": "Server identity and jump hosts",
        "text": "Reach servers through saved bastions for either platform. The app verify SSH server identity before authentication. Both platforms trust new raw host keys automatically by default, get setting to ask for approval, and reject keys wey change."
      },
      {
        "title": "Remote desktops",
        "text": "Open VNC desktop through SSH for Android and iOS, with touch controls, keyboard input, clipboard and remote screen sizing if di server supports am."
      },
      {
        "title": "VPN and proxy clients",
        "text": "Manage SSH VPN, SOCKS5 proxy, WireGuard, Shadowsocks and OpenVPN profiles from home screen for Android and iOS. For Android, you fit still use Quick Settings tile and VPN Setup plugin for your own WireGuard server."
      },
      {
        "title": "Chat with coding agents for Android",
        "text": "Read and reply inside existing Claude Code or Codex conversation, with formatted replies, code wey you fit copy and attachments. Chat share draft with terminal; e no dey start or restart the agent. You fit line up more messages while the agent dey work."
      },
      {
        "title": "Prompt templates with schedule",
        "text": "Experimental for Android and off by default: schedule read-only Claude Code or Codex work for your server. Review results, run now, pause or remove the server schedule."
      },
      {
        "title": "Voice as you want am",
        "text": "Use Gemma 4 for Android or Apple Intelligence for iPhone wey support am. Both apps fit also connect to voice service wey dey run for your own SSH server."
      }
    ],
    multiHead: "One screen, plenty live shell",
    multiP1:
      "Terminal view fit hold plenty active SSH session for grid. Pick pane to type, use di extra key row for terminal controls, pinch to adjust text size, double-tap pane wen you need fullscreen focus.",
    multiP2:
      "Di home screen dey answer di question \"wetin I fit enter back?\" — di connections wey dey live right now, and di tmux sessions wey dey wait for your saved servers, wey e rebuild from stored snapshot so dem dey show even wen no network dey at all.",
    multiAlt:
      "Mobile SSH for phone wey dey show two live SSH terminal session for side-by-side split view.",
    sftpHead: "SFTP wen terminal no reach",
    sftpBody:
      "Browse local and remote folders, queue transfers, remember each tmux session remote folder, and open remote files for other apps. Both platforms fit collect shared files into terminal session; iOS fit remember folder wey you choose for Files.",
    sftpCtaGuide: "File transfer guide",
    sftpCtaAll: "All features",
    sftpAlt: "Mobile SSH file transfer screen for phone, wit local and remote panes.",
    galleryHead: "See am for real device",
    galleryIntro:
      "Screenshots from Android phone and iPhone — di same screens wey you go use to add server, work for terminal, run plenty session, and move file wit SFTP.",
    carouselPrev: "Di screenshot wey dey before",
    carouselNext: "Di next screenshot",
    carouselDot: "Go position {n}",
    videoHead: "See am as e dey work",
    videoIntro: "Short demos for di two platforms. Android: di home screen wey dey answer wetin you fit go back inside, session toolbar wey dey show only wetin dat server get, sending file straight enter di prompt, and di tmux, herdr and Zellij managers. iOS: opening straight enter live terminal, and di home screen wey you dey come back to.",
    videoAlt: "Android demo of di home screen wey dey list tmux sessions wey you fit resume, di session toolbar, attaching file enter di prompt, and di tmux, herdr and Zellij session managers",
    videoIosAlt: "iOS demo of opening Mobile SSH straight enter live SSH terminal session and going back to di home screen, wit di tmux manager, Settings and di oda screens wey di app get",
    muxHead: "One video for each session manager",
    muxIntro:
      "Di overview demos introduce tmux, herdr and Zellij. These longer recordings show how to control sessions, windows, tabs and panes for both platforms against live server.",
    muxItems: [
        {
          text: "Sessions, windows and panes wey you fit reach from di home screen, wit one session wey bell mark because something for inside dey wait make person answer am. Attach one window and di terminal wey dey run go follow am; create window and give am name — you no go type any prefix chord at all.",
          androidAlt: "Android demo of di tmux manager: di session list wey di home screen keep, then sessions, windows and panes, attaching one window make di terminal follow am, and creating window wey get name.",
          iosAlt: "iOS demo of di tmux manager: tmux sessions wit how old dem be and bell for di one wey dey wait input, then windows and panes, every row get Open, Rename and Kill."
        },
        {
          text: "Workspaces, tabs and panes wey carry real agent state — one agent dey work, anoda one block dey wait for person. Preview di one wey block, answer am from di phone, and watch as herdr go mark am working, then done.",
          androidAlt: "Android demo of di herdr manager: sessions and workspaces wey dem label wit agent state, one agent wey dem mark needs you, answering am from di phone, and new workspace wey dem create and rename.",
          iosAlt: "iOS demo of di herdr manager: workspaces wey carry agent state and one reply sheet wey dey send wetin you type go meet agent wey block, wit Enter follow am."
        },
        {
          text: "Sessions wit how old dem be, then tabs and panes. Preview wetin one pane dey show witout attaching, add tab wey get name, bring di one wey matter come front, and attach — you no type anything for di prompt.",
          androidAlt: "Android demo of di Zellij manager: sessions wit how old dem be, tabs and panes, previewing wetin one pane dey show, creating tab wey get name, and attaching one session.",
          iosAlt: "iOS demo of di Zellij manager: one session wey get attach, rename, kill and delete, im tabs, and one pane wey give preview and di two split directions."
        }
    ],
    demoHead: "Three more wey we film for Android",
    demoIntro:
      "No iOS take dey for dis ones yet. Na di same live server wey di demos wey dey up there use: session wey dey survive even wen you comot for di app, key wey di phone make instead of one wey you type enter am, and servers wey dem group di way wey you dey think about dem.",
    demoItems: [
      {
        title: "Di session dey run even wen you comot for di app",
        text: "Android keeps di connection for foreground service; di ongoing notification names di server and get Disconnect all. Leave while log dey stream and return to di session wey still dey run. iOS only allows short time for background, then reconnects and attaches to your multiplexer again.",
        androidAlt:
          "Android demo of session wey dey keep running for background: live HTTP log wey dey stream for di terminal, di notification permission prompt, di ongoing notification wey dey call di server wey connect wit Disconnect all, then comot go home screen and come back meet di same stream wey still dey enter."
      },
      {
        title: "Na here dem dey make keys, no be type you dey type am",
        text: "Generate Ed25519 key for di phone: label, username, and passphrase wey you fit add or leave. Di sheet wey follow dey show di public half wey you go put inside server im authorized_keys, and e fit share or save any of di two halves.",
        androidAlt:
          "Android demo of key generation: di Generate SSH Key dialog wit label, username, di Ed25519 key type and passphrase, then di public key sheet wey dey offer make you share or save di key."
      },
      {
        title: "Servers dey live inside folders wey you name",
        text: "Arrange servers wey you save enter folders and fold di ones wey you no dey use. Di same take dey end for di terminal, where URL wey command print get underline and you fit tap am instead of say you go dey select am by hand.",
        androidAlt:
          "Android demo of server folders: servers wey you save wey dem arrange enter folders wey get name, wey dey open and fold, then terminal where URLs wey dey command output get underline and you fit tap dem."
      }
    ],
    graphicsHead: "Chart wey dey move, inside di terminal",
    graphicsBody:
      "One GIF wey get 36 frames, wey dem stream over di Kitty graphics protocol and di app decode am for di file im own frame timing — na no be say person dey push am from outside. Then di escape sequences wey dem dey take judge terminal: OSC 8 dey turn build numbers and dashboard names into something wey you fit tap, OSC 52 dey let di remote write your phone clipboard, and OSC 777 dey raise real Android notification.",
    graphicsAlt:
      "Android demo of latency chart wey dey move, wey dem stream enter di terminal over di Kitty graphics protocol, then OSC 8 links, OSC 52 clipboard write, and OSC 777 notification.",
    lightboxClose: "Close am",
    lightboxPrev: "Di one before",
    lightboxNext: "Di next one",
    galleryAlts: [
      "Mobile SSH home screen for Android phone wit one Active Sessions banner and one Continue list of servers wey you save and fit go back to, on top di Servers, Credentials, Settings, About and Plugins buttons.",
      "Add Server dialog for phone wit fields for server name, host and port, extra addresses, credentials, private key and port forwards.",
      "Single-session SSH terminal for phone wey dey show one coding agent patch and test run wey pass, under di session toolbar.",
      "Two SSH session for side-by-side split view for phone.",
      "Four SSH session for grid for phone, each one on different server, wit di active pane highlighted.",
      "SFTP file transfer screen for phone, wit My Phone and Remote Host panes.",
      "About dialog for phone, dey show version, author, license and website fields.",
      "Generate SSH Key dialog for phone wit label, user, key type, and passphrase fields.",
      "Public Key dialog for phone wey dey show di key wey dem make wit copy, share, and save options.",
      "Saved Servers screen wey dey show servers wey dem arrange enter collapsible Work and Personal folder groups.",
      "SSH terminal for phone wit https:// URLs wey dey underline as tappable clickable links.",
      "Zellij manager for Android phone wey dey list sessions, tabs, and panes wit buttons to attach, rename, kill, and focus dem.",
      "Tmux manager for phone wey dey list tmux sessions, windows, and panes wit buttons to attach, rename, and switch.",
      "Plugins screen for phone wey dey show plugin catalog wey you fit install, wit Tailscale, WireGuard, and Claude Code CLI.",
      "AI Chat plugin for phone wey dey stream reply from local llama3.2 model wey dey run on di remote server over SSH.",
      "Add Server dialog for phone wit di transport set to Eternal Terminal so session go survive network drop."
    ],
    galleryIosAlts: [
      "Mobile SSH connect form for iPhone wit server, authentication, folder, and transport fields.",
      "Saved Servers for iPhone wey dem arrange enter Production and Staging groups wit server search.",
      "Live SSH terminal for iPhone wit tmux status bar and di extra key row down.",
      "Two SSH session wey stack one on top di oda for grid for iPhone wit tap-to-focus panes.",
      "File Transfer for iPhone wit My Phone and Remote Host panes and log of transfer wey don finish.",
      "Key authentication for iPhone wit Ed25519 key wey dem generate on device and public key wey you fit copy.",
      "Tmux manager for iPhone wey dey list sessions and windows wit open, rename, and kill actions — bell dey show agent wey dey wait for input.",
      "SSH terminal for iPhone wey attach to tmux window dey show code for remote editor.",
      "Plugins catalog for iPhone wit Tailscale, WireGuard, Claude Code CLI, VS Code, and AI Chat wey you fit install.",
      "Connect form for iPhone wit di transport set to Eternal Terminal so session go survive network drop.",
      "Agent alert settings for iPhone wit vibration, sound, and headphones-only toggles.",
      "Mobile SSH home screen for iPhone wit one Active Sessions banner and one Continue row wey you fit take go back to session wey dey run, wit tiles for Servers, Credentials, Logs, Settings, About and Plugins under am."
    ],
    compareHead: "Compare SSH apps for phone",
    compareIntro:
      "Compare SSH clients, local shells and apps for coding agents. Check which connection fit work with your device, where your agent dey run and wetin you need subscription to use.",
    compareGuideTitle: "Comparison guide",
    compareGuideText: "Compare Mobile SSH with Termius, ConnectBot, ServerBox, Blink Shell and Termux. See serial terminals and coding agents wey you fit use for phone.",
    privacyTitle: "Privacy policy",
    privacyText: "Check wetin connection data dey stay local and wetin dem send go your server.",
    vpnHead: "VPN for your own cloud account",
    vpnBody: "For compatible Android build, VPN Setup plugin fit create cloud server, install wg-easy and import WireGuard client, or use public server wey you already get. Review each change for your phone. Na your cloud account own the resources, and na you pay their running costs.",
    vpnAlt: "Mobile SSH VPN promo video with demo screens for cloud setup and client management, network illustrations and note about encrypted DNS",
    vpnTranscriptLabel: "Read wetin the scenes show",
    vpnTranscript: "The video show how person choose cloud provider, review Hetzner deployment, manage WireGuard profiles and open saved hosts. Network illustrations show VPN gateway wey join devices, WireGuard tunnels and SSH connections. The DNS scene explain say encrypted DNS need separate setup and resolver fit see queries. Na illustrated examples; dem no guarantee say to create VPN go automatically connect every private network. The last message na: your cloud, your VPN.",
    vpnCtaGuide: "Set up your VPN",
    vpnCtaProviders: "Choose cloud provider",
    carHead: "Your devbox, from passenger seat",
    carAlt: "Animation of car passenger wey dey access home development computer through VPN gateway, with Gemma running for phone",
    carTranscript: "Car dey move between mobile towers, with phone connected through VPN gateway to home development computer. Di phone show Gemma 4 model wey don install. When signal drop, di animation show local inference while VPN dey reconnect; remote access return when connection come back. Di IP addresses na examples. Na illustration be this, no be live VPN or model test.",
    featuresPromoHead: "Your tools, inside one app",
    featuresPromoAlt: "Mobile SSH for Android wey dey show terminal grids, coding-agent Chat, SFTP, Git differences, session managers and saved servers",
    featuresPromoTranscript: "The Android screens show plenty SSH terminals, coding-agent Chat, local and remote files inside SFTP, one Git difference view, session managers and saved servers inside folders. The last screen get link to Mobile SSH website.",
    everydayHead: "Your tools, anywhere wey you dey",
    everydayAlt: "Animated everyday scenes with Mobile SSH inside plane, inside bus, as person dey waka, for meeting and while person dey wait for queue",
    everydayTranscript: "The illustrated scenes show Gemma wey dey run locally for phone during flight, then Wi-Fi and VPN access to computer for house. Other scenes join bus journey with terminal sessions, stop during journey with tmux manager, meeting with Git difference view, and waiting for queue with saved servers. Na illustrations of how person fit work; no be live connection or model tests."
  },
  features: {
    metaTitle: "Features | Mobile SSH",
    metaDescription:
      "Connect to your servers with SSH, remote Git tools, SFTP, VNC, VPN clients and session managers.",
    eyebrow: "Feature list",
    h1: "Mobile SSH features",
    intro:
      "Connect to your servers with SSH, remote Git tools, SFTP, VNC, VPN clients and session managers. Use Gemma 4 for Android or Apple Intelligence for iPhone wey support am. Both apps fit also connect to voice service wey dey run for your own SSH server.",
    groups: [
      {
        title: "Platforms",
        items: [
          "Android 8.0 or newer — wetin you fit install from Google Play depend on the release track; you must join before you fit use closed-test builds",
          "iOS 16 or newer for iPhone and iPad — join di public beta for TestFlight",
          "Current Android and iOS versions use backup format 2 for inventory and settings; importing backup no go make unsupported platform features begin work",
          "This list follow the latest app source code; wetin dey available depend on the store and beta build, and we mark experimental features"
        ]
      },
      {
        title: "Connections",
        items: [
          "Password login and private key login",
          "Ed25519, ECDSA (P-256/384/521), and RSA private keys for Android; Ed25519 and ECDSA for iOS. Di two platforms fit open key wey passphrase don encrypt",
          "Saved server profile wit host, port, username, credential, private key and optional tunnel spec — clone one profile to copy im settings enter new server",
          "Give server name and di list go show dat one instead of im address — di address dey come back wenever two rows go resemble each oda",
          "Search saved servers by name, host, port, credential, or any of dem alternate address",
          "If you connect twice to di same machine under two saved rows, di app go notice — e dey fingerprint di host key and offer make e merge dem enter one multi-address server",
          "Search-first Add Session flow: pick saved server from dedicated search page and connect wit one tap",
          "Plenty address for one saved server for LAN/VPN roaming — dem dey dial dem in order, di last address wey work go first, and reconnect go kick in wen network change",
          "Reusable credential record wey you fit pick for server setup",
          "Home screen wey dem build around resuming: di connections wey dey live right now, and di tmux sessions wey dey wait for your servers — dem come from stored snapshot, so dem dey list even wen no network dey and each row carry di age of di snapshot. For iOS di Recent list don move enter di New connection sheet, where one tap go fill di form for you",
          "IPv6 from end to end: bracketed literal wit optional port for di address fields, and bracketed IPv6 destination inside port-forward rules",
          "Login log for successful and failed try, wey dey record di exact address wey dem dial and, wen e fail, di reason",
          "Teleport proxy transport (experimental, Android): log in wit username, password, and OTP or import Teleport config or identity file, browse cluster nodes, then run terminals, SFTP, tmux, and plugins over di proxy tunnel",
          "Both platforms get saved SSH jump hosts, including ordered chains up to eight expanded hops; each hop uses its own credentials and server identity checks",
          "Android SSH agent forwarding: enable am for each server so remote programs fit request signatures from saved keys, with optional approval before use; private keys stay for phone",
          "Android FIDO2 security keys work through USB or NFC: enroll or import OpenSSH security-key credentials, then follow touch and PIN prompts"
        ]
      },
      {
        title: "Direct connection dem (Android)",
        items: [
          "Settings → General → Direct connection dem — Turn on di terminals wey you need and open one from Home. All of dem dey off at first. If you comot for di terminal or put di app for background, di connection go close.",
          "USB serial and USB HID need phone wey support USB host mode.",
          "USB serial / UART (FTDI, CH340/CH341, CP210x, PL2303, CDC-ACM) — Choose port and set baud rate, data bits, parity and stop bits to match your device. Di default na 115200 8N1. Allow USB access when e ask.",
          "Bluetooth serial (SPP) — First pair one Bluetooth Classic serial device for Bluetooth settings.",
          "Telnet dey send password and data without encryption. Use am only for network wey you trust. Enter host and port (default na 23). Di app no go use SSH login details wey you save.",
          "Settings → General → USB HID — Show USB HID for home screen so you fit see and send device report dem. USB security key dem still dey work even if you turn this setting off."
        ]
      },
      {
        title: "Terminal",
        items: [
          "VT100/xterm-256color style terminal behavior wit 24-bit true color and italics — di app dey tell di shell say TERM=xterm-256color and COLORTERM=truecolor",
          "Choose 1,000, 5,000, 10,000 or 50,000 scrollback lines; default na 5,000. For Android, SSH and direct terminals share one memory limit. If space don low, dem go keep di newest lines. Di change na for new panes.",
          "Find for di terminal — search di scrollback and di visible screen and jump between di matches (Android and iOS)",
          "Shell integration (OSC 133): step between prompts, select di whole output of one command — di build error wey happen 300 lines back, no be just di last one — and get alert wen long-running command finish (Android and iOS)",
          "Inline images for di terminal via di Kitty graphics protocol, wey dey survive pinch-zoom and re-wrap instead of make dem just disappear (Android and iOS)",
          "Di app itself draws block, braille and sextant mosaic symbols, so chafa, timg and ANSI art fit tile correctly for Android and iOS",
          "Touch dey send mouse clicks to terminal programs wey track mouse for both platforms, and you fit enable dragging; iOS still get setting to place cursor instead",
          "For iOS, swipe inside tmux to scroll fullscreen program wey ask for mouse input. For shell prompt, di same swipe go open tmux copy mode.",
          "Di pane header dey name di real working directory of di pane, wey e ask tmux or wey di shell report over OSC 7 (Android / iOS)",
          "Extra key row of thirteen key — ESC, TAB, CTRL, arrows, Home, End, PgUp, PgDn, keyboard toggle — wey dey wrap go second row instead of scroll, and any remainder dey fold enter overflow menu so no key dey comot for screen",
          "Customize di row for Android and iOS: add from palette of about 45 preset wey include F1–F12, Ctrl combos, and symbols; remove, reorder, hide, define your own escape-sequence keys, and reset to defaults, wit live preview",
          "Tap to focus, optional tap-to-show-keyboard setting, copy and copy-all action",
          "Pinch-to-zoom text sizing wit remote terminal resize",
          "Double-tap pane fullscreen mode",
          "For Android, turn your phone sideways and tap server name to switch session or compare two side by side. Once keyboard open, di terminal wey you dey use go get more space",
          "Long-press to select terminal text, then Copy, Paste, Share or Select all. Android dey keep Copy and Paste visible for selection toolbar without changing pane size; narrow screens dey use icons",
          "OSC 52 clipboard — copy text from remote tmux or vim session straight go di phone clipboard (Android and iOS)",
          "Hardware keyboards and voice dictation work for both platforms; iOS enables Dictation & suggestions by default, including autocorrection. Turn am off if you want direct terminal input",
          "External and Bluetooth keyboard support for Android and iOS, including arrows, function keys, and Ctrl/Alt chords",
          "Bracketed paste so multi-line clipboard content no go run by itself",
          "Bundled Nerd Font dey render powerline, starship, devicon, and Material Design icon glyphs for Android and iOS wey di system font for don show as empty boxes",
          "Wide CJK, emoji, and combining characters dey measured and drawn correctly for Android and iOS, including grapheme clusters and zero-width joiners",
          "Terminal font wey you fit configure (system monospace, JetBrains Mono, or Source Code Pro) and ANSI color scheme (Solarized, Gruvbox, Dracula, Nord) for Android and iOS, wey dey apply live to open panes",
          "Change terminal text size for Settings or with pinch gesture. For Android and recent iOS beta versions, terminal colors dey follow app theme by default. Solarized dey switch between light and dark colors. Turn am off if you want keep one palette.",
          "Connection speed and stalled-link indicators help you know whether remote command dey busy or connection no dey answer; dimming and vibration na optional",
          "Mode for slow connection dey on by default for Android so typing no go delay too much. Plenty output fit take longer to show. Connect again if you change dis setting",
          "Settings controls remote notifications, command-finished alerts and remote clipboard reads; these permissions dey off by default",
          "Terminal games fit enable directional swipes wey send arrow keys for Android and iOS; normal scrolling na still the default",
          "For Android Top icons, rearrange or hide toolbar actions and add shortcuts for installed plugins. Search and Remote desktop dey hidden by default. For Android and recent iOS beta versions, you fit choose separately if toolbar and extra keys go hide for fullscreen. By default, toolbar go hide and extra keys go still show."
        ]
      },
      {
        title: "Sessions",
        items: [
          "Up to eight SSH session same time",
          "Grid layout for active session",
          "Background and screen-lock survival: for Android, foreground service dey keep shell and agent dey run even after you swipe di app comot; for iOS, tmux auto-attach dey reattach your shell",
          "Keepalive and reconnect try wit exponential backoff — up to ten try, and failure against network wey you don already comot no dey count for di limit",
          "Wen you switch Wi-Fi, cellular, or VPN e dey re-dial one time instead of waiting make di dead route timeout, and session wey don dey backoff dey retry di moment usable network show",
          "When server no answer keepalive checks, di app detects am and starts reconnect for Android and iOS",
          "Active Sessions entry from start screen; ongoing notification wey dey list session — tap to open",
          "tmux command tracking and reattach hints, with Auto, Nothing, tmux, herdr or Zellij choice for each server on Android and iOS; session identity stays correct when you switch tmux sockets",
          "Agents dey report demsef through di terminal, so di app sabi di agent, di tool wey e dey run, and whether e block dey wait for you — di pane go turn amber, im header go read \"claude · needs you\", and badge for di toolbar dey count who dey wait",
          "Answer agent question wit one tap from di Agents list; di reply dey pass separate channel, so e no dey type anything inside wetin dey for screen",
          "Agent integration dey run for your server. Android Chat fit install Claude Code or Codex lifecycle hooks; iOS get Install Agent Hook for Agent alerts settings",
          "Eternal Terminal (ET) transport for sessions wey dey survive network drop, sleep, and IP change, wit optional automatic etserver setup over SSH",
          "Tmux manager: list and switch sessions, windows, and panes — attach, rename, create, split, zoom, or kill, wit name/date sorting and 🔔 for agents wey dey wait for input",
          "Give tmux session label without changing im name. If Android and iOS use di same tmux socket, you fit search di same labels for both.",
          "One multiplexer toolbar button opens tmux, herdr and Zellij managers; Herdr get pane preview, focus and replies, while Zellij handles sessions wey dey live or don exit",
          "Search tmux, herdr and Zellij sessions, sockets, windows/tabs and panes wey don load, with matching results still under their parent; search no go enter remote branches wey you never open",
          "Android tmux cleanup dey remove leftover sockets from servers wey don stop, and forget saved sockets if their files don disappear; e keep sockets wey listening tmux server still dey use",
          "For Android and private iOS beta, new SSH shell no dey collect key or paste wey still dey wait. Refresh di list before you try switch session again."
        ]
      },
      {
        title: "Files and tunnels",
        items: [
          "Dual-pane SFTP browser for local and remote file, wit transfer log wey dey show every transfer and dey scroll",
          "For iOS, tap My phone to pick folder. Use Waka go folder… for remote menu to type path. Pull any pane down to refresh am",
          "Queue uploads and downloads, and share files into Mobile SSH. Android dey use the open terminal and fit continue uploads after reconnect; iOS Share Extension dey upload to the last server wey connect successfully",
          "For Android, if SFTP upload channel take too long to open, di app go try one more time before e write any data",
          "Recursive folder upload and download between phone and remote host",
          "Remote rename, delete, create, edit, compress go .tar.gz, permissions (chmod/chown), and details",
          "Open file wey you don download inside anoda app for di two platforms — for iOS, download dey also show inside di Files app under \"On My iPhone\"",
          "File Transfer remembers remote folders by host and tmux session for both platforms; iOS still remembers external local folder wey you choose through Files",
          "Sort by name or date wit per-host memory, and jump back go recent remote path",
          "File size for binary units, wey match wetin ls -h dey show for di terminal wey dey one tab away",
          "Local port forwarding wey dey save wit server profile and dey come up automatic wen you connect",
          "Di whole app and file browser dey follow di system light or dark theme — choose System, Light, or Dark for Android and iOS",
          "Add, edit or remove local port forwards inside live session for Android and iOS; changes remain after reconnect without changing the saved server profile",
          "For iOS, attachment uploads check say transfer complete and file size correct before dem publish the final filename or insert the path; files wey already dey remain safe",
          "Android transfers wey fail get Resume, Retry, Restart and Retry all; e check partial data before resuming. Pull file list down to refresh am",
          "Android terminal uploads show progress, speed, waiting or stalled status and Stop for header; sharing file dey reuse the terminal window wey open"
        ]
      },
      {
        title: "Localization",
        items: [
          "Both platforms get twenty app languages: Arabic, Egyptian Arabic, Bengali, Chinese (Simplified and Traditional), English, French, German, Hindi, Indonesian, Japanese, Marathi, Nigerian Pidgin, Portuguese, Russian, Spanish, Tamil, Telugu, Turkish and Urdu",
          "E dey follow di system language by default, and Settings get language picker if you want di app for language wey no be di phone own"
        ]
      },
      {
        title: "Keys and backup",
        items: [
          "Generate new Ed25519 or ECDSA keys for di device (RSA too for Android), wit optional passphrase",
          "Android and iOS dey accept private key file up to 64 KiB. If you pick bigger file for iOS, your old key go still dey",
          "Copy, share, or save di public key wey you generate to add am to di server authorized_keys",
          "Full backups include servers, credentials, app settings, language, multiplexer sorting and VPN profiles for both platforms; Android no preserve managed iOS VPN profiles when you export the backup again",
          "Use selected or inventory-only exports if you want smaller scope; preview full backup and choose Merge or Replace, with passphrase encryption if you want",
          "Backup wey no get encryption contains passwords and private keys. SSH host trust, active sessions, system permissions and local folder access no dey portable; security-key credentials still need di physical key"
        ]
      },
      {
        title: "Security",
        items: [
          "Secure screen: for Android, block screenshots and screen recording and hide di app from di recents thumbnail; for iOS, blank di app-switcher preview and block screen recording and mirroring (you no fit block manual screenshot for iOS) — na opt-in setting for wen password, key, or token dey for screen",
          "Saved servers, credentials and keys dey stay for di device; cloud account or sync no dey compulsory. Check di privacy page for how storage protection dey work and where e get limits",
          "Optional usage analytics need your clear permission for Android and iOS; every feature work without analytics, and events no include servers, credentials, commands or file contents",
          "The app verify SSH server identity before authentication. Both platforms trust new raw host keys automatically by default, get setting to ask for approval, and reject keys wey change",
          "Both platforms import OpenSSH host certificate authorities and host-key revocations with their scope. iOS support Ed25519/ECDSA host certificates and separate certificate hostname when you connect by IP. SSH trust stay for each device and no enter backups"
        ]
      },
      {
        title: "Plugins",
        items: [
          "Browse, search, install and run catalog plugins. Android dey show Update to when newer compatible version dey the original catalog, and e keep plugin settings and data",
          "iOS dey check whether plugin fit work before e install or update am. VPN Setup no fit create cloud server for iOS",
          "For Android, every word wey you search for must dey inside di plugin name, description, category or short ID. You fit still type di full ID exactly as e be",
          "Plugins dey download as you need dem from public catalog and dem dey SHA-256 verified enter app-private storage",
          "Plugin dey declare wetin e need — SSH commands, tunnel, storage — and di app dey refuse anything wey e no ask for",
          "Review and approve server changes before dem run. Android guided workflows get labelled review sections and raw details wey you fit open; you fit pause and resume dem",
          "Configure your own custom or private catalog source, or install from folder wey dey your own server",
          "Android plugin updates no dey downgrade versions; dem ask before granting extra access. Workflows wey never finish dey keep the plugin version wey start dem",
          "VPN Setup for compatible Android builds fit create cloud VM or use existing public Ubuntu server, install wg-easy and import clients. Cloud login details dey enter protected native forms; setup changes need approval"
        ]
      },
      {
        title: "Remote desktops",
        items: [
          "VNC desktop through SSH tunnel for Android and iOS, without exposing VNC port to public internet",
          "Touch pointer controls, hardware and on-screen keyboard input, clipboard exchange and desktop bell support dey available",
          "Choose remote screen-size preset or custom dimensions if di VNC server supports resize; di app reports resize requests wey no dey supported",
          "iOS support Mac Screen Sharing account authentication with desktop credentials wey separate from SSH, and use your saved extra-key layout",
          "For Android, the VNC screen sizes wey you fit choose depend on your device memory. Desktop wey hide go free the memory wey e dey use show picture and build the picture again when you come back"
        ]
      },
      {
        title: "VPN and proxy clients",
        items: [
          "Manage SSH VPN, SOCKS5 proxy, WireGuard, Shadowsocks and OpenVPN profiles from home screen for Android and iOS",
          "SSH VPN carry TCP and DNS through saved SSH server, with domain routing; other UDP wey dem assign to SSH dey blocked. WireGuard and OpenVPN use their own route configuration",
          "SOCKS5 serve apps wey you configure to use the local proxy. Android fit run am together with another VPN; for iOS e stop when Mobile SSH enter background",
          "Import WireGuard .conf files, supported Shadowsocks ss:// links, or self-contained OpenVPN .ovpn profiles with checked server certificates",
          "Android support app selection; per-app VPN for iOS need device management. Android app selections no fit select iOS apps directly",
          "For Android, switch profiles or use Mobile SSH VPN Quick Settings tile to stop or start the VPN profile wey e remember; the tile no include SOCKS proxies",
          "Android allow one device VPN at a time; iOS allow one Mobile SSH VPN or proxy at a time. These clients no guarantee always-on or lockdown protection; Tailscale use im own separate app"
        ]
      },
      {
        title: "Remote Git tools",
        items: [
          "Open lazygit for separate SSH terminal on Android and iOS, using the current repository; iOS still accept path wey you enter yourself. Git and lazygit must dey installed for the server",
          "Optional delta diffs follow terminal colours for lazygit versions wey support am; your original shell remain open",
          "Android fit still open Git plugin wey you install separately for diffs, history, whole-file staging, commits, fetch, fast-forward pull and push; repositories stay for the server"
        ]
      },
      {
        title: "Browser inside the app",
        items: [
          "Open forwarded HTTP or HTTPS services inside Mobile SSH for Android and iOS; HTTPS still need valid certificate",
          "Android In-App Browser dey off by default: enable am under Settings → General. E add terminal link actions, page search, bookmarks, history, desktop mode and browser settings for each site"
        ]
      },
      {
        title: "Voice assistant (experimental, Android)",
        items: [
          "E dey off by default; enable am for Settings. Gemma 4 fit run for di phone itself: download model once from Hugging Face and speech go stay for di device, no voice server",
          "Ask about di server or di screen, open servers and sessions, hear wetin coding agent reply, or dictate prompt give am; commands wey no dey di short read-only check list need your yes",
          "You fit talk to Gemma even if terminal no open. Once you connect, use part of di name find tmux session or socket, or ask Gemma to read wetin dey for screen without typing anything for terminal",
          "As Gemma dey read reply, di buttons to stop, continue, repeat or skip go show only when you fit use dem",
          "Or host voice for your own Linux SSH server, with Messages or Live conversation and di server assistant, Codex or Claude; terminal input and multiplexer changes need separate permission",
          "Gemma need supported 64-bit phone and separate model download of about 2.6–3.7 GB. Metered downloads need confirmation; Wi-Fi download dey pause if connection switch to metered network",
          "Continue paused conversation from Voice page, notification or headset Play. If another app audio cause the pause, conversation go resume when that audio finish",
          "Ask Gemma make e read your draft, tell you the name of the current tmux socket or read wetin another session show without switching session",
          "If Voice hold Enter back, tap “Check am and send” before one minute pass. E go check the agent, terminal and draft before e send Enter without typing the text again",
          "Gemma go leave memory after five minutes wey e no work, or one minute if Android need memory. Your next request go load am again by itself"
        ]
      },
      {
        "title": "Chat with coding agents (Android)",
        "items": [
          "Open Chat for Claude Code or Codex conversation wey already dey run for your server; follow current tmux pane or search and choose conversation by title",
          "Formatted replies get code wey you fit copy, tables, task lists and links. Your prompts dey highlighted, with previous/next controls",
          "Drag di scrollbar or tap one mark to go back to a prompt. You fit select and copy text from table",
          "Chat and terminal input share one draft. Send prompts and attach files after installing the agent hooks wey app offer; provider trust approval or reload fit still dey necessary",
          "Chat dey install small helper for server and need Python 3.8 or newer. E no dey launch or restart the coding agent",
          "You fit put up to 16 prompts for each pane while the agent dey work or dey wait for approval. Chat go send dem one by one to the original conversation",
          "If you change conversation or connection cut, Chat go pause the queue. Check the conversation and remove any prompt wey you no sure say e reach before you continue. If you close the pane or stop the app, the queue go clear",
          "Once you open Chat or Voice, keyboard corrections wey come late no go enter terminal"
        ]
      },
      {
        "title": "Prompt templates (experimental, Android)",
        "items": [
          "Dey off by default: enable Settings → General → Prompt templates, then open Prompts for Home or saved server menu",
          "Save prompt, server, project folder, Claude Code or Codex and time zone; schedule daily, weekdays, selected days or every 1–12 hours",
          "Runs na read-only, and dem need Python 3.8 or newer, cron and agent wey don sign in for server. App dey install helper and one crontab entry",
          "Sync templates and results through SSH, check output and status, or choose Run now, Pause and Remove from server. Gemma model wey you download fit draft or revise prompt",
          "Templates dey encrypted for phone and dem no enter backups. Turning feature off no dey stop server schedules; remove dem from server first"
        ]
      },
      {
        title: "Voice helper (iOS)",
        items: [
          "SSH voice service wey dey server · E dey use Mobile SSH voice service for this terminal server. If you enable am, the helper fit read this terminal, but for this version e no fit type commands or change server.",
          "For this device · For iOS 26 or newer, once you download di model, Apple Intelligence fit answer for your device for languages wey e support. You fit stop di reply anytime. Follow-up fit use up to six complete questions and answers.",
          "Ask offline helper · Siri fit open di helper. Di separate action for offline question no fit see your terminal. Siri fit process wetin you talk online.",
          "Private beta for TestFlight · Show wetin dey for terminal → Read am out loud. Read or select di latest text wey show for screen without language model or voice server. Open di helper again after you reconnect."
        ]
      }
    ],
    security:
      "Security note: di current app dey store saved server and credential record local for di device (secrets dey stay inside di system Keychain for iOS). No cloud sync. Use strong screen lock to protect device, and no save credential on shared device."
  },
  compare: {
    metaTitle: "Compare SSH apps for phone | Mobile SSH",
    metaDescription:
      "Compare Mobile SSH with Termius, ConnectBot, ServerBox, Blink Shell and Termux. See serial terminals and coding agents wey you fit use for phone.",
    eyebrow: "Mobile SSH options",
    h1: "Compare SSH apps for phone",
    intro:
      "ConnectBot for Android and Blink Shell for iOS dey support SSH and Mosh. ServerBox dey monitor server, Termius let team members share host, and Termux dey run Linux tools for Android. See how each app take compare with Mobile SSH.",
    need: "Need",
    compareWith: "Compare Mobile SSH with",
    allApps: "All di apps",
    rows: [
      {
        need: "Main purpose",
        mobileSsh: "SSH, SFTP, VNC and tmux dey for Android and iOS. For Android, you fit also chat with coding agents and use serial consoles.",
        termux: "Android terminal emulator and Linux environment wit APT packages.",
        termius: "You fit use SSH, SFTP, Mosh and Telnet for phone and computer. Your server must support Mosh before you fit use am.",
        connectbot: "SSH and Mosh app for Android wey anybody fit see the source code.",
        serverbox: "Monitor server with SSH and Mosh terminals.",
        blink: "Use SSH, Mosh and Unix tools wey dey your iPhone or iPad."
      },
      {
        need: "Setup style",
        mobileSsh: "Save server and credentials, choose jump hosts if you need dem, then connect with server identity checks before login.",
        termux: "Install packages like OpenSSH, set up shell tools, work from Linux-like command line.",
        termius: "Starter dey save your connections for local vault for free. Pro fit sync dem across your devices and Team give una vault wey una fit share.",
        connectbot: "Save the server and check im key.",
        serverbox: "Add server with SSH or use ServerBox Monitor.",
        blink: "Save server or run ssh straight."
      },
      {
        need: "Mobile terminal control",
        mobileSsh: "Use two fingers zoom or use external keyboard. For Android and recent iOS beta, you fit hide toolbar and extra keys one by one for full screen.",
        termux: "Powerful terminal environment; behavior depend on di tool and config wey you install.",
        termius: "Mobile keyboard add-on, gesture, tab, autocomplete, snippet and polished terminal UX.",
        connectbot: "Make Ctrl, Esc and arrow keys stay for screen.",
        serverbox: "Tap modifier key twice to lock am. You fit set how much terminal history to keep.",
        blink: "Change wetin keys dey do and set your own shortcuts."
      },
      {
        need: "File transfer",
        mobileSsh: "Dual-pane SFTP, folder history wey knows tmux, remote file sharing and incoming shared files for both platforms; iOS fit remember external Files folder.",
        termux: "Use command-line tool like scp, sftp, rsync, or installed file utility.",
        termius: "Built-in SFTP and host/key management.",
        connectbot: "Use ZMODEM send and receive files through SSH.",
        serverbox: "Paste picture to upload am and put di path for terminal, or use SFTP browse files.",
        blink: "Use SFTP inside Files app or run scp."
      },
      {
        need: "Multi-session work",
        mobileSsh: "Up to eight panes. Turn Android phone sideways to compare sessions. When SSH connect again, Android and private iOS beta go drop keys wey never send.",
        termux: "Use multiplexer like tmux inside Termux or remote shell.",
        termius: "Tab and split-view workflow, depending on platform and plan.",
        connectbot: "Switch between terminals wey you don open.",
        serverbox: "Split screen and type for many panes at once.",
        blink: "Open tabs and different windows for iPad."
      },
      {
        need: "Data model",
        mobileSsh: "Profiles and login details dey your device. Both apps fit back up settings and VPN profiles. Di list of SSH hosts wey you trust stays for di device.",
        termux: "Linux-like file system and package inside di Termux app environment.",
        termius: "Encrypted vault for host, key, snippet, forwarding rule, known hosts and team sharing.",
        connectbot: "Server settings dey your phone and Android fit back them up.",
        serverbox: "Backup wey get encryption and sync through WebDAV or iCloud.",
        blink: "You fit sync servers wey you save through iCloud."
      },
      {
        need: "Best fit",
        mobileSsh: "You want simple app for Android or iOS to connect server, transfer file and keep session alive.",
        termux: "You want full command-line environment for Android, and you comfortable to install and config package.",
        termius: "You want cross-device sync, polished productivity, vault and collaboration.",
        connectbot: "Check server sharp sharp and open SSH tunnels for Android.",
        serverbox: "See how much resources server dey use and manage containers.",
        blink: "Write code for iPad with external keyboard."
      }
    ],
    cards: [
      {
        title: "Pick Mobile SSH wen",
        body: "You want direct SSH access from your phone or tablet — Android or iOS — witout setting up full Linux environment or cloud-synced account model. E good well well for saved server, SFTP, tmux session, and fast local tunnel workflow."
      },
      {
        title: "Pick Termux wen",
        body: "You need package management, shell, compiler, scripting, rsync, curl, Git, Python, Node.js or oda Linux-style tool direct on di Android device."
      },
      {
        title: "Pick Termius wen",
        body: "You want commercial, cross-platform SSH workspace wit encrypted vault sync, team sharing, keychain management, snippet, and one consistent app on plenty device."
      }
    ],
    alternativesHeading: "Which terminal go fit your work?",
    hardwareHeading: "Serial terminals for Android",
    alternatives: {
      connectbot: "For Android, ConnectBot get Mosh and Mobile SSH get Eternal Terminal to keep session alive when you change network. Each one need im own software for server.",
      serverbox: "ServerBox get monitoring, Docker and controls for tmux panes. For Mobile SSH, Android and recent iOS beta fit share session labels wey you fit search if dem use di same tmux socket.",
      blink: "Blink Shell dey sync SFTP locations with Files for iPhone and iPad. For recent Mobile SSH beta, pull down one SFTP pane to refresh only dat side.",
      serialUsb: "Serial USB Terminal get console wey dey work line by line for microcontroller wey you connect with USB. Mobile SSH sef support USB/UART for Android. You fit set baud rate, parity and stop bits.",
      serialBluetooth: "Mobile SSH fit connect to Bluetooth Classic SPP device wey you don pair for Android. For BLE UART, check if Serial Bluetooth Terminal support your adapter."
    },
    sources: "Where di info come from",
    yes: "Yes",
    no: "No",
    featureHeading: "Feature by feature",
    featureRows: [
      { category: "Connection",       feature: "E dey run on Android and iOS",                mobile: "yes",     termux: "Android just",  termius: "yes", connectbot: "Android", serverbox: "yes", blink: "iOS / iPadOS" },
      { category: "Connection",       feature: "Saved server profile",                       mobile: "yes",     termux: "via ssh config", termius: "yes", connectbot: "yes", serverbox: "yes", blink: "yes" },
      { category: "Connection",       feature: "Search saved servers",                        mobile: "yes",     termux: "no",            termius: "yes", connectbot: "yes", serverbox: "yes", blink: "Dem no mention am" },
      { category: "Connection",       feature: "Server folders / groups",                     mobile: "yes",     termux: "no",            termius: "yes", connectbot: "Dem no mention am", serverbox: "Tags", blink: "Dem no mention am" },
      { category: "Connection",       feature: "Search-first Add Session picker",             mobile: "Android", termux: "no",            termius: "no", connectbot: "Dem no mention am", serverbox: "yes", blink: "Dem no mention am" },
      { category: "Connection",       feature: "Plenty address per server (LAN/VPN roaming)", mobile: "yes",     termux: "no",            termius: "no", connectbot: "Dem no mention am", serverbox: "yes", blink: "Dem no mention am" },
      { category: "Connection",       feature: "Reusable credential record",                  mobile: "yes",     termux: "no",            termius: "yes", connectbot: "SSH keys", serverbox: "yes", blink: "SSH keys" },
      { category: "Connection",       feature: "Home screen dey list wetin you fit resume",   mobile: "yes",     termux: "no",            termius: "partial", connectbot: "partial", serverbox: "Workspaces", blink: "Dem no mention am" },
      { category: "Connection",       feature: "Offline tmux session list (no need connection)", mobile: "yes",  termux: "no",            termius: "no", connectbot: "Dem no mention am", serverbox: "Dem no mention am", blink: "Dem no mention am" },
      { category: "Connection",       feature: "Server name wey dey show instead of address", mobile: "yes",     termux: "via ssh config",            termius: "yes", connectbot: "yes", serverbox: "yes", blink: "yes" },
      { category: "Connection",       feature: "Login log",                                   mobile: "yes",     termux: "no",            termius: "Pro", connectbot: "Dem no mention am", serverbox: "yes", blink: "Dem no mention am" },
      { category: "Connection",       feature: "Teleport proxy transport (experimental)",     mobile: "Android", termux: "no",            termius: "no", connectbot: "Dem no mention am", serverbox: "Dem no mention am", blink: "Dem no mention am" },
      { category: "Connection",       feature: "IPv6 host and forward destination",           mobile: "yes",     termux: "yes",           termius: "partial", connectbot: "partial", serverbox: "Dem no mention am", blink: "Dem no mention am" },
      { category: "Connection", feature: "Serial terminal", mobile: "Android · USB/UART", termux: "termux-usb + extra tools", termius: "Android", connectbot: "Dem no mention am", serverbox: "Proxmox VE / libvirt", blink: "Dem no mention am" },
      { category: "Connection", feature: "Bluetooth Classic serial (devices wey you don pair, SPP)", mobile: "Android", termux: "Dem no mention am", termius: "Dem no mention am", connectbot: "Dem no mention am", serverbox: "Dem no mention am", blink: "Dem no mention am" },
      { category: "Connection", feature: "Telnet (e no encrypt data)", mobile: "Android", termux: "BusyBox", termius: "yes", connectbot: "yes", serverbox: "Dem no mention am", blink: "Dem no mention am" },
      { category: "Connection", feature: "USB HID reports for hex", mobile: "Android", termux: "termux-usb + extra tools", termius: "Dem no mention am", connectbot: "Dem no mention am", serverbox: "Dem no mention am", blink: "Dem no mention am" },
      { category: "Connection", feature: "Wetin you fit use if network slow", mobile: "Mode for slow connection (e dey on by default for Android)", termux: "ssh -C / Mosh", termius: "Mosh", connectbot: "Mosh", serverbox: "Mosh", blink: "Mosh" },
      { category: "Terminal",         feature: "SSH terminal",                                mobile: "yes",     termux: "via OpenSSH",   termius: "yes", connectbot: "yes", serverbox: "yes", blink: "yes" },
      { category: "Terminal",         feature: "xterm-256color emulation",                    mobile: "yes",     termux: "yes",           termius: "yes", connectbot: "yes", serverbox: "xterm_plus", blink: "yes" },
      { category: "Terminal",         feature: "Scrollback wey you fit set (1k–50k lines)",   mobile: "you fit configure am · Terminals share memory limit for Android",     termux: "you fit configure am", termius: "partial", connectbot: "you fit configure am", serverbox: "you fit configure am", blink: "Dem no mention am" },
      { category: "Terminal", feature: "Read terminal output aloud", mobile: "Gemma (Android) · private iOS beta", termux: "termux-tts-speak", termius: "Dem no mention am", connectbot: "Dem no mention am", serverbox: "Screen reader", blink: "Dem no mention am" },
      { category: "Terminal",         feature: "Search inside terminal (scrollback)",         mobile: "yes",     termux: "no",            termius: "no", connectbot: "partial", serverbox: "Dem no mention am", blink: "Dem no mention am" },
      { category: "Terminal",         feature: "Extra key row (ESC/TAB/CTRL/…)",              mobile: "yes",     termux: "yes",           termius: "yes", connectbot: "yes", serverbox: "yes", blink: "yes" },
      { category: "Terminal",         feature: "Pinch-to-zoom text sizing",                   mobile: "yes",     termux: "yes",           termius: "yes", connectbot: "yes", serverbox: "Dem no mention am", blink: "yes" },
      { category: "Terminal",         feature: "Double-tap pane to fullscreen",               mobile: "yes",     termux: "no",            termius: "no", connectbot: "Dem no mention am", serverbox: "partial", blink: "Dem no mention am" },
      { category: "Terminal",         feature: "URL wey fit tap for terminal output",         mobile: "yes",     termux: "partial",       termius: "yes", connectbot: "yes", serverbox: "Dem no mention am", blink: "partial" },
      { category: "Terminal",         feature: "Text selection: copy / share / select all",   mobile: "yes",     termux: "yes",           termius: "yes", connectbot: "partial", serverbox: "partial", blink: "partial" },
      { category: "Terminal",         feature: "Hardware / Bluetooth keyboard support",       mobile: "yes",     termux: "yes",           termius: "yes", connectbot: "yes", serverbox: "yes", blink: "yes" },
      { category: "Terminal",         feature: "Shell integration (OSC 133)",                 mobile: "yes",     termux: "no",            termius: "no", connectbot: "Dem no mention am", serverbox: "yes", blink: "Dem no mention am" },
      { category: "Terminal",         feature: "Inline images (Kitty graphics)",              mobile: "yes",     termux: "no",            termius: "no", connectbot: "yes", serverbox: "Dem no mention am", blink: "Dem no mention am" },
      { category: "Terminal",         feature: "Mosaic glyphs wey di app dey draw (chafa, ANSI art)", mobile: "yes", termux: "e depend on font", termius: "no", connectbot: "Dem no mention am", serverbox: "Dem no mention am", blink: "Dem no mention am" },
      { category: "Terminal",         feature: "Tap dey act like click for mouse-mode TUI",   mobile: "yes", termux: "yes",           termius: "no", connectbot: "partial", serverbox: "Dem no mention am", blink: "partial" },
      { category: "Terminal",         feature: "Nerd Font / powerline glyph rendering",       mobile: "yes",     termux: "you fit configure am", termius: "partial", connectbot: "you fit configure am", serverbox: "you fit configure am", blink: "you fit configure am" },
      { category: "Sessions",         feature: "Plenty SSH session same time",                mobile: "up to 8", termux: "yes",       termius: "yes", connectbot: "yes", serverbox: "yes", blink: "yes" },
      { category: "Sessions",         feature: "Grid pane layout",                            mobile: "yes",     termux: "via tmux",      termius: "Tabs and split screen", connectbot: "Dem no mention am", serverbox: "yes", blink: "iPadOS Split View" },
      { category: "Sessions",         feature: "tmux-friendly scroll",                        mobile: "yes",     termux: "yes",           termius: "no", connectbot: "Dem no mention am", serverbox: "partial", blink: "tmux (mouse on)" },
      { category: "Sessions",         feature: "tmux reattach hint on reconnect",             mobile: "yes",     termux: "no",            termius: "no", connectbot: "Dem no mention am", serverbox: "E dey attach by itself", blink: "tmux attach" },
      { category: "Sessions",         feature: "Agent alerts (Claude Code / Codex)",          mobile: "yes",     termux: "no",            termius: "no", connectbot: "Dem no mention am", serverbox: "OSC 7501", blink: "Dem no mention am" },
      { category: "Sessions", feature: "Queue follow-up messages for Claude Code or Codex inside Chat", mobile: "Android · 16 for each pane", termux: "Dem no mention am", termius: "Dem no mention am", connectbot: "Dem no mention am", serverbox: "Dem no mention am", blink: "Dem no mention am" },
      { category: "Sessions",         feature: "Ongoing notification wit session list",       mobile: "Android", termux: "partial",       termius: "no", connectbot: "Android", serverbox: "Android", blink: "Dem no mention am" },
      { category: "Sessions",         feature: "Foreground service & wake lock",              mobile: "Android", termux: "yes",           termius: "partial", connectbot: "Android", serverbox: "Android", blink: "Dem no mention am" },
      { category: "Sessions",         feature: "Auto-reconnect wit backoff",                  mobile: "yes",     termux: "via autossh",   termius: "yes", connectbot: "E dey connect again by itself", serverbox: "E dey connect again by itself", blink: "Dem no mention am" },
      { category: "Files",            feature: "Built-in SFTP file transfer UI",              mobile: "yes",     termux: "no",            termius: "yes", connectbot: "Z-Modem (no SFTP)", serverbox: "yes", blink: "Files.app" },
      { category: "Files",            feature: "Dual-pane local + remote browser",            mobile: "yes",     termux: "no",            termius: "yes", connectbot: "Dem no mention am", serverbox: "partial", blink: "Dem no mention am" },
      { category: "Files",            feature: "Upload / download queue",                     mobile: "yes",     termux: "no",            termius: "yes", connectbot: "Dem no mention am", serverbox: "partial", blink: "Files.app" },
      { category: "Files",            feature: "Remote rename / delete / create",             mobile: "yes",     termux: "sftp",            termius: "yes", connectbot: "via CLI", serverbox: "yes", blink: "Files.app" },
      { category: "Files",            feature: "Remote file permissions view",                mobile: "yes",     termux: "sftp (ls -l)",            termius: "Dem no mention am", connectbot: "via CLI", serverbox: "yes", blink: "via CLI" },
      { category: "Files",            feature: "Sort by name or date per host",               mobile: "yes",     termux: "no",            termius: "partial", connectbot: "Dem no mention am", serverbox: "Dem no mention am", blink: "Dem no mention am" },
      { category: "Tunnels",          feature: "Local port forwarding",                       mobile: "yes",     termux: "via CLI",       termius: "yes", connectbot: "yes", serverbox: "yes", blink: "yes" },
      { category: "Tunnels",          feature: "Saved tunnels wit server profile",            mobile: "yes",     termux: "via ssh config", termius: "yes", connectbot: "yes", serverbox: "yes", blink: "LocalForward" },
      { category: "Tunnels",          feature: "Runtime add / remove tunnels",                mobile: "yes",      termux: "OpenSSH (ssh -O)",            termius: "yes", connectbot: "yes", serverbox: "Dem no mention am", blink: "ControlMaster" },
      { category: "Keys",             feature: "Password login",                              mobile: "yes",     termux: "yes",           termius: "yes", connectbot: "yes", serverbox: "yes", blink: "yes" },
      { category: "Keys",             feature: "Private key login",                           mobile: "yes",     termux: "yes",           termius: "yes", connectbot: "yes", serverbox: "yes", blink: "yes" },
      { category: "Keys",             feature: "Key generation on device",                    mobile: "yes",     termux: "via ssh-keygen", termius: "yes", connectbot: "yes", serverbox: "yes", blink: "yes" },
      { category: "Keys",             feature: "Share / save generated public key",           mobile: "yes",     termux: "yes",           termius: "yes", connectbot: "yes", serverbox: "Dem no mention am", blink: "ssh-copy-id" },
      { category: "Backup",           feature: "Export / import server backup",               mobile: "yes",     termux: "via termux-backup", termius: "Pro cloud vault", connectbot: "JSON", serverbox: "yes", blink: "iCloud (Sync if you like)" },
      { category: "Backup",           feature: "Encrypted local backup file",                 mobile: "yes",     termux: "no",            termius: "no", connectbot: "Dem no mention am", serverbox: "yes", blink: "Dem no mention am" },
      { category: "Backup",           feature: "No account needed",                           mobile: "yes",     termux: "yes",           termius: "partial", connectbot: "yes", serverbox: "yes", blink: "yes" },
      { category: "Privacy & cost",   feature: "Free SSH, SFTP and local port forwarding",                              mobile: "yes",     termux: "OpenSSH",           termius: "Starter", connectbot: "SSH + Tunnels", serverbox: "yes", blink: "Try am for free" },
      { category: "Privacy & cost",   feature: "No ads",                                      mobile: "yes",     termux: "yes",           termius: "yes", connectbot: "yes", serverbox: "yes", blink: "Dem no mention am" },
      { category: "Privacy & cost",   feature: "Analytics opt-out",                           mobile: "yes", termux: "no analytics",  termius: "partial", connectbot: "GitHub · no analytics", serverbox: "yes", blink: "Dem no mention am" },
      { category: "Privacy & cost",   feature: "Local-only data (no cloud sync)",             mobile: "yes",     termux: "yes",           termius: "Starter", connectbot: "Backup (Android)", serverbox: "Sync if you like", blink: "Sync if you like" },
      { category: "Privacy & cost",   feature: "Secure screen (block screen capture)",        mobile: "Android · iOS (recording and mirroring)",     termux: "no",            termius: "no", connectbot: "Dem no mention am", serverbox: "Dem no mention am", blink: "Dem no mention am" },
      { category: "Sessions",         feature: "Eternal Terminal (sessions wey no dey die)",  mobile: "yes",     termux: "via CLI",       termius: "no", connectbot: "Dem no mention am", serverbox: "Dem no mention am", blink: "Dem no mention am" },
      { category: "Sessions",         feature: "Auto-install etserver over SSH",              mobile: "yes",     termux: "no",            termius: "no", connectbot: "Dem no mention am", serverbox: "Dem no mention am", blink: "Dem no mention am" },
      { category: "Sessions",         feature: "tmux session manager",                        mobile: "yes",     termux: "via CLI",       termius: "no", connectbot: "via CLI", serverbox: "yes", blink: "via CLI" },
      { category: "Sessions", feature: "Find tmux session by label", mobile: "Android · iOS (TestFlight)", termux: "Dem no mention am", termius: "Dem no mention am", connectbot: "Dem no mention am", serverbox: "Dem no mention am", blink: "Dem no mention am" },
      { category: "Sessions",         feature: "herdr and Zellij session manager",            mobile: "yes"    , termux: "via CLI",       termius: "no", connectbot: "via CLI", serverbox: "via CLI", blink: "via CLI" },
      { category: "Sessions",         feature: "One-tap reply to agent wey block",            mobile: "yes",     termux: "no",            termius: "no", connectbot: "Dem no mention am", serverbox: "Dem no mention am", blink: "Dem no mention am" },
      { category: "Plugins",          feature: "Plugin support",                              mobile: "yes",     termux: "via packages",  termius: "no", connectbot: "Dem no mention am", serverbox: "yes", blink: "Dem no mention am" },
      { category: "Plugins",          feature: "Plugin catalog wey dey install on demand",    mobile: "yes",     termux: "no",            termius: "no", connectbot: "Dem no mention am", serverbox: "yes", blink: "Dem no mention am" }
    ],
    agentAppsHeading: "Mobile SSH vs AI coding-agent app dem",
    agentAppsIntro:
      "Mobile SSH dey connect straight through SSH. Android and iOS dey share tmux session labels if dem use the same server and socket. For Android Chat, you fit line up more messages while Claude Code or Codex dey work or wait for you to approve something. Chat dey send dem one by one to the same conversation. If you change conversation or connection cut, the queue go pause.",
    agentAppsRows: [
      { feature: "Chat with agent or follow wetin e dey do live", mobile: "Android · Claude Code, Codex", cursor: "yes", copilot: "yes", chatgpt: "yes", claude: "yes", onepilot: "yes", happy: "yes", moshi: "Pro", orca: "yes", t3code: "yes", paseo: "yes" },
      { feature: "Line up more messages while agent dey busy", mobile: "Android · 16 for each pane", cursor: "Grok Build TUI", copilot: "Copilot CLI", chatgpt: "Codex Remote", claude: "claude.ai/code", onepilot: "Docs no talk am", happy: "Happy Agent", moshi: "Cursor CLI · Pro", orca: "Chat", t3code: "yes", paseo: "yes" },
      { feature: "E dey work with different coding agents", mobile: "yes", cursor: "Grok Build", copilot: "Copilot, Claude, Codex", chatgpt: "Codex just", claude: "Claude Code just", onepilot: "yes", happy: "Claude Code, Codex, Gemini, Grok + ACP", moshi: "yes", orca: "yes", t3code: "Providers wey e support", paseo: "Providers wey e support + ACP" },
      { feature: "E dey run for your own machine (no be vendor cloud)", mobile: "yes", cursor: "Grok Build TUI", copilot: "Copilot CLI", chatgpt: "Codex Remote", claude: "Remote Control", onepilot: "yes", happy: "yes", moshi: "yes", orca: "yes", t3code: "yes", paseo: "yes" },
      { feature: "Direct SSH — no cloud relay", mobile: "yes", cursor: "no", copilot: "no", chatgpt: "no", claude: "no", onepilot: "yes", happy: "no", moshi: "yes", orca: "no", t3code: "Only for computer", paseo: "Only for computer/CLI" },
      { feature: "General SSH terminal (run any command)", mobile: "yes", cursor: "no", copilot: "no", chatgpt: "no", claude: "no", onepilot: "yes", happy: "no", moshi: "yes", orca: "Terminal for computer wey you pair", t3code: "Terminal for host wey you pair", paseo: "Terminal through daemon" },
      { feature: "SFTP file transfer", mobile: "yes", cursor: "no", copilot: "no", chatgpt: "no", claude: "no", onepilot: "Docs no talk am", happy: "no", moshi: "Docs no agree", orca: "Only for computer", t3code: "Docs no talk am", paseo: "Docs no talk am" },
      { feature: "Local port forwarding", mobile: "yes", cursor: "Docs no talk am", copilot: "Docs no talk am", chatgpt: "no", claude: "no", onepilot: "yes", happy: "no", moshi: "Dev previews (Pro)", orca: "Only for computer", t3code: "Only for computer", paseo: "Preview for HTTP services" },
      { feature: "tmux session manager", mobile: "yes", cursor: "Docs no talk am", copilot: "Docs no talk am", chatgpt: "no", claude: "no", onepilot: "Docs no talk am", happy: "no", moshi: "Pro", orca: "Docs no talk am", t3code: "Docs no talk am", paseo: "Docs no talk am" },
      { feature: "E dey work wit agent wey you install yourself", mobile: "yes", cursor: "Grok Build", copilot: "Copilot CLI", chatgpt: "Codex", claude: "Claude Code", onepilot: "yes", happy: "yes", moshi: "yes", orca: "yes", t3code: "yes", paseo: "yes" },
      { feature: "Agent alerts (when agent wey connect need your input)", mobile: "yes", cursor: "yes", copilot: "Docs no talk am", chatgpt: "yes", claude: "yes", onepilot: "yes", happy: "yes", moshi: "yes", orca: "yes", t3code: "T3 Connect account", paseo: "yes" },
      { feature: "One-tap approve/deny for agent prompt", mobile: "yes", cursor: "Allow once (TUI)", copilot: "Copilot CLI", chatgpt: "yes", claude: "yes", onepilot: "Claude Code", happy: "yes", moshi: "Pro after trial finish", orca: "Agents wey e supports", t3code: "yes", paseo: "Agents wey e support" },
      { feature: "No server or SSH setup at all", mobile: "no", cursor: "Cloud Agents", copilot: "yes", chatgpt: "Codex Cloud", claude: "claude.ai/code", onepilot: "no", happy: "Pair with computer", moshi: "no", orca: "Pair with computer", t3code: "Server + pairing", paseo: "Daemon + pairing" },
      { feature: "Android and iOS", mobile: "yes", cursor: "yes", copilot: "yes", chatgpt: "yes", claude: "yes", onepilot: "iOS just", happy: "yes", moshi: "yes", orca: "yes", t3code: "yes", paseo: "yes" },
      { feature: "No need account", mobile: "yes", cursor: "no", copilot: "no", chatgpt: "no", claude: "no", onepilot: "yes", happy: "yes", moshi: "yes", orca: "LAN/Tailscale; Relay need account", t3code: "LAN/Tailscale; T3 Connect need account", paseo: "yes" },
      { feature: "No Pro paywall (all feature free)", mobile: "yes", cursor: "no", copilot: "Copilot Free · Chat", chatgpt: "free level", claude: "no", onepilot: "no", happy: "free level", moshi: "no", orca: "yes", t3code: "free level", paseo: "yes" },
      { feature: "Open source", mobile: "Apache 2.0", cursor: "no", copilot: "no", chatgpt: "no", claude: "no", onepilot: "no", happy: "MIT", moshi: "no", orca: "MIT", t3code: "MIT", paseo: "Apache 2.0" }
    ],
    agentAppsNote:
      "Chat need Python 3.8 or newer for your server. If you wan send message or file, you go need agent hooks too. Happy, Orca, T3 Code and Paseo dey connect to another program wey you install. With ChatGPT (Codex Remote) or Claude (Remote Control), you fit control that app own agent as e dey run for your computer.",
    agentAppsSourcesNote: "Grok Build (Cursor) need plan wey get Cloud Agents. Remote Control fit run tools for your computer. For GitHub Mobile, you fit approve request wey come from Copilot CLI session for your computer. If your organisation allow am, paid Copilot plan fit run tasks for cloud, use GitHub Actions runner wey you host yourself and let you try Claude and Codex before dem fully launch. Moshi list SFTP for Google Play, and their docs show how to upload with SCP. People wey provide the agents fit charge you separately. We check am on 31 December 2026.",
  },
  privacy: {
    metaTitle: "Privacy Policy | Mobile SSH",
    metaDescription:
      "How Mobile SSH handles saved data, server identities, backups, SSH and VPN traffic, files, voice, prompt templates, analytics and permissions for Android and iOS.",
    eyebrow: "Privacy",
    h1: "Privacy Policy",
    intro:
      "Mobile SSH stores its setup for your device and connects to servers and services wey you choose. E no need Mobile SSH account or cloud sync. Optional VPN clients for Android and iOS still route selected device traffic through di servers wey you configure. For Android, di experimental voice assistant fit run speech model for your phone, and experimental prompt templates fit run for your own servers on schedule; both of dem go stay off until you turn dem on.",
    sections: [
      {
        heading: "Information wey dey store on your device",
        body: "Saved data include server profiles, credentials, private keys, host identities, jump hosts, tunnel rules, session snapshots, login history, file paths, folder-access grants and app settings. Android and iOS still dey store VPN/proxy setup and their secrets. iOS dey use Keychain for secrets. Android dey encrypt inventory with key wey Keystore protects, but e fit save am as plain text if encryption no dey available; WireGuard, Shadowsocks and OpenVPN profile storage must use encryption. Android cloud backup dey disabled. Optional debug logs dey stay local. Android still dey store prompt templates and drafts (encrypted), recent coding-agent Chat pages and prompt-run results (e dey keep dem reach 30 days, dem no dey enter backups), in-app browser bookmarks and history, cloud credentials wey you ask VPN setup make e remember (Keystore-encrypted, dem no dey give am to plugins), and any speech model wey you download."
      },
      {
        heading: "Information wey dey send over network",
        body: "SSH login goes to your configured servers and jump hosts after their identity checks. Terminal, SFTP, VNC and forwarded traffic go to endpoints wey you choose. Plugin catalogs and downloads contact their configured sources. Android and iOS VPN/proxy profiles fit send other apps traffic and DNS through your SSH, WireGuard, Shadowsocks or OpenVPN servers, based on di routes wey you choose. This traffic no dey go to Mobile SSH analytics or cloud storage. When you tap Download for on-device speech model, di app go collect di file from Hugging Face; Hugging Face go only receive normal download request, no be your voice, servers or credentials. With di optional VPN setup plugin, di app dey use di cloud credentials wey you enter to send requests wey dey create, check or delete servers straight from di phone go di cloud provider wey you choose."
      },
      { heading: "Direct connection dem (Android)", body: "Telnet dey send password and data without encryption. Use am only for network wey you trust. Di app no go use SSH login details wey you save." },
      { heading: "Voice assistant for Android (experimental)", body: "Di voice assistant na experimental and e dey off by default; e no go do anything until you enable am for Settings. Di microphone dey record only when conversation wey you start dey active, when you hold microphone button, or when you dey record voice profile; Android go show notification as long as conversation fit listen. With Gemma for dis phone, di phone itself dey recognise and answer speech: audio and transcripts no dey go Mobile SSH, voice server or Google. Commands wey Gemma suggest go run only for di server wey di conversation dey control, and only after you confirm dem, except one short list of read-only checks. Prompt wey you talk out for Claude Code or Codex go enter dat agent for your server only after you confirm am or tap Send; then di agent go handle am like prompt wey person type for im terminal, and e go send am to im provider under your account. Na text-to-speech voices wey dey your phone dey talk di replies; if one no dey, di app fit ask your phone speech engine make e download am. With voice server wey you run, audio, transcripts and replies dey go dat server: through your SSH connection if na di app set am up for one of your saved servers, or through encrypted (wss) connection if you type di address of custom voice server. Dat server fit send dem to speech or AI providers wey you configure there, under their own terms. If you use ElevenLabs speech, di phone dey use di API key wey you save for di ElevenLabs plugin to collect one-time token from ElevenLabs, and na only dat token e dey pass to your voice server, wey go send di reply text to ElevenLabs make e talk am. Android speech recognition and keyboard voice typing na your phone speech provider dey handle dem, and e fit use online services. Voice profile for voice matching dey go only your voice server and na there e dey stay. Voice audio no dey ever go analytics; debug recordings go include am only if you turn am on separately." },
      { heading: "Prompt templates for Android (experimental)", body: "Prompt templates na experimental feature wey go stay off until you turn am on for Settings. Di phone dey store templates encrypted and dem no dey enter backups. When saved server get templates, di app go install small helper for your home folder for dat server and add one marked line to your user crontab, wey dey run di helper every minute. Di helper dey keep copies of di templates and their run results for di server, and e dey run dem with di Claude Code or Codex command-line tool wey don already install and sign in there; dat tool dey send di prompt and di files wey e read to im provider under your account and dat provider terms. Runs na read-only. Di phone dey sync templates and read results over SSH when you connect, and e dey keep results encrypted reach 30 days. If you use Gemma write or change template, e dey happen for di phone. Remove am from server dey delete di helper and im crontab line, and e fit also delete di templates and run history wey dey di server. Mobile SSH no dey receive your templates, prompts or results." },
      { heading: "Coding-agent Chat for Android", body: "To show Claude Code or Codex conversations, di app dey upload small helper to your server and read di agents session files there over SSH. Di helper fit cache conversation pages for your home folder, and di phone dey keep recent pages for private app storage reach 30 days, outside backups. If you install agent hooks, di helper go add Mobile SSH entries to di agents hook settings for dat server. Text wey you send from Chat dey go dat agent for your server, and e go handle am like prompt wey person type for im terminal. Di message dem dey wait for pane memory until dem send or you remove dem. If you close di pane, di queue go clear." },
      { heading: "Cloud VPN setup for Android", body: "Di optional VPN setup plugin dey create WireGuard server for cloud account wey be your own. Na di app itself dey use di credentials wey you enter to sign requests to dat provider only; plugins no dey receive dem. If you choose make e remember dem, dem go dey stored with Android Keystore encryption for dis device. Di server, im configuration and any charges na your cloud account own until you delete dem. Exported client configuration or QR code get private key inside." },
      {
        heading: "File transfer and storage access",
        body: "File transfer uses folders and files wey you select, without broad storage permission. Android keeps access to di folder wey you grant. iOS fit use app folder or remember folder wey you choose for Files, and imports documents, photos and shared files through system controls. File provider wey you select fit store data for its own cloud. Opening or sharing file sends am to di app or destination wey you choose."
      },
      {
        heading: "Log and troubleshooting",
        body: "Di app records login attempts locally as you connect. Debug recording na optional: Android recorder warns say terminal diagnostics include every key wey you type, passwords too, and exports archive. iOS debug logs record connection addresses, failures, reconnects, network changes and tmux diagnostics. Check logs before you share dem; dem fit reveal server details and, for Android, secrets wey you type."
      },
      { heading: "Usage analytics", body: "For Android and iOS, you must agree first for each device. Backup no fit give permission. When you enable am, Mobile SSH for Android dey send feature interactions (including VPN/proxy use and terminal multiplexer type), connection diagnostics, app/OS versions, device model, language and temporary session ID through HTTPS to Aptabase to improve the app. iOS dey send similar device and session details when you open app, start connection, make key, change multiplexer or open remote desktop. E no report VPN use. Aptabase dey process the request IP address and User-Agent to get country/region and daily identifier wey use alias; e no dey store the original IP address or User-Agent with analytics. Events no include browsing traffic, DNS queries, server addresses, usernames, login credentials, commands, file contents, voice audio, transcripts, prompts or templates. All features dey work without analytics. If you switch analytics off for Settings, collection go stop, pending events go clear and di app go try cancel requests wey still dey go. Data wey Aptabase don receive go remain. See [Aptabase data processing agreement](https://aptabase.com/legal/dpa)." },
      {
        "heading": "Backups wey you export",
        "body": "Full backups for Android and iOS include inventory, app settings, VPN and proxy profiles and their secrets. Passphrase encrypts di file; without am, passwords and private keys dey plain text. You choose where to save or share am. SSH host trust, active sessions and system folder grants no dey included. Import preview shows di sections and security preferences wey go apply. Prompt templates, downloaded speech models, voice host settings, VPN setup credentials and cached Chat or run history no dey inside. Settings for slow connection mode and USB HID dey stay for di first phone. Android backup no carry dem."
      },
      {
        "heading": "VPN routing for Android",
        "body": "Device VPN routing needs Android consent and continues until you stop am or system ends am. Only one device VPN fit run at a time; local SOCKS proxy fit work with another VPN. SSH routing carries TCP and DNS, while other UDP assigned to SSH gets blocked. Stopping, switching or terminating di app ends di old VPN protection; Mobile SSH no provide always-on or lockdown guarantees."
      },
      { heading: "Voice helper (iOS)", body: "For local mode, wetin you talk and di replies stay for your device. Server mode dey send your message through SSH to your voice service. Sharing for wetin show for terminal dey on from start. Switch am off for private things. Siri fit open di helper. Di separate action for offline question no fit see your terminal. Siri fit process wetin you talk online." }
    ],
    permissionsHeading: "Permissions",
    permissions: [
      { label: "Internet", body: "e dey work for your SSH, file-transfer, desktop, VPN and plugin connections, plus analytics if enabled." },
      { label: "Wake lock and Wi-Fi lock", body: "use for Android to keep active SSH session alive while device dey sleep." },
      { label: "Foreground service and notifications", body: "use for Android to handle active connection for background; for iOS, notifications na for agent alerts." },
      { label: "File access", body: "you grant am through system folder, document and photo pickers; iOS fit remember external Files folder. Neither platform asks for blanket storage access." },
      {
        "label": "VPN consent (Android / iOS)",
        "body": "You must agree before built-in VPN client fit route device traffic. SOCKS-only proxy no occupy di device VPN slot. iOS go ask you separately before e install VPN setup. To restore backup no mean say you don agree to use VPN."
      },
      {
        "label": "USB and NFC (Android)",
        "body": "dem dey communicate with physical FIDO2 security key for enrollment or SSH signing, with USB access and touch/PIN confirmation when needed."
      },
      { label: "USB serial / UART · USB HID (Android)", body: "Android go ask for access to each USB adapter or HID device. Di app dey process HID report dem for di phone and clear di history wey show when you disconnect." },
      { label: "Bluetooth (Android)", body: "Nearby devices permission let you pick and connect to Bluetooth Classic SPP device wey you don pair. Di app no dey scan or ask for your location." },
      { label: "Microphone (Android)", body: "na only for voice conversations and push-to-talk wey you start, and to record voice profile. Notification go show as long as conversation fit listen." },
      { label: "Audio settings (Android)", body: "e dey use am play di assistant through di phone, speaker, headset or car audio." },
      { label: "Default assistant (Android, optional)", body: "if you choose Mobile SSH as di phone assistant, long press for headset fit start or continue conversation, even when di phone lock; conversation text go hide until you unlock." },
      { label: "Background data transfer (Android)", body: "e dey keep guided VPN setup running when you comot from im screen." },
      { label: "Microphone (iOS)", body: "Allow microphone and speech recognition for iOS Settings to use dictation, or type your message. SSH voice service wey dey server · Check the text before you send am. Dictation dey use Apple speech recognition and e fit send audio to Apple." }
    ],
    securityHeading: "Security responsibilities",
    securityBody:
      "Protect your device and exported backups. If you wan check new SSH host key yourself, turn off automatic trust for Android or iOS before you first connect. Check di fingerprint with your admin through channel wey you trust. Find why key change before you replace saved identity. Secure screen blocks screenshots and recording for Android; iOS hides app-switcher preview and recording/mirroring, but e no fit block manual screenshots.",
    contactHeading: "Contact",
    contactBody: "Support contact: [mobile.ssh.info@gmail.com](mailto:mobile.ssh.info@gmail.com)."
  },
  docsIndex: {
    metaTitle: "Documentation | Mobile SSH",
    metaDescription: "End-user documentation for Mobile SSH on Android and iOS.",
    eyebrow: "User guide",
    h1: "Mobile SSH documentation",
    intro:
      "Guides for SSH identity checks and jump hosts, terminals and VNC, multiplexer managers, SFTP, backups, local tunnels and Android VPN clients, with explanation of platform differences.",
    cards: [
      { slug: "getting-started",  title: "Getting started",   text: "Install, check server identities, set jump hosts and keys, and back up your setup." },
      { slug: "terminal",         title: "Terminal",          text: "Use terminal controls, tmux, herdr, Zellij, agent alerts and VNC desktops." },
      { slug: "file-transfer",    title: "File transfer",     text: "Transfer files, remember folders, and share files into sessions or other apps." },
      { slug: "port-forwarding",  title: "Port forwarding",   text: "Set up local tunnels and Android SSH VPN, SOCKS5, WireGuard, Shadowsocks and OpenVPN." },
      { slug: "troubleshooting",  title: "Troubleshooting",   text: "Find causes of identity, jump-host, terminal, transfer, backup and VPN problems." },
      {"slug":"cloud-vpn","title":"Cloud VMs and wg-easy","text":"Create VM wey get public IP, connect through SSH, then install wg-easy, with explanation for plugin availability and how to remove resources."}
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
    metaDescription: "About Mobile SSH: version, author, license, and open-source notice for di Android and iOS SSH client.",
    eyebrow: "About",
    h1: "About Mobile SSH",
    intro: "SSH, SFTP, VPN, VNC and multiplexer managers for Android and iOS, with local backups, checked server identities and jump hosts. Android still get hardware security-key support.",
    appHeading: "About di app",
    versionLabel: "Version",
    iosChannel: "Private beta for TestFlight",
    authorLabel: "Author",
    authorValue: "Dmitry Kozlov",
    licenseLabel: "License",
    licenseValue: "Apache 2.0",
    websiteLabel: "Website",
    privacyLabel: "Privacy policy",
    privacyLinkText: "Privacy policy",
    noticesHeading: "Open source notice",
    noticesIntro: "Mobile SSH dey use di open-source libraries and third-party components below; each one dey under im own license.",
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
    openvpnSourceBody: "We use OpenVPN 3 Core under MPL 2.0. Download the exact source code wey the licence cover, the dependency versions, licence texts and native build information.",
    openvpnSourceLabel: "Download source code archive",
    certificatesHeading: "Certificates",
    apkCertificateLabel: "Signing certificate for APK wey you install directly (PEM)",
    apkCertificateBody: "This public certificate show who sign the Mobile SSH APK wey you install directly. Google Play fit use another certificate sign downloads.",
    serverCertificateBody: "Get SSH and VPN server certificates from your server administrator or VPN provider. Check their fingerprints through channel wey you trust; this signing certificate no be VPN certificate authority.",
    signingHelpLabel: "Android app signing documentation",
    contactHeading: "Contact",
    contactBody: "Support contact: [mobile.ssh.info@gmail.com](mailto:mobile.ssh.info@gmail.com)."
  }
};
