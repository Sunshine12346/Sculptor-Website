import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import { Toaster } from "sonner";

// 1. Configure Fonts
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-serif",
});

// 2. Global SEO Metadata
export const metadata: Metadata = {
  title: "Sculptor Portfolio | Studio Gallery",
  description: "Official portfolio of original sculptures and installations.",
};

// 3. THE ROOT LAYOUT (MUST be a default export)
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${inter.variable} ${playfair.variable} font-sans antialiased`}
      >
        {/* All pages (Admin and Public) are rendered here inside 'children' */}
        {children}

        {/* Global Toast notifications */}
        <Toaster position="top-center" richColors />
      </body>
    </html>
  );
}
