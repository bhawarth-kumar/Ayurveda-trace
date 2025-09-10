import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { FlaskConical, Package, Factory, Sun, CheckCircle2, Leaf, ExternalLink } from "lucide-react";
import { Tooltip, TooltipContent, TooltipTrigger, TooltipProvider } from "@/components/ui/tooltip";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";

type Status = "done" | "progress" | "pending";

type Stage = {
  id: string;
  label: string;
  icon: JSX.Element;
  status: Status;
  meta: {
    batch: string;
    date: string;
    duration: string;
    temperature: string;
    responsible: string;
  };
  metric: { label: string; value: string };
  details: {
    description: string;
    photos: string[];
    video?: string;
    labPdf?: string;
    txHash: string;
  };
};

export default function ProcessingTimeline() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string | null>(null);
  const [phaseProgress, setPhaseProgress] = useState(0);

  const stages = useMemo<Stage[]>(
    () => [
      {
        id: "drying",
        label: "Drying",
        icon: <Sun className="h-4 w-4" />,
        status: "done",
        meta: {
          batch: "AYR-9823",
          date: "2025-06-21 09:10",
          duration: "18h",
          temperature: "45°C",
          responsible: "Rajesh Singh (Farmer)",
        },
        metric: { label: "Moisture", value: "12%" },
        details: {
          description: "Freshly harvested Ashwagandha roots sun-dried on raised mesh beds to preserve actives.",
          photos: [
            "https://images.unsplash.com/photo-1501004318641-b39e6451bec6?q=80&w=800&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1472145246862-b24cf25c4a36?q=80&w=800&auto=format&fit=crop",
          ],
          video: "https://cdn.coverr.co/videos/coverr-a-sunny-field-2118/1080p.mp4",
          labPdf: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
          txHash: "0x4f1b9a2c6d4e8b7c3a1f5e9d2b4c7a8e1f2d3c4b5a69788766aa9bbccddeeff0",
        },
      },
      {
        id: "powder",
        label: "Powdering",
        icon: <Factory className="h-4 w-4" />,
        status: "progress",
        meta: {
          batch: "AYR-9823",
          date: "2025-06-22 12:20",
          duration: "2h",
          temperature: "Ambient",
          responsible: "Shakti Processors",
        },
        metric: { label: "Particle", value: "200 mesh" },
        details: {
          description: "Milled under low-heat conditions to retain potency; stainless-steel GMP grinder.",
          photos: [
            "https://images.unsplash.com/photo-1516542076529-1ea3854896e1?q=80&w=800&auto=format&fit=crop",
          ],
          labPdf: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
          txHash: "0x7a9b3c2d1e4f6a8b9c0d1e2f3a4b5c6d7e8f9a0b1c2d3e4f5a6b7c8d9e0f1a2b",
        },
      },
      {
        id: "extract",
        label: "Extract Prep",
        icon: <FlaskConical className="h-4 w-4" />,
        status: "pending",
        meta: {
          batch: "AYR-9823",
          date: "2025-06-23 10:00",
          duration: "6h",
          temperature: "65°C",
          responsible: "GreenLab Pvt. Ltd.",
        },
        metric: { label: "Purity", value: "95% target" },
        details: {
          description: "Hydro-alcoholic extraction planned; yield and HPLC purity to be recorded.",
          photos: [
            "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?q=80&w=800&auto=format&fit=crop",
          ],
          labPdf: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
          txHash: "0xa0b1c2d3e4f5a69788766aa9bbccddee11223344556677889900aabbccddeeff",
        },
      },
      {
        id: "pack",
        label: "Packaging",
        icon: <Package className="h-4 w-4" />,
        status: "pending",
        meta: {
          batch: "AYR-9823",
          date: "2025-06-24 16:40",
          duration: "1h",
          temperature: "Ambient",
          responsible: "AyurChain Pack House",
        },
        metric: { label: "Integrity", value: "100%" },
        details: {
          description: "Nitrogen-flushed pouches with tamper-evident seal and serialized QR.",
          photos: [
            "https://images.unsplash.com/photo-1454165205744-3b78555e5572?q=80&w=800&auto=format&fit=crop",
          ],
          labPdf: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
          txHash: "0xbbccddee11223344556677889900aabbccddeeff00112233445566778899aabb",
        },
      },
    ],
    [],
  );

  const inProgressIndex = stages.findIndex((s) => s.status === "progress");

  useEffect(() => {
    if (inProgressIndex < 0) return;
    let raf = 0;
    const start = performance.now();
    const loop = (t: number) => {
      setPhaseProgress((((t - start) / 1000) % 3) / 3);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [inProgressIndex]);

  const idxOf = (id: string) => stages.findIndex((s) => s.id === id);
  const activeStage = active ? stages[idxOf(active)] : null;

  const positions = stages.map((_, i) => (i / (stages.length - 1)) * 100);
  const herbLeft = useMemo(() => {
    if (inProgressIndex < 0) return positions[positions.length - 1];
    const start = positions[Math.max(0, inProgressIndex - 1)];
    const end = positions[inProgressIndex];
    return start + (end - start) * phaseProgress;
  }, [positions, inProgressIndex, phaseProgress]);

  const percent = useMemo(() => {
    const done = stages.filter((s) => s.status === "done").length;
    const prog = inProgressIndex >= 0 ? phaseProgress : 0;
    return Math.round(((done + prog) / stages.length) * 100);
  }, [stages, inProgressIndex, phaseProgress]);

  const particles = [
    { left: "10%", duration: 3.2 },
    { left: "25%", duration: 2.8 },
    { left: "40%", duration: 3.6 },
    { left: "55%", duration: 3.1 },
    { left: "70%", duration: 2.9 },
    { left: "85%", duration: 3.4 },
  ];

  return (
    <div className="relative overflow-hidden rounded-lg border bg-card p-4">
      {/* Background particles */}
      <div className="pointer-events-none absolute inset-0">
        {particles.map((p, i) => (
          <motion.span
            key={i}
            className="absolute top-2 h-1 w-1 rounded-full bg-emerald-400/40"
            style={{ left: p.left }}
            animate={{ y: [0, 120, 0], opacity: [0.2, 0.8, 0.2] }}
            transition={{ duration: p.duration, repeat: Infinity }}
          />
        ))}
      </div>

      <h3 className="text-xl font-semibold">Processing Timeline</h3>

      {/* Top row: stage illustrations */}
      <div className="relative z-10 mt-4 grid grid-cols-4 text-center text-sm">
        {stages.map((s) => (
          <div key={s.id} className="flex flex-col items-center gap-1">
            <div className="grid h-8 w-8 place-items-center rounded-md bg-herb-200 text-primary shadow-neon">
              {s.icon}
            </div>
            <div className="text-xs text-muted-foreground">
              {s.label === "Drying" ? "🌿 Drying" : s.label === "Powdering" ? "🥄 Powder" : s.label === "Extract Prep" ? "⚗️ Extract" : "📦 Pack"}
            </div>
          </div>
        ))}
      </div>

      {/* Timeline flow */}
      <div className="relative mt-6">
        <div className="absolute left-0 right-0 top-1/2 -translate-y-1/2 h-[3px] rounded bg-gradient-to-r from-emerald-400/50 via-primary/50 to-amber-400/50" />
        <motion.div
          className="pointer-events-none absolute left-0 top-1/2 -translate-y-1/2 h-[3px] rounded bg-primary/60 blur-[2px]"
          style={{ width: `${Math.max(5, ((inProgressIndex + (inProgressIndex>=0?phaseProgress:0)) / (stages.length - 1)) * 100)}%` }}
          animate={{ opacity: [0.7, 1, 0.7] }}
          transition={{ duration: 2.4, repeat: Infinity }}
        />

        {/* Energy pulse */}
        <motion.div
          className="absolute top-1/2 -translate-y-1/2 h-2 w-2 rounded-full bg-emerald-400 shadow-neon"
          style={{ left: `${herbLeft}%` }}
          animate={{ scale: [1, 1.3, 1], opacity: [0.8, 1, 0.8] }}
          transition={{ duration: 1.6, repeat: Infinity }}
        />

        {/* Leaf traveler */}
        <motion.div
          className="absolute -top-5"
          style={{ left: `calc(${herbLeft}% - 8px)` }}
          animate={{ y: [0, -4, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <Leaf className="h-4 w-4 text-primary" />
        </motion.div>

        {/* Nodes with hover expand */}
        <TooltipProvider>
          <div className="relative z-10 grid grid-cols-4">
            {stages.map((s) => (
              <div key={s.id} className="group relative flex flex-col items-center">
                <Tooltip>
                  <TooltipTrigger asChild>
                    <button
                      onClick={() => { setActive(s.id); setOpen(true); }}
                      className={`grid h-12 w-12 place-items-center rounded-full border transition ${
                        s.status === "done"
                          ? "bg-emerald-500/20 border-emerald-500/50 shadow-neon"
                          : s.status === "progress"
                          ? "bg-primary/15 border-primary/50 animate-pulseGlow"
                          : "bg-muted border-muted-foreground/20 opacity-70"
                      }`}
                      aria-label={s.label}
                    >
                      <div className="relative">
                        {s.icon}
                        {s.status === "done" && (
                          <CheckCircle2 className="absolute -right-2 -top-2 h-4 w-4 text-emerald-500" />
                        )}
                      </div>
                    </button>
                  </TooltipTrigger>
                  <TooltipContent>
                    <div className="text-xs">
                      <div className="font-medium">{s.label}</div>
                      <div className="text-muted-foreground">Batch {s.meta.batch}</div>
                      <div>Date: {s.meta.date}</div>
                      <div>Duration: {s.meta.duration}</div>
                      <div>Temp: {s.meta.temperature}</div>
                      <div>Responsible: {s.meta.responsible}</div>
                    </div>
                  </TooltipContent>
                </Tooltip>

                {/* Hover expandable panel */}
                <div className="pointer-events-none absolute left-1/2 top-14 z-20 w-48 -translate-x-1/2 scale-95 rounded-md border bg-background/95 p-2 opacity-0 shadow-glow backdrop-blur transition-all group-hover:scale-100 group-hover:opacity-100">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-medium">{s.meta.responsible.split(" ")[0]}</span>
                    {s.details.labPdf && (
                      <a href={s.details.labPdf} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-primary">
                        <ExternalLink className="h-3.5 w-3.5" /> PDF
                      </a>
                    )}
                  </div>
                  <div className="mt-2 grid grid-cols-2 gap-2 text-[11px] text-muted-foreground">
                    <div className="rounded border p-1">Batch {s.meta.batch}</div>
                    <div className="rounded border p-1">{s.metric.label}: {s.metric.value}</div>
                  </div>
                  {s.details.photos[0] && (
                    <img src={s.details.photos[0]} alt={s.label} className="mt-2 h-16 w-full rounded object-cover" />
                  )}
                </div>
              </div>
            ))}
          </div>
        </TooltipProvider>
      </div>

      {/* Bottom mini-cards under each stage */}
      <div className="relative z-10 mt-6 grid gap-3 text-xs md:grid-cols-4">
        {stages.map((s) => (
          <div key={s.id} className="rounded-md border bg-muted/40 p-3">
            <div className="flex items-center justify-between">
              <div className="font-medium">{s.label}</div>
              <span className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-[10px] ${
                s.status === 'done' ? 'bg-emerald-500 text-black shadow-neon' : s.status === 'progress' ? 'bg-amber-400 text-black' : 'bg-muted'
              }`}>
                {s.status === 'done' ? 'Completed' : s.status === 'progress' ? 'In-progress' : 'Pending'}
              </span>
            </div>
            <div className="mt-2 grid grid-cols-3 gap-2">
              <div className="rounded border p-2">{s.meta.batch}</div>
              <div className="rounded border p-2">{s.meta.date}</div>
              <div className="rounded border p-2">{s.metric.value}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Progress bar */}
      <div className="mt-6">
        <div className="mb-1 flex items-center justify-between text-xs">
          <span>Processing Completed</span>
          <span>{percent}%</span>
        </div>
        <Progress value={percent} />
      </div>

      {/* Details Modal */}
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-w-2xl shadow-glow">
          {activeStage && (
            <div>
              <DialogHeader>
                <DialogTitle className="flex items-center gap-2">
                  {activeStage.icon}
                  <span>{activeStage.label}</span>
                </DialogTitle>
              </DialogHeader>
              <div className="mt-3 grid gap-4 md:grid-cols-2">
                <Card className="shadow-glow">
                  <CardContent className="p-4 text-sm">
                    <div className="font-medium">Overview</div>
                    <p className="mt-1 text-muted-foreground">{activeStage.details.description}</p>
                    <div className="mt-3 grid grid-cols-2 gap-2 text-xs">
                      <div className="rounded-md border p-2">Batch: {activeStage.meta.batch}</div>
                      <div className="rounded-md border p-2">Date: {activeStage.meta.date}</div>
                      <div className="rounded-md border p-2">Duration: {activeStage.meta.duration}</div>
                      <div className="rounded-md border p-2">Temp: {activeStage.meta.temperature}</div>
                    </div>
                    {activeStage.details.labPdf && (
                      <a
                        href={activeStage.details.labPdf}
                        target="_blank"
                        rel="noreferrer"
                        className="mt-3 inline-block rounded-md border px-3 py-1 text-xs hover:bg-accent hover:text-accent-foreground"
                      >
                        Open Lab Report (PDF)
                      </a>
                    )}
                    <div className="mt-2 break-all text-[11px] text-muted-foreground">
                      Tx Hash: {activeStage.details.txHash}
                    </div>
                  </CardContent>
                </Card>
                <div className="space-y-3">
                  {activeStage.details.video && (
                    <video className="w-full rounded-md border" controls src={activeStage.details.video} />
                  )}
                  <div className="grid grid-cols-2 gap-2">
                    {activeStage.details.photos.map((p, i) => (
                      <img key={i} src={p} alt={`${activeStage.label} ${i + 1}`} className="h-28 w-full rounded-md object-cover" />
                    ))}
                  </div>
                </div>
              </div>
              <div className="mt-4 flex justify-end gap-2">
                <Button variant="outline" onClick={() => setOpen(false)}>Close</Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
