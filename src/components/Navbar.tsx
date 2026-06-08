import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { Menu } from "lucide-react";
import { Logo } from "./Logo";
import { Button } from "@/components/ui/button";
import { LanguageSwitcher } from "./LanguageSwitcher";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetTitle,
} from "@/components/ui/sheet";

export function Navbar() {
  const { t } = useTranslation();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = [
    { href: "#clinicas", label: t("nav.clinics") },
    { href: "#restaurantes", label: t("nav.hospitality") },
    { href: "#inmobiliarias", label: t("nav.realEstate") },
    { href: "#how", label: t("nav.how") },
    { href: "#pricing", label: t("nav.pricing") },
    { href: "#faq", label: t("nav.faq") },
  ];

  // Smooth-scroll behavior is handled globally via installSmoothAnchorScroll
  // (see src/lib/smooth-scroll.ts). Anchor clicks are intercepted there with
  // a premium easing curve and the correct sticky-navbar offset.

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled ? "py-2" : "py-4"
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 md:px-6 transition-all duration-300">
        <nav
          className={`flex items-center justify-between rounded-2xl px-4 md:px-6 py-3 transition-all border border-white/10 bg-background/70 backdrop-blur-xl ${
            scrolled ? "shadow-[0_8px_24px_-12px_rgba(0,0,0,0.5)]" : ""
          }`}
        >
          <a
            href="#top"
            aria-label="LOQORA® — back to top"
            className="flex items-center"
          >
            <Logo size={34} showWordmark={true} />
          </a>
          <ul className="hidden md:flex items-center gap-4 lg:gap-6 text-[12px] lg:text-[13px] font-medium text-muted-foreground ml-4 lg:ml-8">
            {links.map((l, i) => (
              <li key={`${l.label}-${i}`}>
                <a
                  href={l.href}
                  className="relative text-foreground/75 hover:text-foreground transition-colors duration-200 after:absolute after:left-0 after:-bottom-1 after:h-px after:w-0 after:bg-primary after:transition-all hover:after:w-full whitespace-nowrap"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2">
            <LanguageSwitcher />
            <Button
              asChild
              size="sm"
              className="hidden sm:inline-flex rounded-xl font-semibold"
            >
              <a
                href="https://web.whatsapp.com/send?phone=34685610601"
                target="_blank"
                rel="noopener noreferrer"
              >
                {t("nav.contactUs")}
              </a>
            </Button>

            {/* Mobile / tablet menu trigger */}
            <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
              <SheetTrigger asChild>
                <button
                  type="button"
                  aria-label="Open menu"
                  className="md:hidden inline-flex items-center justify-center size-10 rounded-xl border border-white/10 bg-white/[0.03] hover:bg-white/[0.06] text-foreground/85 transition-colors"
                >
                  <Menu className="size-5" />
                </button>
              </SheetTrigger>
              <SheetContent
                side="right"
                className="w-[84%] sm:max-w-sm bg-background/95 backdrop-blur-xl border-l border-white/10 p-0"
              >
                <SheetTitle className="sr-only">Navigation</SheetTitle>
                <div className="flex flex-col h-full">
                  <div className="px-6 pt-6 pb-4 border-b border-white/[0.06]">
                    <Logo size={30} showWordmark={true} />
                  </div>
                  <ul className="flex-1 px-3 py-4 space-y-0.5">
                    {links.map((l, i) => (
                      <li key={`m-${l.label}-${i}`}>
                        <a
                          href={l.href}
                          onClick={() => setMobileOpen(false)}
                          className="block rounded-xl px-4 py-3 text-[15px] font-medium text-foreground/85 hover:text-foreground hover:bg-white/[0.04] transition-colors"
                        >
                          {l.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                  <div className="px-6 py-5 border-t border-white/[0.06]">
                    <Button
                      asChild
                      className="w-full h-11 rounded-xl font-semibold"
                      onClick={() => setMobileOpen(false)}
                    >
                      <a
                        href="https://web.whatsapp.com/send?phone=34685610601"
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => setMobileOpen(false)}
                      >
                        {t("nav.contactUs")}
                      </a>
                    </Button>
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </nav>
      </div>
    </header>
  );
}
