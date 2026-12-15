import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { createPageMetadata, validGoogleSiteVerification } from "./metadata.ts";

describe("page SEO metadata", () => {
  it("accepts a safe Google verification token and rejects markup", () => {
    assert.equal(validGoogleSiteVerification("token-value_123"), "token-value_123");
    assert.equal(validGoogleSiteVerification("<script>"), undefined);
  });

  it("sets page-specific canonical and Open Graph URLs on the confirmed domain", () => {
    const metadata = createPageMetadata({
      title: "Sample page",
      description: "A truthful page summary.",
      pathname: "/projects/sample-project",
      openGraphType: "article",
    });
    assert.equal(metadata.alternates?.canonical, "/projects/sample-project");
    assert.equal(metadata.openGraph?.url, "https://tranngocduyanh.id.vn/projects/sample-project");
    assert.equal(metadata.openGraph && "type" in metadata.openGraph ? metadata.openGraph.type : undefined, "article");
    assert.deepEqual(metadata.openGraph && "images" in metadata.openGraph ? metadata.openGraph.images : undefined, [
      {
        url: "https://tranngocduyanh.id.vn/images/duy-anh-open-graph.jpg",
        width: 1200,
        height: 630,
        alt: "Portrait of Duy Anh in a white shirt against a light background.",
      },
    ]);
    assert.equal(metadata.twitter && "card" in metadata.twitter ? metadata.twitter.card : undefined, "summary_large_image");
    assert.deepEqual(metadata.twitter?.images, [
      {
        url: "https://tranngocduyanh.id.vn/images/duy-anh-open-graph.jpg",
        width: 1200,
        height: 630,
        alt: "Portrait of Duy Anh in a white shirt against a light background.",
      },
    ]);
    assert.equal(metadata.description, "A truthful page summary.");
  });
});
