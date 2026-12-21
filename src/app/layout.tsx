import type { Metadata } from "next";
import { Instrument_Sans } from "next/font/google";
import "./globals.css";
import { Analytics } from "@vercel/analytics/next";

const instrumentSans = Instrument_Sans({
  variable: "--font-instrument-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Yash Pandey — Founding Engineer at QwikBuild",
  description:
    "Yash Pandey, Founding Engineer at QwikBuild (Snowmountain AI), based in Bengaluru. I architect features, instruct AI agents to write code and verify it by naked eyes.",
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
