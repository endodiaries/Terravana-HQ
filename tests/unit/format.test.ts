import { describe, expect, it } from "vitest";
import { formatStartingPrice } from "@/lib/format";

describe("formatStartingPrice", () => {
  it("shows the confirmed destination prices in dollars without cents", () => {
    expect(formatStartingPrice(4500)).toBe("$4,500");
    expect(formatStartingPrice(3800)).toBe("$3,800");
  });

  it("shows Custom quote when a package has no price", () => {
    expect(formatStartingPrice(null)).toBe("Custom quote");
    expect(formatStartingPrice(undefined)).toBe("Custom quote");
  });
});
