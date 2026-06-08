import { useTranslation } from "react-i18next";
import { Link } from "@tanstack/react-router";
import { Logo } from "./Logo";
import { Mail, Phone, MapPin, ArrowUp } from "lucide-react";
import { SITE_CONFIG, TEL_HREF, MAILTO_HREF } from "@/config/site-config";

function LinkedInIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}

function FacebookIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
    </svg>
  );
}

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
    </svg>
  );
}

function TikTokIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.28-1.33-3.89-3.75-4.06-6.37-.06-.64.01-1.28.17-1.89.39-1.45 1.26-2.74 2.4-3.62 1.39-1.1 3.2-1.64 5-1.56.04.35.07.7.1 1.05-.98.04-1.96.23-2.86.62-.92.39-1.73.95-2.4 1.63-.68.7-1.2 1.54-1.5 2.45-.32.96-.36 2-.14 2.98.32 1.43 1.16 2.71 2.28 3.55 1.05.8 2.38 1.24 3.72 1.27 1.15.04 2.31-.24 3.32-.81 1.08-.6 1.95-1.49 2.5-2.53.38-.72.6-1.51.67-2.31.05-.55.04-1.1.04-1.65V5.2c-1.58.02-3.15-.02-4.73-.07V.02z" />
    </svg>
  );
}

function XIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

const socialLinks: { label: string; href: string; Icon: (p: { className?: string }) => React.ReactElement }[] = [
  { label: "LinkedIn", href: SITE_CONFIG.social.linkedin || "#", Icon: LinkedInIcon },
  { label: "Facebook", href: SITE_CONFIG.social.facebook || "#", Icon: FacebookIcon },
  { label: "Instagram", href: SITE_CONFIG.social.instagram || "#", Icon: InstagramIcon },
  { label: "TikTok", href: SITE_CONFIG.social.tiktok || "#", Icon: TikTokIcon },
  { label: "X", href: SITE_CONFIG.social.x || "#", Icon: XIcon },
];

export function Footer() {
  const { t } = useTranslation();
  const year = new Date().getFullYear();

  const exploreLinks = t("footerV2.exploreLinks", { returnObjects: true }) as {
    label: string;
    href: string;
  }[];
  const legalLinks = t("footerV2.legalLinks", { returnObjects: true }) as {
    label: string;
    href: string;
  }[];

  function handleSmoothScroll(e: React.MouseEvent<HTMLAnchorElement>, href: string) {
    e.preventDefault();
    const id = href.replace("#", "");
    const el = document.getElementById(id);
    if (!el) return;
    const offset = 80;
    const top = el.getBoundingClientRect().top + window.scrollY - offset;
    window.scrollTo({ top, behavior: "smooth" });
  }

  function scrollToTop(e: React.MouseEvent<HTMLAnchorElement>) {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  return (
    <footer className="relative overflow-hidden">
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/[0.07] to-transparent"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute left-1/2 -translate-x-1/2 -top-32 w-[60%] h-48 bg-[radial-gradient(ellipse_at_center,oklch(0.55_0.13_260/0.12),transparent_70%)] blur-[160px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute right-[15%] -top-20 w-[30%] h-40 bg-[radial-gradient(ellipse_at_center,oklch(0.82_0.09_220/0.08),transparent_70%)] blur-[140px]"
        aria-hidden="true"
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-transparent via-background/50 to-background" />

      <div className="relative mx-auto max-w-6xl px-6 md:px-8 pt-12 md:pt-16">
        <div className="flex flex-col items-center text-center">
          <Logo size={44} />
          <p className="mt-7 text-[12px] font-medium uppercase tracking-[0.24em] text-foreground/55">
            {t("footerV2.tagline")}
          </p>
          <p className="mt-2 text-[13px] tracking-wide text-foreground/50">
            {t("footerV2.industriesLine")}
          </p>
        </div>

        <div className="mt-10 md:mt-12 grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-8">
          <div className="space-y-5">
            <h4 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-foreground/40">
              {t("footerV2.contactTitle")}
            </h4>
            <ul className="space-y-3.5">
              <li>
                <a
                  href={MAILTO_HREF}
                  className="group inline-flex items-center gap-2.5 text-[13px] text-foreground/70 hover:text-primary transition-colors duration-300"
                >
                  <Mail
                    className="size-3.5 text-foreground/35 group-hover:text-primary/80 transition-colors duration-300"
                    strokeWidth={1.5}
                  />
                  {SITE_CONFIG.contact.email}
                </a>
              </li>
              <li>
                <a
                  href={TEL_HREF}
                  className="group inline-flex items-center gap-2.5 text-[13px] text-foreground/70 hover:text-primary transition-colors duration-300"
                >
                  <Phone
                    className="size-3.5 text-foreground/35 group-hover:text-primary/80 transition-colors duration-300"
                    strokeWidth={1.5}
                  />
                  {SITE_CONFIG.contact.phone}
                </a>
              </li>
              <li className="inline-flex items-center gap-2.5 text-[13px] text-foreground/50">
                <MapPin className="size-3.5 text-foreground/35" strokeWidth={1.5} />
                {t("footerV2.location")}
              </li>
            </ul>
          </div>

          <div className="space-y-5">
            <h4 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-foreground/40">
              {t("footerV2.exploreTitle")}
            </h4>
            <ul className="space-y-3">
              {exploreLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    onClick={(e) => handleSmoothScroll(e, link.href)}
                    className="group inline-flex items-center gap-1.5 text-[13px] text-foreground/65 hover:text-primary transition-all duration-300 hover:translate-x-0.5"
                  >
                    <span className="inline-block w-0 group-hover:w-2 transition-all duration-300 overflow-hidden">
                      <span className="inline-block text-primary/70">›</span>
                    </span>
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-5">
            <h4 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-foreground/40">
              {t("footerV2.legalTitle")}
            </h4>
            <ul className="space-y-3">
              {legalLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      try {
                        if (window.location.pathname !== link.href) {
                          sessionStorage.setItem(
                            "loqora:returnTo",
                            JSON.stringify({
                              path:
                                window.location.pathname +
                                window.location.search +
                                window.location.hash,
                              scrollY: window.scrollY,
                            }),
                          );
                        }
                      } catch {}
                      if (window.location.pathname === link.href) {
                        window.scrollTo({ top: 0, behavior: "smooth" });
                      } else {
                        window.location.assign(link.href);
                      }
                    }}
                    className="text-[13px] text-foreground/65 hover:text-primary transition-colors duration-300"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-5">
            <h4 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-foreground/40">
              {t("footerV2.followTitle")}
            </h4>
            <ul className="space-y-3">
              {socialLinks.map(({ label, href, Icon }) => (
                <li key={label}>
                  <a
                    href={href}
                    className="group inline-flex items-center gap-2.5 text-[13px] text-foreground/65 hover:text-primary transition-colors duration-300"
                    aria-label={label}
                  >
                    <Icon className="size-4 text-foreground/40 group-hover:text-primary/80 transition-colors duration-300" />
                    <span>{label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-10 md:mt-12 h-px bg-gradient-to-r from-transparent via-white/[0.07] to-transparent" />

        <div className="pt-5 pb-8 md:pb-10 grid grid-cols-1 md:grid-cols-3 items-center gap-6 md:gap-12 text-center">
          <p className="text-[11.5px] text-foreground/50 tracking-wide md:text-left">
            © {year} {SITE_CONFIG.companyName} · {t("footerV2.rights")}
          </p>

          <div className="flex justify-center">
            <a
              href="#top"
              onClick={scrollToTop}
              className="group inline-flex items-center gap-1.5 text-[12px] text-[oklch(0.82_0.09_220)] hover:text-primary transition-all duration-300"
            >
              <ArrowUp
                className="size-3.5 group-hover:-translate-y-0.5 transition-transform duration-300"
                strokeWidth={1.5}
              />
              <span className="uppercase tracking-[0.2em]">{t("footerV2.backToTop")}</span>
            </a>
          </div>

        </div>
      </div>
    </footer>
  );
}
