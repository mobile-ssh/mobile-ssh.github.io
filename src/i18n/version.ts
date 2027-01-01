import { locales, type LocaleCode } from "./locales";

// Single source of truth for the Mobile SSH app versions surfaced on the site.
// Track app source versions; availability can vary by release track. Dicts carry templates with
// {count}, {version}, and {iosVersion} placeholders.
export const VERSION_NAME = "2.31";
export const VERSION_CODE = 82;
export const IOS_VERSION_NAME = "2.69";
export const IOS_VERSION_CODE = 306;
// The latest submission to external testing can still be in beta review.
export const IOS_PUBLIC_SUBMISSION = "2.67";
export const LANGUAGE_COUNT = locales.length;

// The Play listing, and the primary Android link: every "get the app" call to
// action points here.
export const PLAY_STORE_URL =
  "https://play.google.com/store/apps/details?id=io.github.mobile_ssh";

// Closed-test opt-in link, kept for /beta and for copy that is specifically
// about joining the test. It must be opened in a mobile browser with the Google
// account the tester will use. This is no longer the primary call to action —
// use PLAY_STORE_URL for that.
export const PLAY_STORE_BETA_URL =
  "https://play.google.com/apps/testing/io.github.mobile_ssh";

// The iOS app ships through TestFlight (public beta link); there is no public
// App Store listing yet, so this is the iOS install link the site carries.
export const TESTFLIGHT_URL = "https://testflight.apple.com/join/Ku4JtTEg";

// Version line on the About page — Latin digits and platform names are
// locale-independent (matches prior behavior across all locales).
export const versionDisplay = `Android ${VERSION_NAME} (${VERSION_CODE}) · iOS ${IOS_VERSION_NAME} (${IOS_VERSION_CODE})`;

// Replace each run of ASCII digits with the locale's default numbering
// system. Decimal/grouping separators are left as-is so "1.6" → "১.৬" in bn
// and "١.٦" in ar (digits localized, dot preserved), matching the original
// mixed-script rendering.
function localizeDigits(s: string, locale: LocaleCode): string {
  try {
    return s.replace(/\d+/g, (m) =>
      Number(m).toLocaleString(locale, { useGrouping: false }),
    );
  } catch {
    return s;
  }
}

export function renderVersionLine(template: string, locale: LocaleCode): string {
  return template
    .replace("{count}", localizeDigits(String(LANGUAGE_COUNT), locale))
    .replace("{version}", localizeDigits(VERSION_NAME, locale))
    .replace("{iosVersion}", localizeDigits(IOS_VERSION_NAME, locale));
}
