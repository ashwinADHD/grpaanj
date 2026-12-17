import { useState } from "react";
import { ArrowUpRight, Check, Copy, Mail, MapPin, Phone } from "lucide-react";

interface PhoneEntry {
  readonly display: string;
  readonly href: string;
}

interface ContactDetailsProps {
  companyName: string;
  address: string;
  mapUrl: string;
  phones: readonly PhoneEntry[];
  email: string;
}

export default function ContactDetails({
  companyName,
  address,
  mapUrl,
  phones,
  email,
}: ContactDetailsProps) {
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  async function copyValue(key: string, value: string) {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedKey(key);
      window.setTimeout(() => setCopiedKey(null), 2000);
    } catch {
      // Ignore clipboard permission errors
    }
  }

  return (
    <div className="rounded-xl border border-line bg-surface p-6 shadow-sm sm:p-8">
      <h2 className="font-heading text-xl font-bold text-heading">
        Direct Contact
      </h2>

      <div className="mt-6 space-y-6 text-sm text-body">
        <div className="flex items-start gap-3">
          <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-accent" />
          <div>
            <p className="font-semibold text-heading">{companyName}</p>
            <p className="mt-1 leading-relaxed">{address}</p>
            <a
              href={mapUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-accent transition-colors hover:text-accent-hover"
            >
              <span>View on Google Maps</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>

        <div className="flex items-start gap-3">
          <Phone className="mt-0.5 h-5 w-5 shrink-0 text-accent" />
          <div className="flex-1">
            <p className="font-semibold text-heading">Call Us</p>
            <div className="mt-1.5 space-y-1.5">
              {phones.map((phone) => (
                <div
                  key={phone.href}
                  className="flex flex-wrap items-center justify-between gap-2"
                >
                  <a
                    href={phone.href}
                    className="transition-colors hover:text-accent"
                  >
                    {phone.display}
                  </a>
                  <button
                    type="button"
                    onClick={() => copyValue(phone.href, phone.display)}
                    aria-label={`Copy ${phone.display}`}
                    className="inline-flex items-center gap-1 rounded border border-line px-2 py-0.5 text-xs text-body transition-colors hover:border-accent hover:text-accent"
                  >
                    {copiedKey === phone.href ? (
                      <>
                        <Check className="h-3 w-3 text-emerald-600" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3 w-3" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="flex items-start gap-3">
          <Mail className="mt-0.5 h-5 w-5 shrink-0 text-accent" />
          <div className="flex-1">
            <p className="font-semibold text-heading">Mail Us</p>
            <div className="mt-1.5 flex flex-wrap items-center justify-between gap-2">
              <a
                href={`mailto:${email}`}
                className="break-all transition-colors hover:text-accent"
              >
                {email}
              </a>
              <button
                type="button"
                onClick={() => copyValue("email", email)}
                aria-label={`Copy ${email}`}
                className="inline-flex items-center gap-1 rounded border border-line px-2 py-0.5 text-xs text-body transition-colors hover:border-accent hover:text-accent"
              >
                {copiedKey === "email" ? (
                  <>
                    <Check className="h-3 w-3 text-emerald-600" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3 w-3" />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
