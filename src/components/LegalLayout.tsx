import { Link, useRouter } from "@tanstack/react-router";
import { useTranslation } from "react-i18next";
import { Logo } from "./Logo";
import { Footer } from "./Footer";
import { LanguageSwitcher } from "./LanguageSwitcher";


type Props = {
  title: string;
  updated?: string;
  children: React.ReactNode;
};

export function LegalLayout({ title, updated, children }: Props) {
  const { t } = useTranslation();
  const router = useRouter();

  function handleReturn(e: React.MouseEvent<HTMLAnchorElement>) {
    e.preventDefault();
    let stored: { path: string; scrollY: number } | null = null;
    try {
      const raw = sessionStorage.getItem("loqora:returnTo");
      if (raw) stored = JSON.parse(raw);
    } catch {}

    if (stored && stored.path) {
      sessionStorage.removeItem("loqora:returnTo");
      const targetScroll = stored.scrollY ?? 0;
      const onSamePage = window.location.pathname === stored.path.split(/[?#]/)[0];
      if (onSamePage) {
        window.scrollTo({ top: targetScroll });
        return;
      }
      router.navigate({ to: stored.path }).then(() => {
        requestAnimationFrame(() => {
          window.scrollTo({ top: targetScroll });
          // Second pass after layout settles (images, lazy sections)
          setTimeout(() => window.scrollTo({ top: targetScroll }), 80);
        });
      });
      return;
    }

    // Fallback: try browser back if we have history within this site, else go home
    if (window.history.length > 1 && document.referrer && document.referrer.includes(window.location.host)) {
      window.history.back();
    } else {
      router.navigate({ to: "/" });
    }
  }

  return (
    <>
      <header className="fixed top-0 inset-x-0 z-50 py-4">
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <nav className="flex items-center justify-between rounded-2xl px-4 md:px-6 py-3 border border-white/10 bg-background/70 backdrop-blur-xl">
            <Link to="/" aria-label="LOQORA® — home" className="flex items-center">
              <Logo size={34} showWordmark={true} />
            </Link>
            <LanguageSwitcher />
          </nav>
        </div>
      </header>
      <main className="pt-32 pb-24">
        <article className="mx-auto max-w-3xl px-6 md:px-8">
          <h1 className="text-3xl md:text-4xl font-semibold tracking-tight text-foreground">
            {title}
          </h1>
          {updated && (
            <p className="mt-3 text-[12px] uppercase tracking-[0.2em] text-foreground/45">
              {updated}
            </p>
          )}
          <div className="mt-10 space-y-6 text-[15px] leading-relaxed text-foreground/75">
            {children}
          </div>
          <div className="mt-16">
            <a
              href="/"
              onClick={handleReturn}
              className="text-[13px] uppercase tracking-[0.2em] text-[oklch(0.82_0.09_220)] hover:text-primary transition-colors cursor-pointer"
            >
              {t("legal.back")}
            </a>
          </div>
        </article>
      </main>
      <Footer />
    </>
  );
}

