import Link from "next/link";
import { siteConfig } from "@/config/site";
import CopyButton from "@/components/ui/CopyButton";

const HOURS = [
  { day: "Monday – Friday", hours: "8:00 AM – 5:00 PM" },
  { day: "Saturday",        hours: "8:30 AM – 12:00 PM" },
  { day: "Sunday",          hours: "Closed"             },
  { day: "Public Holidays", hours: "Closed"             },
];

export default function ContactInfo() {
  const whatsappMsg = encodeURIComponent(
    "Hello, I would like to enquire about your property management services."
  );

  return (
    <div className="space-y-6">

      {/* ── Contact details ────────────────────────────────────────────── */}
      <div className="bg-white rounded-2xl p-7 shadow-card">
        <h3 className="font-bold text-brand-navy text-lg mb-6">Contact Details</h3>
        <div className="space-y-5">

          {/* Address */}
          <div className="flex items-start gap-3">
            <svg className="w-5 h-5 flex-shrink-0 mt-0.5 text-brand-navy" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
            </svg>
            <div>
              <p className="font-semibold text-brand-navy text-sm mb-0.5">Office</p>
              <a
                href="https://maps.google.com/?q=752+San+Jose+Garden+Estate+Road+Nairobi"
                target="_blank"
                rel="noopener noreferrer"
                className="text-slate-500 text-sm leading-relaxed hover:text-brand-cyan transition-colors"
              >
                752 San Jose&apos;, Garden Estate Road<br />
                Nairobi
              </a>
              <p className="text-slate-400 text-sm mt-0.5">{siteConfig.contact.pobox}</p>
            </div>
          </div>

          {/* Phone 1 */}
          <div className="flex items-start gap-3">
            <svg className="w-5 h-5 flex-shrink-0 mt-0.5 text-brand-navy" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
            </svg>
            <div className="flex-1">
              <p className="font-semibold text-brand-navy text-sm mb-0.5">Phone</p>
              <div className="flex items-center gap-2">
                <a
                  href={`tel:${siteConfig.contact.phone.replace(/\s/g, "")}`}
                  className="text-brand-cyan text-sm hover:underline font-medium"
                >
                  {siteConfig.contact.phone}
                </a>
                <CopyButton text={siteConfig.contact.phone} />
              </div>
              <div className="flex items-center gap-2 mt-1">
                <a
                  href={`tel:${siteConfig.contact.phone2.replace(/\s/g, "")}`}
                  className="text-brand-cyan text-sm hover:underline font-medium"
                >
                  {siteConfig.contact.phone2}
                </a>
                <CopyButton text={siteConfig.contact.phone2} />
              </div>
            </div>
          </div>

          {/* Email */}
          <div className="flex items-start gap-3">
            <svg className="w-5 h-5 flex-shrink-0 mt-0.5 text-brand-navy" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
            </svg>
            <div className="flex-1">
              <p className="font-semibold text-brand-navy text-sm mb-0.5">Email</p>
              <div className="flex items-center gap-2">
                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  className="text-brand-cyan text-sm hover:underline font-medium"
                >
                  {siteConfig.contact.email}
                </a>
                <CopyButton text={siteConfig.contact.email} />
              </div>
            </div>
          </div>
        </div>

        {/* WhatsApp CTA */}
        <a
          href={`https://wa.me/${siteConfig.contact.whatsapp}?text=${whatsappMsg}`}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 flex items-center justify-center gap-2 w-full py-3 rounded-full
                     bg-green-500 text-white font-bold text-sm hover:bg-green-600 transition-colors"
        >
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
          </svg>
          Chat on WhatsApp
        </a>
      </div>

      {/* ── Office hours ───────────────────────────────────────────────── */}
      <div className="bg-white rounded-2xl p-7 shadow-card">
        <h3 className="font-bold text-brand-navy text-lg mb-4">Office Hours</h3>
        <div className="space-y-3">
          {HOURS.map(({ day, hours }) => (
            <div
              key={day}
              className="flex justify-between items-center text-sm border-b border-slate-100
                         pb-2 last:border-0 last:pb-0"
            >
              <span className="text-slate-600 font-medium">{day}</span>
              <span className={hours === "Closed" ? "text-red-400 font-semibold" : "text-brand-navy font-semibold"}>
                {hours}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* ── Map ────────────────────────────────────────────────────────── */}
      <div className="rounded-2xl overflow-hidden shadow-card">
        <iframe
          title="752 San Jose', Garden Estate Road, Nairobi"
          src="https://maps.google.com/maps?q=752+San+Jose,+Garden+Estate+Road,+Nairobi&t=&z=16&ie=UTF8&iwloc=&output=embed"
          width="100%"
          height="220"
          style={{ border: 0, display: "block" }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </div>

      {/* ── How to Find Us ─────────────────────────────────────────────── */}
      <div className="bg-white rounded-2xl p-6 shadow-card">
        <p className="text-xs font-bold text-brand-navy uppercase tracking-widest mb-4">
          How to Find Us
        </p>
        <div className="space-y-4">
          {/* By Vehicle / Taxi */}
          <div className="flex gap-3">
            <span className="flex-shrink-0 w-8 h-8 rounded-lg bg-brand-navy flex items-center justify-center">
              <svg className="w-4 h-4 text-brand-cyan" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 18.75a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h6m-9 0H3.375a1.125 1.125 0 01-1.125-1.125V14.25m17.25 4.5a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h1.125c.621 0 1.129-.504 1.09-1.124a17.902 17.902 0 00-3.213-9.193 2.056 2.056 0 00-1.58-.86H14.25M16.5 18.75h-2.25m0-11.177v-.958c0-.568-.422-1.048-.987-1.106a48.554 48.554 0 00-10.026 0 1.106 1.106 0 00-.987 1.106v7.635m12-6.677v6.677m0 4.5v-4.5m0 0h-12" />
              </svg>
            </span>
            <div>
              <p className="text-xs font-bold text-brand-navy mb-0.5">By Vehicle / Taxi</p>
              <p className="text-slate-500 text-xs leading-relaxed">Take Garden Estate Road off Thika Road (near Ridgeways). 752 San Jose&apos; is on the left. Ample parking is available within the compound.</p>
            </div>
          </div>
          {/* Walking from CBD */}
          <div className="flex gap-3">
            <span className="flex-shrink-0 w-8 h-8 rounded-lg bg-brand-navy flex items-center justify-center">
              <svg className="w-4 h-4 text-brand-cyan" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" />
              </svg>
            </span>
            <div>
              <p className="text-xs font-bold text-brand-navy mb-0.5">From the CBD</p>
              <p className="text-slate-500 text-xs leading-relaxed">Take Thika Road from the CBD. Exit at the Garden Estate / Ridgeways interchange and follow Garden Estate Road. 752 San Jose&apos; is a short drive from the junction.</p>
            </div>
          </div>
          {/* Public Transit */}
          <div className="flex gap-3">
            <span className="flex-shrink-0 w-8 h-8 rounded-lg bg-brand-navy flex items-center justify-center">
              <svg className="w-4 h-4 text-brand-cyan" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 3.75H19.5a.75.75 0 01.75.75v4.5a.75.75 0 01-.75.75H8.25m0-6H6a2.25 2.25 0 00-2.25 2.25v13.5A2.25 2.25 0 006 20.25h1.5m0-16.5v16.5m0 0H19.5a.75.75 0 00.75-.75V8.25a.75.75 0 00-.75-.75H7.5" />
              </svg>
            </span>
            <div>
              <p className="text-xs font-bold text-brand-navy mb-0.5">By Public Transit</p>
              <p className="text-slate-500 text-xs leading-relaxed">Take any matatu headed to Garden Estate / Ridgeways via Thika Road. Alight at the Garden Estate Road stage and walk to 752 San Jose&apos;.</p>
            </div>
          </div>
        </div>
        <Link
          href="https://maps.google.com/?q=752+San+Jose+Garden+Estate+Road+Nairobi"
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 inline-flex items-center gap-1.5 text-brand-cyan text-xs font-semibold hover:underline"
        >
          Open in Google Maps
          <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
          </svg>
        </Link>
      </div>
    </div>
  );
}
