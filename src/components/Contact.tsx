"use client";

import { useState } from "react";
import {
  AtSign,
  Check,
  Code2,
  Copy,
  Link2,
  Mail,
  MessageCircle,
} from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import { CONTACTS } from "@/lib/contacts";
import { SITE } from "@/lib/site";

const ICONS = {
  github: Code2,
  envelope: Mail,
  linkedin: Link2,
  twitter: AtSign,
  whatsapp: MessageCircle,
} as const;

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SITE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <footer
      id="contact"
      className="scroll-mt-24 border-t border-border bg-inverse px-4 py-12 pb-24 text-inverse-foreground sm:px-6 sm:py-16 lg:px-8 dark:border-white/10"
      aria-labelledby="contact-heading"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          id="contact-heading"
          index="03"
          eyebrow="Contact"
          title="Let's work together"
          description="Prefer email or chat? Pick whatever works for you."
          tone="dark"
        />

        <ul className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {CONTACTS.map((contact) => {
            const Icon = ICONS[contact.icon];
            const isEmail = contact.icon === "envelope";

            return (
              <li key={contact.id}>
                <div className="flex items-stretch gap-2">
                  <a
                    href={contact.link}
                    target={isEmail ? undefined : "_blank"}
                    rel={isEmail ? undefined : "noopener noreferrer"}
                    className="flex min-h-11 flex-1 items-center gap-3 rounded-xl border border-white/15 bg-white/5 px-4 py-3 transition hover:border-accent hover:bg-white/10"
                  >
                    <Icon className="h-5 w-5 shrink-0 text-accent" aria-hidden />
                    <span className="min-w-0">
                      <span className="block text-xs uppercase tracking-wide text-white/60">
                        {contact.label}
                      </span>
                      <span className="block truncate text-sm font-medium">
                        {contact.text}
                      </span>
                    </span>
                    {!isEmail ? (
                      <span className="sr-only"> (opens in a new tab)</span>
                    ) : null}
                  </a>
                  {isEmail ? (
                    <button
                      type="button"
                      onClick={copyEmail}
                      className="relative inline-flex min-h-11 min-w-11 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-white transition hover:border-accent hover:bg-white/10"
                      aria-label={copied ? "Email copied" : "Copy email address"}
                    >
                      <Copy
                        className={`absolute h-4 w-4 transition-all duration-300 ease-out ${
                          copied
                            ? "scale-50 opacity-0"
                            : "scale-100 opacity-100"
                        }`}
                        aria-hidden
                      />
                      <Check
                        className={`absolute h-4 w-4 text-green-400 transition-all duration-300 ease-out ${
                          copied
                            ? "scale-100 opacity-100"
                            : "scale-50 opacity-0"
                        }`}
                        aria-hidden
                      />
                    </button>
                  ) : null}
                </div>
              </li>
            );
          })}
        </ul>

        <p className="mt-10 text-sm text-white/55">
          Designed and developed by Said Nizamudin. © 2026
        </p>
        <div aria-live="polite" className="sr-only">
          {copied ? "Email copied to clipboard" : ""}
        </div>
      </div>
    </footer>
  );
}
