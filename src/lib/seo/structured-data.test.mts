import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { getSiteStructuredData, serializeStructuredData } from "./structured-data.ts";

describe("site structured data", () => {
  it("uses only supported site and person facts", () => {
    const data = getSiteStructuredData();
    assert.equal(data["@context"], "https://schema.org");
    assert.deepEqual(data["@graph"].map((entry) => entry["@type"]), ["WebSite", "Person"]);
    assert.equal(data["@graph"][0]?.url, "https://tranngocduyanh.id.vn/");
    assert.equal(data["@graph"][1]?.name, "Duy Anh");
  });

  it("escapes less-than characters before embedding JSON-LD", () => {
    assert.equal(serializeStructuredData({ value: "</script>" }), '{"value":"\\u003c/script>"}');
  });
});
