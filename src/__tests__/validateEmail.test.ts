import { isValidEmail, normalizeEmail } from "@/lib/validateEmail";

describe("isValidEmail", () => {
  it("accepts normal addresses", () => {
    expect(isValidEmail("player@example.com")).toBe(true);
    expect(isValidEmail("  Player.One@Example.org ")).toBe(true);
  });

  it("rejects bad addresses", () => {
    expect(isValidEmail("")).toBe(false);
    expect(isValidEmail("player")).toBe(false);
    expect(isValidEmail("player@example")).toBe(false);
    expect(isValidEmail("player @example.com")).toBe(false);
    expect(isValidEmail("@example.com")).toBe(false);
  });
});

describe("normalizeEmail", () => {
  it("trims and lowercases", () => {
    expect(normalizeEmail("  Player@Example.COM ")).toBe("player@example.com");
  });
});
