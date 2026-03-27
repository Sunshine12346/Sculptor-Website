import { getSiteSettings } from "@/lib/utils/settings";
import { Navbar } from "@/components/public/navbar";
import { Footer } from "@/components/public/footer";

export default async function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // Fetch global settings (Artist Name, Instagram, etc.)
  const settings = await getSiteSettings();

  return (
    <div className="flex flex-col min-h-screen">
      {/* 1. The Gallery Navbar */}
      <Navbar artistName={settings.artist_name} />

      {/* 2. The Main Page Content */}
      <main className="flex-grow pt-20">{children}</main>

      {/* 3. The Gallery Footer */}
      <Footer settings={settings} />
    </div>
  );
}
