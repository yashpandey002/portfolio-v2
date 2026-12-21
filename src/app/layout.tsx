import type { Metadata } from "next";
import { Instrument_Sans } from "next/font/google";
import "./globals.css";
import { Analytics } from "@vercel/analytics/next";
import { SITE_URL } from "@/lib/site";

const instrumentSans = Instrument_Sans({
  variable: "--font-instrument-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const title = "Yash Pandey — Founding Engineer at QwikBuild";
const description =
  "Yash Pandey, Founding Engineer at QwikBuild (Snowmountain AI), based in Bengaluru. I architect features, instruct AI agents to write code and verify it by naked eyes.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title,
  description,
  applicationName: "Yash Pandey",
  authors: [{ name: "Yash Pandey", url: SITE_URL }],
  creator: "Yash Pandey",
  keywords: [
    "Yash Pandey",
    "Founding Engineer",
    "QwikBuild",
    "Snowmountain AI",
    "Software Engineer",
    "Full-stack Developer",
    "Bengaluru",
    "Python",
    "FastAPI",
    "TypeScript",
    "React",
    "Next.js",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "profile",
    url: "/",
    siteName: "Yash Pandey",
    title,
    description,
    locale: "en_IN",
    firstName: "Yash",
    lastName: "Pandey",
    username: "pandeyyash",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    creator: "@pandeyyash_",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={instrumentSans.variable}>
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
