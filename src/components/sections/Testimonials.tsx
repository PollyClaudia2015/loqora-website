import { Stethoscope, Hotel, Home, CheckCircle2 } from "lucide-react";
import type { LucideIcon } from "lucide-react";

type Outcome = {
  title: string;
  Icon: LucideIcon;
  bullets: string[];
};

const outcomes: Outcome[] = [
  {
    title: "Clinics",
    Icon: Stethoscope,
    bullets: [
      "Fewer no-show appointments",
      "Reduced reception workload",
      "Better patient communication",
      "More predictable schedules",
    ],
  },
  {
    title: "Restaurants",
    Icon: Hotel,
    bullets: [
      "Fewer reservation errors",
      "Better team coordination",
      "Improved guest experience",
      "Automated reservation reminders",
    ],
  },
  {
    title: "Real Estate",
    Icon: Home,
    bullets: [
      "Faster lead response",
      "More confirmed visits",
      "Structured follow-up",
      "Better broker coordination",
    ],
  },
];

export function Testimonials() {
  return (
    <section className="py-16 md:py-24 relative">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <div className="max-w-3xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.025] px-3 py-1.5 text-[10.5px] font-medium uppercase tracking-[0.16em] text-muted-foreground">
            <span className="size-1.5 rounded-full bg-primary" />
            Operational outcomes
          </div>
          <h2 className="mt-6 text-4xl md:text-5xl font-semibold leading-[1.1] tracking-[-0.02em]">
            Built for different industries. Designed for real operations.
          </h2>
          <p className="mt-5 text-[16px] text-muted-foreground leading-[1.65]">
            LOQORA® adapts to the operational realities of clinics, restaurants
            and real estate — helping teams reduce manual coordination, improve
            visibility and create smoother customer experiences.
          </p>
        </div>

        <div className="mt-14 grid md:grid-cols-3 gap-5">
          {outcomes.map(({ title, Icon, bullets }) => (
            <article
              key={title}
              className="group relative glass-card rounded-3xl p-7 border-white/[0.06] bg-gradient-to-b from-white/[0.025] to-transparent transition-colors duration-500 hover:border-white/[0.1] flex flex-col"
            >
              <div className="flex items-center justify-between">
                <span className="inline-flex size-9 items-center justify-center rounded-lg border border-white/[0.06] bg-white/[0.025] text-primary">
                  <Icon className="size-4" />
                </span>
                <span className="text-[10px] uppercase tracking-[0.22em] text-muted-foreground/60">
                  {title}
                </span>
              </div>
              <h3 className="mt-4 text-[1.15rem] font-semibold tracking-[-0.01em] leading-snug">
                {title}
              </h3>
              <ul className="mt-4 space-y-2">
                {bullets.map((b) => (
                  <li
                    key={b}
                    className="flex items-center gap-2.5 text-[13px] text-muted-foreground/85"
                  >
                    <CheckCircle2 className="size-3.5 text-primary/80 shrink-0" />
                    {b}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
