import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { validClarityProjectId, validGaMeasurementId, validGoogleSiteVerification } from "./config.ts";

describe("analytics and verification configuration", () => {
  it("accepts expected public identifier formats and leaves missing IDs disabled", () => {
    assert.equal(validGaMeasurementId("G-ABC123"), "G-ABC123");
    assert.equal(validClarityProjectId("project123"), "project123");
    assert.equal(validGoogleSiteVerification("token-value_123"), "token-value_123");
    assert.equal(validGaMeasurementId(undefined), "");
    assert.equal(validClarityProjectId(""), "");
    assert.equal(validGoogleSiteVerification(undefined), undefined);
  });

  it("rejects unsafe identifier values before passing them to vendor code", () => {
    assert.equal(validGaMeasurementId("G-ABC');alert(1)//"), "");
    assert.equal(validClarityProjectId("project/id"), "");
    assert.equal(validGoogleSiteVerification("<script>"), undefined);
  });
});
