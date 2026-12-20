import type { Metadata } from "next";
import "./globals.css";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { Providers } from "./providers";

const socialImage = "/damas-auto-repair-chantilly-v2.jpg";
const socialDescription =
  "Honest Advice. Expert Repairs. Visit Damas Auto Repair in Chantilly, VA for diagnostics, maintenance, brakes, exhaust and tire service.";

export const metadata: Metadata = {
  metadataBase: new URL("https://damasautorepair.com"),
  title: "Damas Auto Repair | Chantilly, VA",
  description:
    "Local auto repair, diagnostics, maintenance, brakes, exhaust repair, tune ups, timing chain and belt service, and tire care at 25358 Pleasant Valley Rd #120, Chantilly, VA 20152.",
  openGraph: {
    title: "Damas Auto Repair | Chantilly, VA",
    description: socialDescription,
    url: "https://damasautorepair.com",
    siteName: "Damas Auto Repair",
    images: [
      {
        url: socialImage,
        type: "image/jpeg",
        width: 1200,
        height: 630,
        alt: "Damas Auto Repair in Chantilly, VA",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Damas Auto Repair | Chantilly, VA",
    description: socialDescription,
    images: [socialImage],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <Providers>
          <div className="flex flex-col min-h-screen">
            <Navbar />
            <main className="flex-1">{children}</main>
            <Footer />
          </div>
        </Providers>
      </body>
    </html>
  );
}
