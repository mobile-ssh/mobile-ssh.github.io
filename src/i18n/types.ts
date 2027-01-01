import type { agentApps, otherTerminals, serialTerminals, terminalApps } from "../data/comparison-sources";

export interface FeatureRow {
  title: string;
  text: string;
}

export interface FeatureGroup {
  title: string;
  items: string[];
}

type TerminalKey = typeof terminalApps[number]["key"];
type AgentKey = typeof agentApps[number]["key"];

export interface CompareRow extends Record<Exclude<TerminalKey, "mobile">, string> {
  need: string;
  mobileSsh: string;
}

export interface CompareCard {
  title: string;
  body: string;
}

export interface DocCard {
  slug: string;
  title: string;
  text: string;
}

/**
 * One row of the long-form manager demos: a sentence about what that
 * multiplexer's video shows, plus alt text for the Android and iOS takes.
 *
 * There is deliberately no `title` — the row is headed by the program's own
 * name (tmux, herdr, Zellij), which AGENTS.md lists among the names that are
 * never translated. The component supplies it.
 */
export interface MuxDemo {
  text: string;
  androidAlt: string;
  iosAlt: string;
}

/**
 * A single-platform feature demo. These are Android takes with no iOS
 * counterpart filmed yet, so unlike MuxDemo they carry one alt string.
 */
export interface FeatureDemo {
  title: string;
  text: string;
  androidAlt: string;
}

export interface Dict {
  meta: {
    siteName: string;
    languageLabel: string;
    languageSwitcher: string;
  };
  nav: {
    home: string;
    features: string;
    docs: string;
    compare: string;
    about: string;
    privacy: string;
    blog: string;
  };
  footer: {
    discordCommunity: string;
    tagline: string;
    documentation: string;
    comparison: string;
    privacy: string;
    contact: string;
    feedback: string;
    // Optional: link to the (English-only) closed-beta recruitment page.
    // Components fall back to English when a locale omits it.
    beta?: string;
  };
  home: {
    metaTitle: string;
    metaDescription: string;
    eyebrow: string;
    h1: string;
    intro: string;
    versionLine: string;
    ctaDocs: string;
    ctaPlay: string;
    // iOS install CTA (TestFlight public beta link).
    ctaIos: string;
    // Short platform captions used above the screenshot carousels and demo
    // videos ("Android" / "iOS — iPhone & iPad").
    platformAndroid: string;
    platformIos: string;
    advantagesHead: string;
    advantagesIntro: string;
    advantages: FeatureRow[];
    sectionAHead: string;
    sectionAIntro: string;
    features: FeatureRow[];
    multiHead: string;
    multiP1: string;
    multiP2: string;
    multiAlt: string;
    sftpHead: string;
    sftpBody: string;
    sftpCtaGuide: string;
    sftpCtaAll: string;
    sftpAlt: string;
    galleryHead: string;
    galleryIntro: string;
    galleryAlts: string[];
    // Alt text for the iOS screenshot carousel (same order as the iOS shots
    // in FeatureScreenshots.astro).
    galleryIosAlts: string[];
    carouselPrev: string;
    carouselNext: string;
    carouselDot: string;
    videoHead: string;
    videoIntro: string;
    videoAlt: string;
    videoIosAlt: string;
    // Responsive homepage promos combine demo UI with network illustrations.
    vpnHead: string;
    vpnBody: string;
    vpnAlt: string;
    vpnTranscriptLabel: string;
    vpnTranscript: string;
    vpnCtaGuide: string;
    vpnCtaProviders: string;
    carHead: string;
    carAlt: string;
    carTranscript: string;
    featuresPromoHead: string;
    featuresPromoAlt: string;
    featuresPromoTranscript: string;
    everydayHead: string;
    everydayAlt: string;
    everydayTranscript: string;
    // The per-multiplexer demos. `muxItems` is indexed positionally against a
    // fixed list of video files in FeatureVideos.astro, so its length is asserted in
    // translations.test.ts — it must stay at three (tmux, herdr, Zellij).
    muxHead: string;
    muxIntro: string;
    muxItems: MuxDemo[];
    // The Kitty-graphics demo, which is one Android take rather than a pair.
    // The single-platform feature demos. Like `muxItems`, `demoItems` is
    // indexed positionally against a fixed list of video files in FeatureVideos.astro,
    // so its length is asserted in translations.test.ts.
    demoHead: string;
    demoIntro: string;
    demoItems: FeatureDemo[];
    // The Kitty-graphics demo, which is one Android take rather than a pair.
    graphicsHead: string;
    graphicsBody: string;
    graphicsAlt: string;
    lightboxClose: string;
    lightboxPrev: string;
    lightboxNext: string;
    // Optional: hero "testers wanted" banner. Components fall back to English
    // when a locale omits these (the closed test runs in English).
    // Optional: note telling Android testers to open the Play opt-in link in a
    // mobile browser (the closed test may be missing inside the Google Play
    // app). Falls back to English when a locale omits it.
    compareHead: string;
    compareIntro: string;
    compareGuideTitle: string;
    compareGuideText: string;
    privacyTitle: string;
    privacyText: string;
  };
  features: {
    metaTitle: string;
    metaDescription: string;
    eyebrow: string;
    h1: string;
    intro: string;
    groups: FeatureGroup[];
    security: string;
  };
  compare: {
    metaTitle: string;
    metaDescription: string;
    eyebrow: string;
    h1: string;
    intro: string;
    need: string;
    compareWith: string;
    allApps: string;
    rows: CompareRow[];
    cards: CompareCard[];
    alternativesHeading: string;
    hardwareHeading: string;
    alternatives: Record<typeof otherTerminals[number]["key"] | typeof serialTerminals[number]["key"], string>;
    sources: string;
    yes: string;
    no: string;
    featureHeading: string;
    featureRows: ({ category: string; feature: string } & Record<TerminalKey, string>)[];
    // Second comparison: Mobile SSH vs apps built to run coding agents (Claude
    // Code / Codex) from your phone — both third-party clients and companions
    // and the native vendor apps (OpenAI's ChatGPT app runs Codex; Anthropic's
    // Claude app runs Claude Code). App names are proper nouns rendered in the
    // component; values are yes/no/short text.
    agentAppsHeading: string;
    agentAppsIntro: string;
    agentAppsRows: ({ feature: string } & Record<AgentKey, string>)[];
    agentAppsNote: string;
    agentAppsSourcesNote: string;
  };
  privacy: {
    metaTitle: string;
    metaDescription: string;
    eyebrow: string;
    h1: string;
    intro: string;
    sections: { heading: string; body: string }[];
    permissionsHeading: string;
    permissions: { label: string; body: string }[];
    securityHeading: string;
    securityBody: string;
    contactHeading: string;
    contactBody: string;
  };
  docsIndex: {
    metaTitle: string;
    metaDescription: string;
    eyebrow: string;
    h1: string;
    intro: string;
    cards: DocCard[];
  };
  docsNav: {
    home: string;
    gettingStarted: string;
    terminal: string;
    fileTransfer: string;
    portForwarding: string;
    troubleshooting: string;
    cloudVpn: string;
  };
  about: {
    metaTitle: string;
    metaDescription: string;
    eyebrow: string;
    h1: string;
    intro: string;
    appHeading: string;
    versionLabel: string;
    iosChannel: string;
    authorLabel: string;
    authorValue: string;
    licenseLabel: string;
    licenseValue: string;
    websiteLabel: string;
    privacyLabel: string;
    privacyLinkText: string;
    noticesHeading: string;
    noticesIntro: string;
    notices: { name: string; license: string; url?: string; licenseUrl: string }[];
    openvpnSourceHeading: string;
    openvpnSourceBody: string;
    openvpnSourceLabel: string;
    certificatesHeading: string;
    apkCertificateLabel: string;
    apkCertificateBody: string;
    serverCertificateBody: string;
    signingHelpLabel: string;
    contactHeading: string;
    contactBody: string;
  };
}
