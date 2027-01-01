export const otherTerminals = [
  { key: "connectbot", name: "ConnectBot", url: "https://connectbot.org/" },
  { key: "serverbox", name: "ServerBox", url: "https://serverbox.lolli.tech/" },
  { key: "blink", name: "Blink Shell", url: "https://blink.sh/" },
] as const;

// Both SSH tables and their app selectors use the same column order.
export const terminalApps = [
  { key: "mobile", name: "Mobile SSH" },
  { key: "termius", name: "Termius" },
  ...otherTerminals,
  { key: "termux", name: "Termux" },
] as const;

export const agentApps = [
  { key: "mobile", name: "Mobile SSH" },
  { key: "cursor", name: "Grok Build (Cursor)" },
  { key: "copilot", name: "GitHub Copilot" },
  { key: "chatgpt", name: "ChatGPT" },
  { key: "claude", name: "Claude" },
  { key: "onepilot", name: "Onepilot" },
  { key: "happy", name: "Happy" },
  { key: "moshi", name: "Moshi" },
  { key: "orca", name: "Orca" },
  { key: "t3code", name: "T3 Code" },
  { key: "paseo", name: "Paseo" },
] as const;

export const serialTerminals = [
  { key: "serialUsb", name: "Serial USB Terminal", url: "https://play.google.com/store/apps/details?id=de.kai_morich.serial_usb_terminal" },
  { key: "serialBluetooth", name: "Serial Bluetooth Terminal", url: "https://play.google.com/store/apps/details?id=de.kai_morich.serial_bluetooth_terminal" },
] as const;

export const terminalSources = [
  ...otherTerminals,
  { name: "ConnectBot · GitHub", url: "https://github.com/connectbot/connectbot/blob/main/CHANGELOG.md" },
  { name: "ConnectBot · Privacy", url: "https://connectbot.org/privacy/" },
  { name: "ServerBox · GitHub", url: "https://github.com/lollipopkit/ServerBox" },
  { name: "ServerBox · SSH", url: "https://serverbox.lollipopkit.com/docs/guides/ssh-terminal/" },
  { name: "ServerBox · SFTP", url: "https://serverbox.lollipopkit.com/docs/guides/sftp-file-manager/" },
  { name: "ServerBox · Changelog", url: "https://serverbox.lollipopkit.com/docs/changelog/" },
  { name: "ServerBox · Program Status", url: "https://serverbox.lollipopkit.com/docs/advanced/program-status/" },
  { name: "Blink Shell · SFTP", url: "https://docs.blink.sh/advanced/files-app" },
  { name: "Termux", url: "https://termux.dev/en/" },
  { name: "termux-usb", url: "https://github.com/termux/termux-api-package/blob/master/scripts/termux-usb.in" },
  { name: "termux-tts-speak", url: "https://github.com/termux/termux-api-package/blob/master/scripts/termux-tts-speak.in" },
  { name: "BusyBox", url: "https://github.com/termux/termux-packages/blob/master/packages/busybox/busybox.config" },
  { name: "OpenSSH", url: "https://man.openbsd.org/ssh" },
  { name: "sftp", url: "https://man.openbsd.org/sftp" },
  { name: "Mosh", url: "https://mosh.org/" },
  { name: "Termius (Android)", url: "https://play.google.com/store/apps/details?id=com.server.auditor.ssh.client" },
  { name: "Termius (Starter / Pro / Team)", url: "https://termius.com/pricing" },
  { name: "Termius (Firebase)", url: "https://termius.com/privacy-policy" },
] as const;

export const agentAppSources = [
  { name: "Cursor · Grok Build", url: "https://docs.grok.com/build/agents-window/cloud-agent/mobile" },
  { name: "Grok Build · Remote Control", url: "https://docs.grok.com/build/features/remote-control" },
  { name: "GitHub Mobile · Copilot", url: "https://docs.github.com/en/copilot/concepts/copilot-surfaces/copilot-on-github" },
  { name: "GitHub · Copilot CLI", url: "https://docs.github.com/en/copilot/concepts/agent-capabilities/agent-powered-workflows-and-operations/about-remote-control" },
  { name: "Copilot CLI · Agents", url: "https://docs.github.com/en/copilot/concepts/copilot-surfaces/copilot-cli" },
  { name: "GitHub · Claude, Codex", url: "https://docs.github.com/en/copilot/concepts/agent-capabilities/about-agents/about-third-party-coding-agents" },
  { name: "ChatGPT · Codex Remote", url: "https://openai.com/index/work-with-codex-from-anywhere/" },
  { name: "Codex Remote · Workflows", url: "https://developers.openai.com/blog/mastering-codex-remote-for-engineering" },
  { name: "Claude · Remote Control", url: "https://code.claude.com/docs/en/remote-control" },
  { name: "Claude Code · Cloud", url: "https://code.claude.com/docs/en/claude-code-on-the-web" },
  { name: "Onepilot", url: "https://apps.apple.com/us/app/onepilot-ssh-shell-terminal/id6759485908" },
  { name: "Happy", url: "https://happy.engineering/mobile-app/" },
  { name: "Happy · Agents", url: "https://happy.engineering/how-it-works/" },
  { name: "Moshi · Google Play", url: "https://play.google.com/store/apps/details?id=app.getmoshi.android" },
  { name: "Moshi · SCP", url: "https://getmoshi.app/compare/termius" },
  { name: "Moshi · Pro", url: "https://getmoshi.app/docs/subscription" },
  { name: "Moshi · Cursor CLI", url: "https://getmoshi.app/docs/chat-view-cursor" },
  { name: "Orca", url: "https://github.com/stablyai/orca/blob/main/docs/site/content/docs/mobile.mdx" },
  { name: "Orca · Native Chat", url: "https://github.com/stablyai/orca/blob/main/docs/site/content/docs/agents/native-chat.mdx" },
  { name: "T3 Code", url: "https://t3.codes/docs/remote-access" },
  { name: "T3 Code · Composer", url: "https://t3.codes/docs/composer" },
  { name: "Paseo", url: "https://paseo.sh/docs/server/remote-access" },
  { name: "Paseo · Changelog", url: "https://paseo.sh/changelog" },
] as const;
