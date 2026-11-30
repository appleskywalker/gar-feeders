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

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body style={{ margin: 0 }}>{children}</body>
    </html>
  );
}
