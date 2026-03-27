import { ContactForm } from "@/components/public/contact-form";
import { Mail, Instagram, MapPin, Globe } from "lucide-react";
import { getSiteSettings } from "@/lib/utils/settings";
import * as motion from "motion/react-client";

export default async function ContactPage() {
  const settings = await getSiteSettings();

  return (
    <div className="max-w-7xl mx-auto px-6 py-24 min-h-[80vh] flex items-center">
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.2fr] gap-24 w-full">
        {/* LEFT: MINIMALIST INFO PANEL */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="space-y-16"
        >
          <div className="space-y-6">
            <h1 className="text-6xl md:text-7xl font-serif tracking-tighter">
              Contact
            </h1>
            <p className="text-zinc-500 text-lg font-light leading-relaxed max-w-sm">
              For acquisition inquiries, studio visits, or press requests,
              please reach out via the secure form.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-10">
            {/* Email Contact */}
            <div className="group flex items-start gap-5">
              <div className="w-12 h-12 rounded-full border border-zinc-100 flex items-center justify-center group-hover:bg-black group-hover:text-white transition-all duration-500">
                <Mail className="h-4 w-4" />
              </div>
              <div className="space-y-1 pt-1">
                <p className="text-[10px] uppercase tracking-[0.3em] font-bold text-zinc-400">
                  Direct Inquiries
                </p>
                <a
                  href={`mailto:${settings.contact_email}`}
                  className="text-sm block hover:underline underline-offset-4"
                >
                  {settings.contact_email}
                </a>
              </div>
            </div>

            {/* Instagram Contact */}
            <div className="group flex items-start gap-5">
              <div className="w-12 h-12 rounded-full border border-zinc-100 flex items-center justify-center group-hover:bg-black group-hover:text-white transition-all duration-500">
                <Instagram className="h-4 w-4" />
              </div>
              <div className="space-y-1 pt-1">
                <p className="text-[10px] uppercase tracking-[0.3em] font-bold text-zinc-400">
                  Social Presence
                </p>
                <a
                  href={settings.instagram_url}
                  target="_blank"
                  className="text-sm block hover:underline underline-offset-4"
                >
                  @{settings.instagram_url?.split("/").pop()}
                </a>
              </div>
            </div>

            {/* Representations (Static/Hardcoded or from settings) */}
            <div className="group flex items-start gap-5">
              <div className="w-12 h-12 rounded-full border border-zinc-100 flex items-center justify-center group-hover:bg-black group-hover:text-white transition-all duration-500">
                <Globe className="h-4 w-4" />
              </div>
              <div className="space-y-1 pt-1">
                <p className="text-[10px] uppercase tracking-[0.3em] font-bold text-zinc-400">
                  Representation
                </p>
                <p className="text-sm italic text-zinc-500">
                  Available via Studio Direct
                </p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* RIGHT: THE FORM (Integrated) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="relative"
        >
          {/* Decorative Corner */}
          <div className="absolute -top-4 -right-4 w-24 h-24 border-t border-r border-zinc-200 hidden md:block" />

          <div className="bg-white p-8 md:p-12 border border-zinc-100 shadow-[0_20px_50px_rgba(0,0,0,0.05)] rounded-sm">
            <div className="mb-10">
              <h3 className="font-serif text-2xl">Send a Message</h3>
              <div className="w-10 h-[1px] bg-black mt-2" />
            </div>
            <ContactForm />
          </div>
        </motion.div>
      </div>
    </div>
  );
}
