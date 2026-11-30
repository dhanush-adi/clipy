import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { afterEach, expect, it, vi } from "vitest";

afterEach(() => vi.unstubAllGlobals());

it.each([
  ["X11; Linux x86_64", true, ["Welcome", "System tray", "All set"]],
  ["X11; Linux x86_64", false, ["Welcome", "Sign in", "System tray", "All set"]],
  ["unknown", true, ["Welcome", "System tray", "All set"]],
  ["Windows NT", false, ["Welcome", "Sign in", "Camera and mic", "Dictation", "System tray", "All set"]],
  ["Macintosh", false, ["Welcome", "Sign in", "Screen recording", "Accessibility", "Camera and mic", "Transcription", "Dictation", "Menu bar", "All set"]],
  ["Windows NT", true, ["Welcome", "Camera and mic", "System tray", "All set"]],
  ["Macintosh", true, ["Welcome", "Screen recording", "Accessibility", "Camera and mic", "Menu bar", "All set"]],
] as const)("renders setup for %s (local edition: %s)", async (userAgent, local, steps) => {
  vi.resetModules();
  vi.stubGlobal("navigator", { userAgent });
  vi.stubGlobal("__CLIPY_LOCAL_EDITION__", local);
  const { StaticDesktopIntl } = await import("../src/lib/i18n");
  const { default: Onboarding, firstStepFor } = await import("../src/routes/Onboarding");
  expect(firstStepFor({ signed_in: false, user: null }, null, false)).toBe("welcome");
  expect(firstStepFor({ signed_in: true, user: null }, null, false)).toBe(
    userAgent === "Macintosh" ? "screen" : userAgent === "Windows NT" ? "media" : "find",
  );
  const html = renderToStaticMarkup(createElement(StaticDesktopIntl, { children: createElement(Onboarding) }));
  const labels = Array.from(html.matchAll(/<\/span>([^<]+)<\/button>/g), (match) => match[1]);
  expect(labels).toEqual(steps);
});

it.each([
  ["X11; Linux x86_64", false],
  ["unknown", false],
  ["Macintosh", true],
  ["Windows NT", true],
])("offers the recordings-folder command only on supported hosts (%s)", async (userAgent, available) => {
  vi.resetModules();
  vi.stubGlobal("navigator", { userAgent });
  const { StaticDesktopIntl } = await import("../src/lib/i18n");
  const { default: LocalModePanel } = await import("../src/components/LocalModePanel");
  const html = renderToStaticMarkup(createElement(StaticDesktopIntl, {
    children: createElement(LocalModePanel, { signedIn: true, listAll: true }),
  }));
  expect(html.includes("Open recordings folder")).toBe(available);
});
