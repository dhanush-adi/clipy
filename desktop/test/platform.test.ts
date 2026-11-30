import { afterEach, describe, expect, it, vi } from "vitest";

afterEach(() => vi.unstubAllGlobals());

describe("webview platform and stored shortcut labels", () => {
  it.each([
    ["Mozilla/5.0 (X11; Linux x86_64)", "linux", "PC", "Ctrl+Super+Alt+Shift+R", "Ctrl+Del"],
    ["Mozilla/5.0 (Windows NT 10.0)", "windows", "PC", "Ctrl+Win+Alt+Shift+R", "Ctrl+Del"],
    ["Mozilla/5.0 (Macintosh; Intel Mac OS X)", "macos", "Mac", "⌃⌘⌥⇧R", "⌃⌦"],
    ["Mozilla/5.0 (Linux; Android 16)", "other", "PC", "Ctrl+Meta+Alt+Shift+R", "Ctrl+Del"],
    ["unknown", "other", "PC", "Ctrl+Meta+Alt+Shift+R", "Ctrl+Del"],
    [undefined, "other", "PC", "Ctrl+Meta+Alt+Shift+R", "Ctrl+Del"],
  ])("detects %s before paint and displays the actual modifiers", async (ua, os, device, sequence, editing) => {
    vi.resetModules();
    vi.stubGlobal("navigator", ua ? { userAgent: ua } : undefined);
    const { hostPlatform, deviceName, applyPlatformAttribute } = await import("../src/lib/platform");
    const { formatHotkey, hotkeyKeycaps } = await import("../src/lib/hotkey");
    expect(hostPlatform).toBe(os);
    expect(deviceName).toBe(device);
    expect(formatHotkey("Control+Meta+Alt+Shift+KeyR")).toBe(sequence);
    expect(formatHotkey("Cmd+Option+KeyR")).toBe(formatHotkey("Meta+Alt+KeyR"));
    expect(formatHotkey("Super+KeyR")).toBe(formatHotkey("Meta+KeyR"));
    expect(formatHotkey("Ctrl+Delete")).toBe(editing);
    expect(hotkeyKeycaps("Digit2")).toEqual(["2"]);
    expect(hotkeyKeycaps("")).toEqual([]);
    expect(formatHotkey("")).toBe("");
    expect(() => applyPlatformAttribute()).not.toThrow();
    const dataset = {};
    vi.stubGlobal("document", { documentElement: { dataset } });
    applyPlatformAttribute();
    expect(dataset).toEqual({ os });
  });
});
