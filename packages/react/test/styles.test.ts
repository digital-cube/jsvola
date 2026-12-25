import { readFileSync } from "node:fs";
import { createRequire } from "node:module";
import { describe, expect, it } from "vitest";

const { resolve } = createRequire(import.meta.url);
const read = (sheet: string) => readFileSync(resolve(sheet), "utf8");
const jsudc = read("@jsudc/react/styles.css");
const vola = read("../src/styles.css");

const names = (css: string, pattern: RegExp) =>
  new Set([...css.matchAll(pattern)].map((match) => match[1] as string));

describe("the stylesheets of the file browser", () => {
  it("define every colour @jsudc/react's sheet reads without a fallback", () => {
    // `var(--color-x)` that nothing defines is no colour at all: a border takes the text's.
    const used = names(jsudc, /var\((--color-[\w-]+)\)/g);
    const defined = names(jsudc + vola, /(--[\w-]+)\s*:/g);
    expect([...used].filter((name) => !defined.has(name))).toEqual([]);
  });
});
