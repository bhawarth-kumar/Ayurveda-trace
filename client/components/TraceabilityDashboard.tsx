import { useEffect, useMemo, useRef, useState } from "react";
import { Card } from "@/components/ui/card";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { Leaf, FlaskConical, Factory, Package, Store, FileDown, ShieldCheck, MapPin } from "lucide-react";

export type StageId = "farm" | "lab" | "processing" | "packaging" | "store";

type Stage = {
  id: StageId;
  label: string;
  icon: JSX.Element;
  x: number;
  y: number;
  date: string;
  gps: string;
  entity: string;
  docs?: { name: string; href: string }[];
  hash?: string;
};

export default function TraceabilityDashboard({ qr }: { qr?: string }) {
  const stages: Stage[] = useMemo(
    () => [
      {
        id: "farm",
        label: "Farm",
        icon: <Leaf className="h-3.5 w-3.5" />,
        x: 38,
        y: 38,
        date: "12 Aug 2025, 09:30",
        gps: "25.61, 85.13",
        entity: "Farmer Rajesh Singh",
        hash: "0xA9F…12B",
      },
      {
        id: "lab",
        label: "Lab",
        icon: <FlaskConical className="h-3.5 w-3.5" />,
        x: 30,
        y: 30,
        date: "16 Aug 2025, 12:10",
        gps: "28.62, 77.20",
        entity: "ISO-17025 Lab",
        docs: [
          { name: "Heavy Metals", href: "#" },
          { name: "Microbial", href: "#" },
        ],
        hash: "0xB21…8CE",
      },
      {
        id: "processing",
        label: "Processing",
        icon: <Factory className="h-3.5 w-3.5" />,
        x: 34,
        y: 28,
        date: "15 Aug 2025, 10:00",
        gps: "28.60, 77.23",
        entity: "Delhi Facility",
        hash: "0x91C…34D",
      },
      {
        id: "packaging",
        label: "Packaging",
        icon: <Package className="h-3.5 w-3.5" />,
        x: 16,
        y: 56,
        date: "18 Aug 2025, 14:40",
        gps: "19.08, 72.88",
        entity: "Mumbai Unit",
        hash: "0x11E…9AA",
      },
      {
        id: "store",
        label: "Store",
        icon: <Store className="h-3.5 w-3.5" />,
        x: 12,
        y: 60,
        date: "22 Aug 2025, 11:05",
        gps: "18.52, 73.85",
        entity: "Pune Retail",
        hash: "0xF3C…77F",
      },
    ],
    [],
  );

  const [active, setActive] = useState<StageId>("farm");
  const [progress, setProgress] = useState(0);
  const pathRef = useRef<SVGPolylineElement | null>(null);

  useEffect(() => {
    let raf: number;
    const start = performance.now();
    const animate = (t: number) => {
      const p = Math.min(1, (t - start) / 2000);
      setProgress(p);
      if (p < 1) raf = requestAnimationFrame(animate);
    };
    raf = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(raf);
  }, []);

  const activeIndex = stages.findIndex((s) => s.id === active);
  const points = stages.map((s) => `${s.x},${s.y}`).join(" ");

  return (
    <div className="grid gap-6 md:grid-cols-[260px,1fr]">
      {/* Timeline */}
      <div className="relative rounded-lg border bg-card p-3 shadow-glow">
        <div className="absolute left-6 top-6 bottom-6 w-0.5 bg-gradient-to-b from-emerald-400/60 via-primary/60 to-amber-400/60" />
        <ul className="relative z-10 space-y-4">
          {stages.map((s, i) => (
            <li key={s.id} className="pl-10">
              <button
                onMouseEnter={() => setActive(s.id)}
                onClick={() => setActive(s.id)}
                className={`group w-full text-left transition ${active === s.id ? "text-foreground" : "text-muted-foreground"}`}
              >
                <div className="relative">
                  <span className={`absolute -left-10 top-1 grid h-6 w-6 place-items-center rounded-full bg-background transition shadow-glow ${i <= activeIndex ? "shadow-neon" : ""}`}>
                    {s.icon}
                  </span>
                  <div className="font-medium flex items-center gap-2">
                    {s.label}
                    {i <= activeIndex && (
                      <span className="inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[10px] text-emerald-400/90">
                        <ShieldCheck className="h-3 w-3" /> Verified
                      </span>
                    )}
                  </div>
                  <div className="text-xs text-muted-foreground">{s.date}</div>
                </div>
              </button>
            </li>
          ))}
        </ul>
      </div>

      {/* Map */}
      <div className="relative aspect-[4/3] overflow-hidden rounded-lg border bg-secondary">
        <div className="absolute inset-0 bg-grid opacity-40 [background-size:28px_28px]" />
        <div className="absolute inset-0 bg-radial-faded" />
        <svg viewBox="0 0 100 75" className="absolute inset-0 h-full w-full">
          {/* journey line */}
          <polyline
            ref={pathRef}
            points={points}
            fill="none"
            stroke="hsl(var(--primary))"
            strokeOpacity="0.6"
            strokeWidth="0.9"
            strokeLinecap="round"
            style={{ strokeDasharray: 400, strokeDashoffset: (1 - progress) * 400, transition: "stroke-dashoffset 0.2s linear" }}
          />
          {stages.map((s) => {
            const isActive = active === s.id;
            const emoji = s.id === "farm" ? "🌱" : s.id === "lab" ? "🧪" : s.id === "processing" ? "🏭" : s.id === "packaging" ? "📦" : "🏬";
            return (
              <Tooltip key={s.id}>
                <TooltipTrigger asChild>
                  <g className="cursor-pointer" onMouseEnter={() => setActive(s.id)} onClick={() => setActive(s.id)}>
                    <circle cx={s.x} cy={s.y} r={isActive ? 2.6 : 1.8} fill="hsl(var(--primary))" />
                    <circle cx={s.x} cy={s.y} r={6} fill={`hsl(var(--primary) / ${isActive ? 0.35 : 0.18})`} />
                  </g>
                </TooltipTrigger>
                <TooltipContent>
                  <div className="flex items-center gap-2"><span>{emoji}</span><span className="font-medium">{s.label}</span></div>
                </TooltipContent>
              </Tooltip>
            );
          })}
        </svg>

        {/* Node details card */}
        <Card className="pointer-events-auto absolute bottom-3 left-3 right-3 rounded-md border bg-background/85 p-3 shadow-glow backdrop-blur">
          <div className="flex flex-wrap items-center justify-between gap-3 text-sm">
            <div className="flex items-center gap-2">
              <MapPin className="h-4 w-4 text-primary" />
              <div>
                <div className="font-medium">{stages[activeIndex]?.label}</div>
                <div className="text-xs text-muted-foreground">{stages[activeIndex]?.gps} — {stages[activeIndex]?.date}</div>
              </div>
            </div>
            <div className="text-xs text-muted-foreground">{stages[activeIndex]?.entity}</div>
            <div className="flex items-center gap-2">
              {stages[activeIndex]?.docs?.map((d) => (
                <a key={d.name} href={d.href} className="inline-flex items-center gap-1 rounded-md border px-2 py-1 text-xs hover:bg-accent hover:text-accent-foreground">
                  <FileDown className="h-3.5 w-3.5" /> {d.name}
                </a>
              ))}
              <span className="inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[10px] text-emerald-400/90">
                <ShieldCheck className="h-3 w-3" /> {stages[activeIndex]?.hash || "Verified"}
              </span>
            </div>
          </div>
        </Card>
      </div>

      {/* Summary card under map (full width on small screens) */}
      <div className="md:col-span-2">
        <Card className="mt-2 rounded-lg border p-4 shadow-glow">
          <div className="grid gap-3 md:grid-cols-4 text-sm">
            <div>
              <div className="text-xs text-muted-foreground">Harvest</div>
              <div className="font-medium">{stages[0].date} — {stages[0].gps}</div>
            </div>
            <div>
              <div className="text-xs text-muted-foreground">Lab Tests</div>
              <div className="font-medium">Pass ✅</div>
            </div>
            <div>
              <div className="text-xs text-muted-foreground">Packaging</div>
              <div className="font-medium">{stages[3].date}</div>
            </div>
            <div>
              <div className="text-xs text-muted-foreground">Delivery</div>
              <div className="font-medium">On route → Store</div>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
