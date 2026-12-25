import { UdcI18nProvider } from "@jsudc/react";
import { fireEvent, render, screen } from "@testing-library/react";
import { useLayoutEffect } from "react";
import { describe, expect, it, vi } from "vitest";
import { connectionOf, type DemoState, SettingsProvider } from "../src/connection.js";
import { EXAMPLES_MESSAGES } from "../src/i18n/messages.js";
import { defaultSettings, type Settings } from "../src/settings.js";
import { ConnectionForm } from "../src/shell/Settings.js";

const NONE: DemoState = { status: "none" };
const keyField = () => screen.getByPlaceholderText("vola_live_…") as HTMLInputElement;

function Form({ settings, onMount }: { settings: Settings; onMount?: () => void }) {
  // A layout effect of the parent: the form is in the document, its passive effects have not run.
  useLayoutEffect(() => onMount?.(), [onMount]);
  return (
    <UdcI18nProvider messages={EXAMPLES_MESSAGES}>
      <SettingsProvider
        value={{
          settings,
          connection: connectionOf(settings, NONE, "demo-aaaaaaaaaaaa"),
          apply: vi.fn(),
          newVisitor: vi.fn(),
        }}
      >
        <ConnectionForm />
      </SettingsProvider>
    </UdcI18nProvider>
  );
}

describe("the connection form", () => {
  it("keeps a key entered the moment the form appears", () => {
    // A plain DOM event, as a password manager sends it: `fireEvent` would flush the effects first.
    const setValue = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value")?.set;
    const type = () => {
      setValue?.call(keyField(), "vola_live_mine");
      keyField().dispatchEvent(new Event("input", { bubbles: true }));
    };
    render(<Form settings={defaultSettings({} as ImportMetaEnv)} onMount={type} />);
    expect(keyField().value).toBe("vola_live_mine");
  });

  it("follows the key and the server in use when they change", () => {
    const settings = defaultSettings({} as ImportMetaEnv);
    const { rerender } = render(<Form settings={settings} />);
    fireEvent.change(keyField(), { target: { value: "half typed" } });
    rerender(<Form settings={{ ...settings, apiKey: "vola_live_other", baseUrl: "/other" }} />);
    expect(keyField().value).toBe("vola_live_other");
    expect(screen.getByDisplayValue("/other")).toBeTruthy();
  });
});
