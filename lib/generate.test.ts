import { suite, test, type TestContext } from "node:test";

import postcss from "postcss";

import { kernBreakpoints } from "./breakpoints.ts";
import { extractTokensFromKERNVariables } from "./extract.ts";
import { generateTailwindTheme, themeVariableNamesByTokenCategory } from "./generate.ts";
import { kernTokenCategories } from "./tokens.ts";

function getThemeVariables(themeCSS: string) {
  const theme = postcss.parse(themeCSS);
  const themeVariables = new Map<string, string>();
  theme.walkAtRules("theme", (rule) => {
    rule.walkDecls((decl) => {
      themeVariables.set(decl.prop, decl.value?.trim());
    });
  });
  return themeVariables;
}

suite("generateTailwindTheme", async () => {
  const { tokens } = await extractTokensFromKERNVariables();

  suite("with default options", async () => {
    const themeCSS = generateTailwindTheme(tokens);
    const themeVariables = getThemeVariables(themeCSS);

    for (const category of kernTokenCategories) {
      test(`generates theme variables for "${category}" tokens`, (t: TestContext) => {
        for (const token of tokens[category]) {
          for (const variableName of themeVariableNamesByTokenCategory[category](token)) {
            t.assert.strictEqual(themeVariables.get(variableName), `var(${token.cssVariableName})`);
          }
        }
      });
    }

    test("generates theme variables for breakpoints", (t: TestContext) => {
      for (const [breakpoint, value] of Object.entries(kernBreakpoints)) {
        t.assert.strictEqual(themeVariables.get(`--breakpoint-kern-${breakpoint}`), value);
      }
    });

    test("does not override default theme variables", (t: TestContext) => {
      t.assert.strictEqual(themeVariables.get("--color-*"), undefined);
    });
  });

  suite("with default theme overrides enabled", () => {
    const themeCSS = generateTailwindTheme(tokens, { overrideDefaultThemeVariables: true });
    const themeVariables = getThemeVariables(themeCSS);

    test("overrides theme variables", (t: TestContext) => {
      t.assert.strictEqual(themeVariables.get("--border-width-*"), "initial");
      t.assert.strictEqual(themeVariables.get("--breakpoint-*"), "initial");
      t.assert.strictEqual(themeVariables.get("--color-*"), "initial");
      t.assert.strictEqual(themeVariables.get("--font-*"), "initial");
      t.assert.strictEqual(themeVariables.get("--leading-*"), "initial");
      t.assert.strictEqual(themeVariables.get("--shadow-*"), "initial");
      t.assert.strictEqual(themeVariables.get("--spacing-*"), "initial");
      t.assert.strictEqual(themeVariables.get("--text-*"), "initial");
    });
  });
});
