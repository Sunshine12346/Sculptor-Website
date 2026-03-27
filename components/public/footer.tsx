import Link from "next/link";
import { Instagram, Mail } from "lucide-react";

export function Footer({ settings }: { settings: any }) {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t py-12 bg-muted/30 mt-20">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-12">
        <div>
          <h3 className="font-serif text-xl mb-4">{settings.artist_name}</h3>
          <p className="text-sm text-muted-foreground max-w-xs">
            Sculptural works exploring the intersection of form, material, and
            time.
          </p>
        </div>

        <div className="flex flex-col gap-2">
          <h4 className="text-xs uppercase tracking-widest font-bold mb-2">
            Connect
          </h4>
          {settings.instagram_url && (
            <a
              href={settings.instagram_url}
              target="_blank"
              className="text-sm flex items-center gap-2 text-muted-foreground hover:text-foreground"
            >
              <Instagram className="h-4 w-4" /> Instagram
            </a>
          )}
          <a
            href={`mailto:${settings.contact_email}`}
            className="text-sm flex items-center gap-2 text-muted-foreground hover:text-foreground"
          >
            <Mail className="h-4 w-4" /> {settings.contact_email}
          </a>
        </div>

        <div className="text-sm text-muted-foreground md:text-right">
          <p>
            &copy; {year} {settings.artist_name}.
          </p>
          <p className="mt-1">All Rights Reserved.</p>
          <Link
            href="/admin"
            className="text-[10px] mt-4 block opacity-20 hover:opacity-100 transition"
          >
            ADMIN LOGIN
          </Link>
        </div>
      </div>
    </footer>
  );
}
