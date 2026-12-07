import type { Metadata, Viewport } from "next";
import { headers } from "next/headers";
import "./globals.css";
import { heroLandscape, profiles } from "./portfolio-content";

const site = "https://smrutiranjanpradhan.co.in";
const name = "Smruti Ranjan Pradhan";
const title = name + " | Independent Security Researcher";
const description = "Smruti Ranjan Pradhan is an independent security researcher in Odisha, India. Explore his work in threat hunting, threat intelligence, incident investigation, and SOC automation.";

const person = {
  "@type": "Person",
  "@id": site + "/#smruti-ranjan-pradhan",
  name,
  url: site,
  jobTitle: "Independent Security Researcher",
  sameAs: profiles.map(({ href }) => href),
  description,
};

const profilePage = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  name: title,
  url: site + "/",
  mainEntity: person,
};

export const metadata: Metadata = {
  metadataBase: new URL(site),
  verification: { google: "73q5vxNADj8kGpptcJSds8dUTGB70FuyfFF_QQ0vonQ" },
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    title,
    description,
    images: [{ url: heroLandscape, alt: "Mountain ridges at dawn" }],
  },
  twitter: { card: "summary_large_image" },
  title,
  description,
};

export const viewport: Viewport = {
  themeColor: "#0a201e",
};

export default async function RootLayout({ children }: LayoutProps<"/">) {
  // The proxy supplies the policy and Next.js uses this same nonce for its scripts.
  const policy = (await headers()).get("content-security-policy");
  const nonce = policy?.match(/(?:^|; )script-src 'nonce-([A-Za-z0-9+/=]+)'/)?.[1];
  return (
    <html lang="en">
      <body>
        <script
          type="application/ld+json"
          nonce={nonce}
          dangerouslySetInnerHTML={{ __html: JSON.stringify(profilePage).replace(/</g, "\\u003c") }}
        />
        {children}
      </body>
    </html>
  );
}
