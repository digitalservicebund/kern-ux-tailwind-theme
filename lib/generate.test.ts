import { suite, test, type TestContext } from "node:test";

import postcss from "postcss";

import { kernBreakpoints } from "./breakpoints.ts";
import { extractTokensFromKERNVariables } from "./extract.ts";
import { generateTailwindTheme, themeVariableNamesByTokenCategory } from "./generate.ts";
import { kernTokenCategories } from "./tokens.ts";

suite("generateTailwindTheme", async () => {
  const { tokens } = await extractTokensFromKERNVariables();
  const themeCSS = generateTailwindTheme(tokens);
  const theme = postcss.parse(themeCSS);

  const generatedDeclarations = new Map<string, string>();
  theme.walkAtRules("theme", (rule) => {
    rule.walkDecls((decl) => {
      generatedDeclarations.set(decl.prop, decl.value);
    });
  });

  function themeVariable(name: string) {
    return generatedDeclarations.get(name)?.trim();
  }

  for (const category of kernTokenCategories) {
    test(`generates theme variables for "${category}" tokens`, (t: TestContext) => {
      for (const token of tokens[category]) {
        for (const variableName of themeVariableNamesByTokenCategory[category](token)) {
          t.assert.strictEqual(themeVariable(variableName), `var(${token.cssVariableName})`);
        }
      }
    });
  }

  test("generates theme variables for breakpoints", (t: TestContext) => {
    for (const [breakpoint, value] of Object.entries(kernBreakpoints)) {
      t.assert.strictEqual(themeVariable(`--breakpoint-kern-${breakpoint}`), value);
    }
  });
});
