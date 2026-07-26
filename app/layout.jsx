import { Plus_Jakarta_Sans, Inter } from "next/font/google";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-jakarta",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata = {
  metadataBase: new URL("https://agrosphere.africa"),
  title: {
    default: "AgroSphere Technology — Cultivating Africa's Agricultural Future Through Technology",
    template: "%s | AgroSphere Technology",
  },
  description:
    "From soil to sale — AgroSphere connects farmers, ranchers, and agribusinesses across Africa with the technology they need to thrive. Explore SmartRUGA, AgroField and AgroChain.",
  keywords: [
    "agritech Nigeria",
    "livestock management",
    "ranch management software",
    "African agriculture technology",
    "SmartRUGA",
    "farm management",
    "agribusiness Nigeria",
  ],
  authors: [{ name: "AgroSphere Technology" }],
  creator: "AgroSphere Technology",
  openGraph: {
    type: "website",
    locale: "en_NG",
    url: "https://agrosphere.africa",
    siteName: "AgroSphere Technology",
    title: "AgroSphere Technology — Powering the Future of African Agriculture",
    description:
      "Connecting farmers, ranchers, and agribusinesses across Africa with technology built for the continent.",
    images: [
      {
        url: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1200&q=80",
        width: 1200,
        height: 630,
        alt: "AgroSphere Technology — African agriculture",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "AgroSphere Technology",
    description:
      "Cultivating Africa's Agricultural Future Through Technology.",
    images: [
      "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1200&q=80",
    ],
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: "/favicon.ico",
  },
};

export const viewport = {
  themeColor: "#2D6A4F",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${jakarta.variable} ${inter.variable}`}>
      <body className="font-body bg-cream text-ink antialiased">
        {children}
      </body>
    </html>
  );
}
