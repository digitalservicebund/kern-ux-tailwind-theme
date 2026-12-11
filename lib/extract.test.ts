import { suite, test, type TestContext } from "node:test";

import { extractTokensFromKERNVariables } from "./extract.ts";
import { kernTokenCategories, kernVariablePatternsByTokenCategory } from "./tokens.ts";

suite("extractTokensFromKERNVariables", async () => {
  const { tokens, unknownVariables } = await extractTokensFromKERNVariables();

  for (const category of kernTokenCategories) {
    test(`extracts "${category}" tokens correctly`, (t: TestContext) => {
      const tokensInCategory = tokens[category];
      t.assert.notStrictEqual(tokensInCategory.length, 0);

      // Every token's `cssVariablePattern` should match the expected pattern
      const variablePattern = kernVariablePatternsByTokenCategory[category];
      for (const token of tokensInCategory) {
        t.assert.match(token.cssVariableName, variablePattern);
      }
    });
  }

  test("should not yield any unknown variables", (t: TestContext) => {
    t.assert.deepStrictEqual(unknownVariables, new Set([]));
  });
});
