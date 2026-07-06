import type { Metadata } from "next";
import { fontVariables } from "@/app/fonts";
import "@/styles/globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.airoverflow.com"),
  title: {
    default: "AirOverflow — Engineering the Future of Cyber Security",
    template: "%s | AirOverflow",
  },
  description:
    "AirOverflow delivers VAPT, Red Teaming, DFIR, Malware Analysis, AI Pentesting and cybersecurity training worldwide.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={fontVariables}>
      <body>{children}</body>
    </html>
  );
}
