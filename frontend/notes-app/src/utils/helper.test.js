import { describe, it, expect } from "vitest";
import { validateEmail, getInitials, stripHtml } from "./helper";

describe("validateEmail", () => {
  it("accepts a valid email", () => {
    expect(validateEmail("test@example.com")).to.equal(true);
  });

  it("rejects an invalid email", () => {
    expect(validateEmail("not-an-email")).to.equal(false);
  });

  it("rejects non-string input", () => {
    expect(validateEmail(null)).to.equal(false);
  });
});

describe("getInitials", () => {
  it("returns initials for a full name", () => {
    expect(getInitials("Washdil Khan")).to.equal("WK");
  });

  it("returns empty string for falsy input", () => {
    expect(getInitials("")).to.equal("");
  });
});

describe("stripHtml", () => {
  it("removes html tags", () => {
    expect(stripHtml("<p>Hello <b>world</b></p>")).to.equal("Hello world");
  });
});
