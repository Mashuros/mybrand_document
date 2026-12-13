# SEO and analytics setup

## Search discoverability

The confirmed canonical host is https://tranngocduyanh.id.vn. App metadata,
Open Graph URLs, sitemap entries, and robots sitemap declaration use this host.
Open Graph currently uses page-specific titles and descriptions but omits an
image because no approved social-sharing image is in the repository.
The sitemap lists public static pages plus published Project and Thought detail
pages only. Content generation filters drafts before the manifest is imported by
the application.

Robots rules allow public crawling. Robots is a crawl directive, not a deindex
mechanism; unpublished content is excluded from generated routes and the
sitemap.

### Google Search Console

1. The owner creates or selects the Search Console property.
2. For a URL-prefix property, configure its HTML-tag verification value as
   NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION in the hosting environment and rebuild.
3. For a domain property, an owner must add Google's verification DNS record
   with the domain provider. No DNS record or external account is changed here.
4. Submit https://tranngocduyanh.id.vn/sitemap.xml in Search Console.

Search Console's verification value is intentionally blank in .env.example;
never commit a real environment file.

## Google Analytics 4

1. The owner creates a GA4 property and Web data stream and obtains its
   measurement ID, which begins with G-.
2. Add the ID as NEXT_PUBLIC_GA_MEASUREMENT_ID in the deployment environment
   and rebuild. Without it, the GA component does not render.
3. The implementation uses Next.js's @next/third-parties GoogleAnalytics
   component and sendGAEvent API. This package is documented as experimental.
4. Client-side route pageviews are handled by the Google integration. Enable
   Enhanced Measurement's browser-history page-change option in GA4 to measure
   App Router navigation.
5. Google consent defaults are set to denied before tag configuration. An
   explicit Allow choice updates analytics storage to granted while advertising
   storage and advertising personalization remain denied.

The consent interface opts in explicitly before loading either analytics
integration. Visitors can reopen Privacy settings and revoke their choice.
This is a conservative implementation choice, not a legal conclusion about
which consent laws apply.

Custom event names are view_project, project_category_filter, view_thought,
cv_download, outbound_link_click, contact_link_click, and theme_change. Event
parameters contain only the selected project category or the new theme. Do not
send email addresses, full names, profile URLs, content bodies, search terms,
form values, user identifiers, or sensitive details. Keep published page titles
and URL slugs free of personally identifiable information; Google prohibits
sending PII to Analytics.

## Microsoft Clarity

1. The owner creates a Clarity project and configures its ID as
   NEXT_PUBLIC_CLARITY_PROJECT_ID.
2. Before enabling the ID in production, an owner/admin must set Clarity's
   project masking mode to Strict in Settings > Masking and review any masking
   selectors. The SDK cannot configure those project-level settings. Then set
   NEXT_PUBLIC_CLARITY_PRIVACY_REVIEWED=true to enable the integration. Without
   this explicit readiness flag, no Clarity client is loaded, even if a project
   ID is present.
3. Contact and Resume content regions are additionally marked for masking.
   Clarity's default Balanced mode masks detected sensitive text; inputs and
   dropdowns remain masked in all modes.
4. The code initializes Clarity only after analytics consent. Its Consent API v2
   grants analytics storage only; advertising storage remains denied. Revoking
   consent updates both categories to denied.

Do not enable session recording until project masking, consent, and the site's
privacy notice have been reviewed by the owner. No Clarity or GA project ID is
included in the repository.

## Environment values

.env.example contains blank placeholders only. Measurement IDs and the Search
Console HTML verification value are public configuration, not secrets. Private
service credentials must never use NEXT_PUBLIC variables.

## Official implementation references

- Next.js metadata: https://nextjs.org/docs/app/api-reference/functions/generate-metadata
- Next.js sitemap and robots file conventions:
  https://nextjs.org/docs/app/api-reference/file-conventions/metadata/sitemap
  and https://nextjs.org/docs/app/api-reference/file-conventions/metadata/robots
- Next.js Google Analytics integration:
  https://nextjs.org/docs/app/guides/third-party-libraries
- GA4 events: https://developers.google.com/analytics/devguides/collection/ga4/events
- Google Analytics PII policy: https://support.google.com/analytics/answer/6366371
- Clarity NPM integration: https://clarity.microsoft.com/blog/npm-integration/
- Clarity consent mode:
  https://learn.microsoft.com/en-us/clarity/setup-and-installation/consent-mode
- Clarity masking:
  https://learn.microsoft.com/en-us/clarity/setup-and-installation/clarity-masking
- Search Console sitemap guidance:
  https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap
