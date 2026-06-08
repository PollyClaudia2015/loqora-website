import { ShieldCheck, Lock, MapPin, FileCheck2, Handshake, Clock3 } from "lucide-react";

const signals = [
  { Icon: ShieldCheck, label: "GDPR aligned", note: "EU data handling" },
  { Icon: Lock, label: "Encrypted transport", note: "TLS end-to-end" },
  { Icon: MapPin, label: "EU-based operations", note: "European infrastructure" },
  { Icon: FileCheck2, label: "Structured implementation", note: "Documented phases" },
  { Icon: Handshake, label: "Dedicated operational lead", note: "Single point of contact" },
  { Icon: Clock3, label: "Operational continuity", note: "No workflow disruption" },
];

export function TrustSignals() {
  return (
    <section
      aria-label="Enterprise trust signals"
      className="relative py-20 md:py-24 border-y border-white/[0.05]"
    >
      <div className="mx-auto max-w-7xl px-5 md:px-6">
        <div className="flex flex-col items-center text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.025] px-3.5 py-1.5 text-[10px] font-medium uppercase tracking-[0.18em] text-primary/75">
            <span className="size-1.5 rounded-full bg-primary/80" />
            Operational coordination layer
          </div>

          <p className="mt-7 text-[15px] md:text-[16px] text-muted-foreground/70 max-w-xl leading-[1.7]">
            The natural evolution of how communication, scheduling and workflows
            move inside a modern service business — connected quietly into a single
            operational environment.
          </p>
        </div>

        <ul className="mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {signals.map(({ Icon, label, note }) => (
            <li
              key={label}
              className="group rounded-2xl border border-white/[0.05] bg-white/[0.02] backdrop-blur-[12px] p-6 transition-colors duration-500 hover:border-white/[0.10] hover:bg-white/[0.03]"
            >
              <div className="flex flex-col gap-3.5">
                <span className="size-7 rounded-md border border-white/[0.05] bg-white/[0.015] flex items-center justify-center">
                  <Icon className="size-[15px] text-primary/70" strokeWidth={1.5} />
                </span>
                <div>
                  <div className="text-[13px] font-medium text-foreground/85 leading-snug">
                    {label}
                  </div>
                  <div className="text-[11.5px] text-muted-foreground/55 mt-1 leading-relaxed">
                    {note}
                  </div>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
