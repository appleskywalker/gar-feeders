/**
 * Root layout — deliberately CHROME-FREE. Each feeder brings its own
 * complete HTML + CSS (hand-designed Variants A-J). We embed each via
 * dangerouslySetInnerHTML inside this bare shell so there's no global
 * navbar, footer, or font that could override a feeder's design.
 *
 * The <head> gets per-page metadata from each feeder's generateMetadata.
 */
export const metadata = {
  // Fallback only — each feeder overrides.
  title: 'GAR',
  description: 'GAR services landing.',
};

const GA4_ID = 'G-KMLFR3CJ0Q';

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        {/* GA4 — shared property with gar-usa.com / garittenhouse.com so
            feeder traffic + form conversions roll up in one place. */}
        <script async src={`https://www.googletagmanager.com/gtag/js?id=${GA4_ID}`} />
        <script
          // eslint-disable-next-line react/no-danger
          dangerouslySetInnerHTML={{
            __html:
              "window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','" +
              GA4_ID +
              "');" +
              "document.addEventListener('click',function(e){var t=e.target;var a=t&&t.closest?t.closest('a[href^=\"mailto:\"]'):null;if(a&&window.gtag){var to=(a.getAttribute('href')||'').replace('mailto:','').split('?')[0];gtag('event','generate_lead',{method:'email',to:to,page:location.pathname});}},true);",
          }}
        />
      </head>
      <body style={{ margin: 0 }}>{children}</body>
    </html>
  );
}
