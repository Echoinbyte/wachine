import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import WachineNavbar from "@/components/WachineNavbar";
import MaxWidthWrapper from "@/components/shared/MaxWidthWrapper";
import KeyboardHandler from "@/components/shared/KeyboardHandler";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Wachine",
  description: "Wachine",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <div className="relative w-[99vw]">
          <div
            className="fixed inset-0 bg-[url('/wachine-bg.svg')] bg-no-repeat opacity-50 blur-[2px]"
            style={{ backgroundSize: "99vw auto" }}
          ></div>
          <div className="relative z-10 h-auto">
            <KeyboardHandler />
            <MaxWidthWrapper>
              <WachineNavbar />
              {children}
            </MaxWidthWrapper>
          </div>
        </div>
      </body>
    </html>
  );
}
