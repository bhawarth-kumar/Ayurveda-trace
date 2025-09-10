import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Crown, Gift, HandHeart, Medal, Sparkles, Leaf, Trophy } from "lucide-react";
import { useMemo, useState } from "react";

export default function SustainabilityPoints({ points, onEarn }: { points: number; onEarn?: (delta: number) => void; }) {
  const [redeemOpen, setRedeemOpen] = useState(false);
  const [donateOpen, setDonateOpen] = useState(false);
  const [donateAmt, setDonateAmt] = useState(10);

  const rank = useMemo(() => getRank(points), [points]);
  const nextRank = useMemo(() => getNextRank(points), [points]);
  const progress = useMemo(() => Math.min(100, Math.round(((points - rank.min) / (rank.max - rank.min)) * 100)), [points, rank]);

  const achievements = useMemo(() => [
    { key: "scan-1", name: "First Scan", unlocked: points >= 10, icon: <Sparkles className="h-4 w-4" /> },
    { key: "eco", name: "Eco Warrior", unlocked: points >= 100, icon: <Leaf className="h-4 w-4" /> },
    { key: "supporter", name: "Top Supporter", unlocked: points >= 200, icon: <Trophy className="h-4 w-4" /> },
  ], [points]);

  const leaderboard = [
    { name: "You", pts: points },
    { name: "Anita D.", pts: 192 },
    { name: "Rajesh S.", pts: 176 },
  ].sort((a, b) => b.pts - a.pts);

  return (
    <Card className="overflow-hidden">
      <CardHeader>
        <CardTitle className="flex items-center justify-between">
          <span>Sustainability & Rewards</span>
          <Badge className="bg-amber-400 text-black inline-flex items-center gap-1"><Crown className="h-4 w-4" /> {rank.name}</Badge>
        </CardTitle>
      </CardHeader>
      <CardContent className="grid gap-6 md:grid-cols-2">
        <div>
          <div className="text-sm text-muted-foreground">Impact Meter</div>
          <div className="mt-2 rounded-lg border bg-muted/40 p-4 shadow-glow">
            <div className="flex items-center justify-between text-xs"><span>Progress to {nextRank.name}</span><span>{progress}%</span></div>
            <Progress value={progress} className="mt-2" />
            <div className="mt-3 grid grid-cols-3 gap-2 text-xs">
              <div className="rounded-md border p-2 text-center">
                <div className="text-lg font-bold">{Math.round(points / 10)}</div>
                <div className="text-muted-foreground">CO₂ kg saved</div>
              </div>
              <div className="rounded-md border p-2 text-center">
                <div className="text-lg font-bold">{Math.max(0, Math.floor(points / 40))}</div>
                <div className="text-muted-foreground">Farmers helped</div>
              </div>
              <div className="rounded-md border p-2 text-center">
                <div className="text-lg font-bold">{Math.floor(points / 60)}</div>
                <div className="text-muted-foreground">Coupons unlocked</div>
              </div>
            </div>
            <div className="mt-3 flex gap-2">
              <Dialog open={redeemOpen} onOpenChange={setRedeemOpen}>
                <DialogTrigger asChild>
                  <Button className="shadow-neon" variant="outline"><Gift className="mr-2 h-4 w-4" /> Redeem</Button>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>Redeem Points</DialogTitle>
                  </DialogHeader>
                  <div className="space-y-3 text-sm">
                    <p className="text-muted-foreground">Use your points for discount coupons on herbal products.</p>
                    <div className="grid gap-2 md:grid-cols-3">
                      {coupons.map((c) => (
                        <button key={c.code} className="rounded-md border p-3 text-left hover:bg-accent hover:text-accent-foreground">
                          <div className="font-medium">{c.title}</div>
                          <div className="text-xs text-muted-foreground">Code: {c.code} • {c.cost} pts</div>
                        </button>
                      ))}
                    </div>
                  </div>
                </DialogContent>
              </Dialog>

              <Dialog open={donateOpen} onOpenChange={setDonateOpen}>
                <DialogTrigger asChild>
                  <Button className="shadow-neon" variant="outline"><HandHeart className="mr-2 h-4 w-4" /> Donate</Button>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>Donate Points</DialogTitle>
                  </DialogHeader>
                  <div className="space-y-3 text-sm">
                    <p className="text-muted-foreground">Donate points to the farmer support fund. Every 40 points supports one farmer with essentials.</p>
                    <div className="flex items-center gap-2">
                      <Input type="number" min={0} value={donateAmt} onChange={(e) => setDonateAmt(parseInt(e.target.value || "0", 10))} />
                      <Button onClick={() => { if (onEarn) onEarn(-Math.max(0, donateAmt)); setDonateOpen(false); }} className="shadow-neon">Confirm</Button>
                    </div>
                    <div className="rounded-md border p-3 text-xs">
                      <div className="font-medium">Impact</div>
                      <div className="text-muted-foreground">Farmers helped: {Math.max(0, Math.floor(donateAmt / 40))} • CO₂ saved: {Math.round(donateAmt / 10)} kg</div>
                    </div>
                  </div>
                </DialogContent>
              </Dialog>
            </div>
          </div>

          <div className="mt-4">
            <div className="text-sm font-medium">Achievements</div>
            <div className="mt-2 flex flex-wrap gap-2">
              {achievements.map((a) => (
                <Badge key={a.key} className={`${a.unlocked ? "bg-emerald-500 text-black shadow-neon" : "bg-secondary"} inline-flex items-center gap-1`}>
                  {a.icon} {a.name}
                </Badge>
              ))}
            </div>
          </div>
        </div>

        <div>
          <div className="text-sm text-muted-foreground">Leaderboard</div>
          <div className="mt-2 rounded-lg border bg-muted/40 p-4 shadow-glow">
            <ol className="space-y-2 text-sm">
              {leaderboard.map((r, i) => (
                <li key={r.name} className="flex items-center justify-between">
                  <span className="text-muted-foreground">{i + 1}.</span>
                  <span className="flex-1 px-2">{r.name}</span>
                  <span className="font-medium">{r.pts}</span>
                </li>
              ))}
            </ol>
            <div className="mt-4 flex flex-wrap gap-2">
              <Badge className="inline-flex items-center gap-1"><Medal className="h-4 w-4" /> Badges</Badge>
              <Badge className="inline-flex items-center gap-1"><Crown className="h-4 w-4" /> {rank.name}</Badge>
            </div>
        </div>
        </div>
      </CardContent>
    </Card>
  );
}

const coupons = [
  { title: "5% off Herbal Tea", code: "AYR-5", cost: 30 },
  { title: "10% off Capsules", code: "AYR-10", cost: 60 },
  { title: "15% off Essentials", code: "AYR-15", cost: 90 },
];

function getRank(points: number) {
  if (points >= 200) return { name: "Guardian", min: 200, max: 400 };
  if (points >= 100) return { name: "Eco Warrior", min: 100, max: 200 };
  if (points >= 50) return { name: "Seed Supporter", min: 50, max: 100 };
  return { name: "New Leaf", min: 0, max: 50 };
}

function getNextRank(points: number) {
  if (points < 50) return { name: "Seed Supporter" };
  if (points < 100) return { name: "Eco Warrior" };
  if (points < 200) return { name: "Guardian" };
  return { name: "Legend" };
}
