import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { approvedContactLinks, getValidContactLinks } from "./contact-links.ts";

describe("approved contact link filtering", () => {
  it("publishes the owner-approved email address", () => {
    assert.equal(approvedContactLinks.email, "tranngocduyanh206@gmail.com");
  });

  it("keeps only valid email and HTTPS profile links", () => {
    const contact = getValidContactLinks({
      email: "duy@example.test",
      profiles: [
        { label: "Profile", href: "https://example.test/duy" },
        { label: "Unsafe", href: "javascript:alert(1)" },
        { label: "", href: "https://example.test/empty" },
      ],
    });
    assert.equal(contact.email, "duy@example.test");
    assert.deepEqual(contact.profiles, [{ label: "Profile", href: "https://example.test/duy" }]);
  });

  it("returns no public links when no approved contact is configured", () => {
    assert.deepEqual(getValidContactLinks({ email: null, profiles: [] }), { email: null, profiles: [] });
    assert.deepEqual(getValidContactLinks({
      email: "not-an-email",
      profiles: [{ label: "Insecure", href: "http://example.test" }],
    }), { email: null, profiles: [] });
  });
});
