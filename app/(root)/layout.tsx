import type { Metadata } from "next";
import ForwardedForRequest from "../forwarded-for-request";
import { getLocalizedTitle, siteUrl } from "../site-metadata";
import "../romantic.css";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: getLocalizedTitle("de"),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="de">
      <body>
        <ForwardedForRequest />
        {children}
      </body>
    </html>
  );
}
