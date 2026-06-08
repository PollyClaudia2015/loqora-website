import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { useServerFn } from "@tanstack/react-start";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Check,
  CheckCircle2,
  Calendar,
  Sparkles,
  ShieldCheck,
  Eye,
  UserCheck,
} from "lucide-react";
import { z } from "zod";
import { toast } from "sonner";
import { WHATSAPP_HREF } from "@/config/site-config";
import { getContactSubmissions } from "@/lib/contact-debug.functions";

const schema = z.object({
  name: z.string().trim().min(2).max(80),
  company: z.string().trim().min(1).max(120),
  email: z.string().trim().email().max(160),
  phone: z.string().trim().min(5).max(40),
  volume: z.string().min(1),
});

const TRUST_ICONS = [UserCheck, ShieldCheck, Sparkles, Eye];

export function Contact() {
  const { t, i18n } = useTranslation();
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [volume, setVolume] = useState("");

  const steps = t("contactV2.steps", { returnObjects: true }) as { k: string; v: string }[];
  const deliverables = t("contactV2.deliverables", { returnObjects: true }) as string[];
  const trustItems = t("contactV2.trust", { returnObjects: true }) as string[];
  const labels = t("contactV2.labels", { returnObjects: true }) as Record<string, string>;
  const placeholders = t("contactV2.placeholders", { returnObjects: true }) as Record<string, string>;
  const volumes = t("contactV2.volumes", { returnObjects: true }) as Record<string, string>;

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const data = {
      name: String(fd.get("name") ?? ""),
      company: String(fd.get("company") ?? ""),
      email: String(fd.get("email") ?? ""),
      phone: String(fd.get("phone") ?? ""),
      volume,
    };
    const parsed = schema.safeParse(data);
    if (!parsed.success) {
      toast.error(t("contactV2.toastError"));
      return;
    }
    setSubmitting(true);
    try {
      const sectorKey = ({ "<50": "a", "50-200": "b", "200-500": "c", ">500": "d" } as Record<string, string>)[volume];
      const sectorLabel = sectorKey ? volumes[sectorKey] : volume;
      const res = await fetch("/api/public/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: data.name,
          company: data.company,
          email: data.email,
          phone: data.phone,
          sector: sectorLabel,
          message: "",
          language: i18n.language,
        }),
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const json = (await res.json().catch(() => ({}))) as { success?: boolean };
      if (!json.success) throw new Error("Email not queued");
      setSubmitted(true);
      toast.success(t("contactV2.toastSuccess"));
    } catch (err) {
      console.error("Contact form submit failed", err);
      toast.error(t("contactV2.toastSendError") || "Could not send your request. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section id="contact" className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_15%_25%,oklch(0.86_0.19_128/0.09),transparent_70%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_55%_at_85%_75%,oklch(0.55_0.18_265/0.16),transparent_70%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_40%_35%_at_78%_30%,oklch(0.86_0.19_128/0.08),transparent_75%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent,oklch(0.16_0.04_265/0.5))]" />
        <div
          className="absolute inset-0 opacity-[0.022]"
          style={{
            backgroundImage:
              "linear-gradient(oklch(1 0 0) 1px, transparent 1px), linear-gradient(90deg, oklch(1 0 0) 1px, transparent 1px)",
            backgroundSize: "64px 64px",
          }}
        />
      </div>

      <div className="mx-auto max-w-7xl px-4 md:px-6 grid lg:grid-cols-2 gap-10 lg:gap-12 items-start">
        <div className="lg:pt-2 space-y-7">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-primary/25 bg-primary/10 px-3 py-1.5 text-[12px] md:text-[10.5px] font-semibold uppercase tracking-[0.18em] text-primary">
              <span className="size-1.5 rounded-full bg-primary/80" />
              {t("contactV2.eyebrow")}
            </span>

            <h2 className="mt-5 text-4xl md:text-5xl font-semibold leading-[1.08] tracking-[-0.025em]">
              {(t("contactV2.title") as string).split(/(LOQORA®?)/g).map((part, i) =>
                part === "LOQORA®" || part === "LOQORA" ? (
                  <span key={i} className="whitespace-nowrap">
                    LOQ<span style={{ color: "#A8E63A" }}>O</span>RA
                    {part === "LOQORA®" && <sup className="text-[0.55em] ml-0.5 font-medium">®</sup>}
                  </span>
                ) : (
                  <span key={i}>{part}</span>
                )
              )}
            </h2>

            <p className="mt-4 text-[15px] text-foreground/75 leading-[1.65] max-w-xl">
              {t("contactV2.subtitle")}
            </p>
          </div>

          <ol className="relative grid sm:grid-cols-2 gap-x-5 gap-y-4">
            {steps.map((s, i) => (
              <li
                key={s.k}
                className="relative rounded-xl border border-white/10 bg-white/[0.02] p-4"
              >
                <div className="flex items-center gap-2.5">
                  <span className="inline-flex size-6 items-center justify-center rounded-full border border-primary/30 bg-primary/10 text-[12px] md:text-[11px] font-semibold text-primary">
                    {i + 1}
                  </span>
                  <span className="text-[13.5px] font-semibold tracking-tight text-foreground">
                    {s.k}
                  </span>
                </div>
                <p className="mt-1.5 pl-[34px] text-[12.5px] text-muted-foreground leading-relaxed">
                  {s.v}
                </p>
              </li>
            ))}
          </ol>

          <blockquote className="relative pl-5 border-l-2 border-primary/40">
            <p className="text-[14.5px] text-foreground/90 leading-relaxed italic">
              "{t("contactV2.quote")}"
            </p>
          </blockquote>

          <div className="relative rounded-2xl border border-white/10 bg-gradient-to-b from-white/[0.04] to-white/[0.01] backdrop-blur-sm p-5">
            <div className="absolute top-0 left-5 right-5 h-px bg-gradient-to-r from-transparent via-primary/35 to-transparent" />
            <div className="flex items-center gap-2.5 mb-3.5">
              <div className="size-6 rounded-md bg-primary/15 border border-primary/30 flex items-center justify-center">
                <Sparkles className="size-3 text-primary" />
              </div>
              <h3 className="text-[12px] md:text-[11.5px] font-semibold uppercase tracking-[0.14em] text-foreground/90">
                {t("contactV2.deliverablesTitle")}
              </h3>
            </div>
            <ul className="grid sm:grid-cols-2 gap-x-5 gap-y-2">
              {deliverables.map((d) => (
                <li key={d} className="flex items-start gap-2 text-[13px] text-foreground/85">
                  <Check className="mt-[3px] size-3.5 text-primary shrink-0" strokeWidth={2.75} />
                  <span className="leading-snug">{d}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="relative lg:sticky lg:top-24">
          <div className="absolute -inset-8 -z-10 bg-[radial-gradient(ellipse_at_center,oklch(0.86_0.19_128/0.16),transparent_70%)] blur-3xl" />
          <div className="absolute -inset-12 -z-20 bg-[radial-gradient(ellipse_at_center,oklch(0.55_0.18_265/0.22),transparent_75%)] blur-3xl" />

          <div className="relative rounded-3xl border border-white/15 bg-gradient-to-b from-white/[0.075] via-white/[0.04] to-white/[0.02] backdrop-blur-2xl p-7 md:p-9 shadow-[0_50px_120px_-30px_rgba(0,0,0,0.75),inset_0_1px_0_0_rgba(255,255,255,0.08)]">
            <div className="absolute top-0 left-10 right-10 h-px bg-gradient-to-r from-transparent via-primary/60 to-transparent" />
            <div className="absolute -top-px -right-px size-40 rounded-tr-3xl bg-[radial-gradient(circle_at_top_right,oklch(0.86_0.19_128/0.18),transparent_70%)] pointer-events-none" />

            {submitted ? (
              <div className="text-center py-12">
                <div className="mx-auto size-14 rounded-full bg-primary/15 border border-primary/30 flex items-center justify-center mb-5">
                  <CheckCircle2 className="size-7 text-primary" />
                </div>
                <h3 className="text-2xl font-semibold tracking-tight">
                  {t("contactV2.successTitle")}
                </h3>
                <p className="text-muted-foreground mt-3 max-w-sm mx-auto text-[14.5px] leading-relaxed">
                  {t("contactV2.successBody")}
                </p>
              </div>
            ) : (
              <>
                <div className="mb-6 relative">
                  <span
                    className="inline-flex items-center rounded-full border border-primary/25 bg-primary/10 px-2.5 py-1 text-[9.5px] font-semibold uppercase tracking-[0.16em] text-primary mb-3"
                    style={{ gap: "10px" }}
                  >
                    <span
                      aria-hidden
                      style={{
                        width: "7px",
                        height: "7px",
                        borderRadius: "9999px",
                        backgroundColor: "#B8FF6A",
                        boxShadow: "0 0 6px rgba(184,255,106,0.55)",
                      }}
                    />
                    {t("contactV2.limited")}
                  </span>
                  <h3 className="text-[22px] md:text-[24px] font-semibold tracking-tight leading-tight">
                    {t("contactV2.formTitle")}
                  </h3>
                  <p className="mt-2 text-[13.5px] text-muted-foreground leading-relaxed">
                    {t("contactV2.formSubtitle")}
                  </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid sm:grid-cols-2 gap-3.5">
                    <Field id="name" label={labels.name} placeholder={placeholders.name} />
                    <Field id="company" label={labels.company} placeholder={placeholders.company} />
                  </div>
                  <Field id="email" label={labels.email} type="email" placeholder={placeholders.email} />
                  <Field id="phone" label={labels.phone} type="tel" placeholder={placeholders.phone} />

                  <div className="space-y-1.5">
                    <Label htmlFor="volume" className="text-[12.5px] font-medium text-foreground/80">
                      {labels.volume}
                    </Label>
                    <Select value={volume} onValueChange={setVolume}>
                      <SelectTrigger
                        id="volume"
                        className="bg-white/[0.04] border-white/14 hover:border-white/22 h-11 rounded-xl text-[14px] transition-colors"
                      >
                        <SelectValue placeholder={placeholders.volume} />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="<50">{volumes.a}</SelectItem>
                        <SelectItem value="50-200">{volumes.b}</SelectItem>
                        <SelectItem value="200-500">{volumes.c}</SelectItem>
                        <SelectItem value=">500">{volumes.d}</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="grid sm:grid-cols-[1.4fr_1fr] gap-3 pt-2">
                    <Button
                      type="submit"
                      disabled={submitting}
                      className="rounded-xl font-semibold h-12 text-[14px]"
                    >
                      <Calendar className="size-4 mr-1.5" />
                      {submitting ? t("contactV2.sending") : t("contactV2.submit")}
                    </Button>
                    <Button
                      asChild
                      variant="outline"
                      className="rounded-xl h-12 text-[14px] border-white/15 bg-white/[0.02] hover:bg-white/[0.05]"
                    >
                      <a
                        href={WHATSAPP_HREF}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <svg
                          className="size-4 mr-1.5"
                          viewBox="0 0 24 24"
                          fill="currentColor"
                          aria-hidden="true"
                        >
                          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                        </svg>
                        {t("contactV2.contactBtn")}
                      </a>
                    </Button>
                  </div>

                  <div className="pt-4 mt-2 border-t border-white/10">
                    <ul className="grid grid-cols-2 gap-x-4 gap-y-2.5">
                      {trustItems.map((label, i) => {
                        const Icon = TRUST_ICONS[i] ?? Sparkles;
                        return (
                          <li
                            key={label}
                            className="flex items-center gap-2 text-[12px] text-muted-foreground"
                          >
                            <Icon className="size-3.5 text-primary/85 shrink-0" />
                            <span className="leading-tight">{label}</span>
                          </li>
                        );
                      })}
                    </ul>
                  </div>

                  <p className="text-[12px] md:text-[11px] text-muted-foreground/70 pt-1 leading-relaxed">
                    {t("contactV2.consent")}
                  </p>
                </form>
              </>
            )}
          </div>
        </div>
      </div>

      <ContactDebugPanel />
    </section>
  );
}

function ContactDebugPanel() {
  const [visible, setVisible] = useState(false);
  const [rows, setRows] = useState<Array<{
    message_id: string;
    status: string;
    created_at: string;
    metadata: { name?: string; company?: string; email?: string } | null;
  }>>([]);
  const fetchSubmissions = useServerFn(getContactSubmissions);

  useEffect(() => {
    if (!import.meta.env.DEV) {
      const params = new URLSearchParams(window.location.search);
      if (params.get("admin") !== "debug") return;
    }
    setVisible(true);
    fetchSubmissions({ data: undefined })
      .then((data) => setRows(data as typeof rows))
      .catch((err) => console.error("Debug panel fetch failed", err));
  }, [fetchSubmissions]);

  if (!visible) return null;

  return (
    <div className="mx-auto max-w-7xl px-4 md:px-6 mt-12">
      <div className="rounded-xl border border-red-500/30 bg-red-950/20 backdrop-blur-sm p-5">
        <h4 className="text-sm font-semibold text-red-400 mb-3 uppercase tracking-wider">
          Admin Debug — Last 20 Contact Submissions
        </h4>
        {rows.length === 0 ? (
          <p className="text-xs text-red-300/70">No submissions found.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-red-500/20 text-red-300/80">
                  <th className="pb-2 pr-4 font-medium">Timestamp</th>
                  <th className="pb-2 pr-4 font-medium">Name</th>
                  <th className="pb-2 pr-4 font-medium">Company</th>
                  <th className="pb-2 pr-4 font-medium">Email</th>
                  <th className="pb-2 pr-4 font-medium">Status</th>
                  <th className="pb-2 font-medium">Message ID</th>
                </tr>
              </thead>
              <tbody className="text-red-100/80">
                {rows.map((r) => (
                  <tr key={r.message_id} className="border-b border-red-500/10">
                    <td className="py-2 pr-4 whitespace-nowrap">{new Date(r.created_at).toLocaleString()}</td>
                    <td className="py-2 pr-4">{r.metadata?.name ?? "—"}</td>
                    <td className="py-2 pr-4">{r.metadata?.company ?? "—"}</td>
                    <td className="py-2 pr-4">{r.metadata?.email ?? "—"}</td>
                    <td className="py-2 pr-4">
                      <span className={`inline-block rounded px-1.5 py-0.5 text-[10px] font-semibold uppercase ${
                        r.status === "sent"
                          ? "bg-green-500/20 text-green-300"
                          : r.status === "pending"
                          ? "bg-yellow-500/20 text-yellow-300"
                          : "bg-red-500/20 text-red-300"
                      }`}>
                        {r.status}
                      </span>
                    </td>
                    <td className="py-2 font-mono text-[10px] opacity-70">{r.message_id}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

function Field({
  id,
  label,
  type = "text",
  placeholder,
}: {
  id: string;
  label: string;
  type?: string;
  placeholder?: string;
}) {
  return (
    <div className="space-y-1.5">
      <Label htmlFor={id} className="text-[12.5px] font-medium text-foreground/80">
        {label}
      </Label>
      <Input
        id={id}
        name={id}
        type={type}
        placeholder={placeholder}
        className="bg-white/[0.04] border-white/14 hover:border-white/22 focus-visible:border-primary/45 h-11 rounded-xl text-[14px] placeholder:text-muted-foreground/50 transition-colors"
      />
    </div>
  );
}
