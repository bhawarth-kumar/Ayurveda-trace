import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Tooltip, TooltipContent, TooltipTrigger, TooltipProvider } from "@/components/ui/tooltip";
import { Leaf, MapPin, ShieldCheck, BadgeCheck, Blocks, Sprout, Calendar, CheckCircle2 } from "lucide-react";
import { motion } from "framer-motion";

export interface FarmerProfile {
  id: string;
  name: string;
  location: string;
  img: string;
  bio: string;
  coords: { lat: number; lng: number };
  certifications: Array<"Organic" | "Govt" | "Blockchain Verified">;
  story: { text: string; videoUrl?: string };
  herbs: { key: string; name: string }[];
  timeline: { date: string; event: string }[];
}

export default function FarmerProfileModal({ open, onOpenChange, farmer }: { open: boolean; onOpenChange: (v: boolean) => void; farmer: FarmerProfile | null; }) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-3xl shadow-glow">
        {farmer && (
          <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.2 }}>
            <DialogHeader>
              <DialogTitle className="flex items-center gap-3">
                <img src={farmer.img} alt={farmer.name} className="h-12 w-12 rounded-md object-cover shadow-glow" />
                <div>
                  <div className="text-xl font-semibold">{farmer.name}</div>
                  <div className="flex items-center gap-1 text-xs text-muted-foreground"><MapPin className="h-3.5 w-3.5" /> {farmer.location}</div>
                </div>
              </DialogTitle>
            </DialogHeader>

            <div className="grid gap-4 md:grid-cols-[1.2fr,1fr]">
              <div className="space-y-3">
                <Card className="shadow-glow">
                  <CardContent className="p-4 text-sm">
                    <div className="mb-2 font-medium">Bio</div>
                    <p className="text-muted-foreground">{farmer.bio}</p>
                  </CardContent>
                </Card>

                <Card className="shadow-glow">
                  <CardContent className="p-4 text-sm">
                    <div className="mb-2 font-medium">Story</div>
                    <p className="text-muted-foreground">{farmer.story.text}</p>
                    {farmer.story.videoUrl && (
                      <video className="mt-3 w-full rounded-md border" controls src={farmer.story.videoUrl} />
                    )}
                  </CardContent>
                </Card>

                <div className="flex flex-wrap gap-2">
                  {farmer.certifications.map((c) => (
                    <Badge key={c} className="bg-emerald-500 text-black shadow-neon inline-flex items-center gap-1">
                      {c === "Organic" && <Sprout className="h-3.5 w-3.5" />}
                      {c === "Govt" && <BadgeCheck className="h-3.5 w-3.5" />}
                      {c === "Blockchain Verified" && <ShieldCheck className="h-3.5 w-3.5" />}
                      {c}
                    </Badge>
                  ))}
                </div>

                <div>
                  <div className="mb-2 text-sm font-medium">Herbs Grown</div>
                  <div className="flex flex-wrap gap-2">
                    {farmer.herbs.map((h) => (
                      <span key={h.key} className="inline-flex items-center gap-1 rounded-md border px-2 py-1 text-xs bg-muted/40">
                        <Leaf className="h-3.5 w-3.5 text-primary" /> {h.name}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <div className="mb-2 text-sm font-medium">Contribution Timeline</div>
                  <div className="space-y-2">
                    {farmer.timeline.map((t, i) => (
                      <div key={i} className="flex items-center gap-2 text-xs">
                        <div className="grid h-6 w-6 place-items-center rounded-full bg-background shadow-glow"><Calendar className="h-3.5 w-3.5" /></div>
                        <div className="flex-1">
                          <div className="font-medium">{t.event}</div>
                          <div className="text-muted-foreground">{t.date}</div>
                        </div>
                        <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                <Card className="shadow-glow">
                  <CardContent className="p-4">
                    <div className="mb-2 text-sm font-medium">Farm Location</div>
                    <TooltipProvider>
                      <div className="relative h-56 w-full overflow-hidden rounded-md border bg-secondary">
                        <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full">
                          <defs>
                            <pattern id="grid" width="10" height="10" patternUnits="userSpaceOnUse">
                              <path d="M 10 0 L 0 0 0 10" fill="none" stroke="currentColor" strokeOpacity="0.1" strokeWidth="0.5" />
                            </pattern>
                          </defs>
                          <rect x="0" y="0" width="100" height="100" fill="url(#grid)" />
                          {/* Marker */}
                          <Tooltip>
                            <TooltipTrigger asChild>
                              <g>
                                <circle cx={mapX(farmer.coords.lng)} cy={mapY(farmer.coords.lat)} r="2.5" className="fill-emerald-500" />
                                <text x={mapX(farmer.coords.lng) + 3.5} y={mapY(farmer.coords.lat) + 3} className="fill-current text-[3px] opacity-70">Farm</text>
                              </g>
                            </TooltipTrigger>
                            <TooltipContent>
                              <div className="text-xs">{farmer.location} • {farmer.coords.lat.toFixed(2)}, {farmer.coords.lng.toFixed(2)}</div>
                            </TooltipContent>
                          </Tooltip>
                        </svg>
                      </div>
                    </TooltipProvider>
                  </CardContent>
                </Card>

                <Card className="shadow-glow">
                  <CardContent className="p-4 text-xs text-muted-foreground">
                    <div className="mb-2 text-sm font-medium text-foreground">Verification</div>
                    <ul className="space-y-1">
                      <li className="flex items-center gap-2"><ShieldCheck className="h-3.5 w-3.5 text-primary" /> Blockchain provenance linked</li>
                      <li className="flex items-center gap-2"><Blocks className="h-3.5 w-3.5 text-primary" /> Batch hash anchored</li>
                      <li className="flex items-center gap-2"><BadgeCheck className="h-3.5 w-3.5 text-primary" /> Govt. records verified</li>
                    </ul>
                  </CardContent>
                </Card>
              </div>
            </div>
          </motion.div>
        )}
      </DialogContent>
    </Dialog>
  );
}

function mapX(lng: number) { // scale -180..180 to 5..95
  return ((lng + 180) / 360) * 90 + 5;
}
function mapY(lat: number) { // scale -90..90 to 95..5 (invert y)
  return 95 - ((lat + 90) / 180) * 90;
}
