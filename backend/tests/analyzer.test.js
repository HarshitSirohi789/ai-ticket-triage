const analyze = require("../services/analyzerService");

test("detect billing category", () => {
  const result = analyze("I want refund");
  expect(result.category).toBe("Billing");
});