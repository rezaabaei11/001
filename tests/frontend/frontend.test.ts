import { describe, expect, it } from "vitest";

import { isNonEmpty } from "../../src/utils/validators";

describe("validators", () => {
  it("returns true for non-empty values", () => {
    expect(isNonEmpty("hello")).toBe(true);
  });
});
