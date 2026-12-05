import Script from "next/script";

/**
 * Drops in Google Analytics 4 when `NEXT_PUBLIC_GA_MEASUREMENT_ID` is set
 * (e.g. `G-XXXXXXXXXX`). No-op otherwise — safe to ship before GA is wired up.
 *
 * Add `NEXT_PUBLIC_GA_MEASUREMENT_ID=G-xxxxxxxxxx` to the environment when
 * you create the GA4 property on https://analytics.google.com.
 */
export function Analytics() {
  const gaId = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;
  // Cloudflare Web Analytics. Its dashboard "automatic setup" does not inject
  // the beacon into this Worker's responses, so it is embedded explicitly.
  const cfToken = process.env.NEXT_PUBLIC_CF_BEACON_TOKEN;
  if (!gaId && !cfToken) return null;

  return (
    <>
      {cfToken && (
        <Script
          src="https://static.cloudflareinsights.com/beacon.min.js"
          data-cf-beacon={JSON.stringify({ token: cfToken })}
          strategy="lazyOnload"
        />
      )}
      {gaId && <GoogleAnalytics gaId={gaId} />}
    </>
  );
}

function GoogleAnalytics({ gaId }: { gaId: string }) {
  return (
    <>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`}
        // After load + idle: GA must not compete with the hero image (LCP).
        strategy="lazyOnload"
      />
      <Script id="ga4-init" strategy="lazyOnload">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', '${gaId}', { anonymize_ip: true });
        `}
      </Script>
    </>
  );
}

/**
 * Optional: Google Search Console site-verification meta tag. Set
 * `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION=<token>` once you generate it inside
 * https://search.google.com/search-console.
 */
export function SearchConsoleVerification() {
  const token = process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION;
  if (!token) return null;
  return <meta name="google-site-verification" content={token} />;
}
