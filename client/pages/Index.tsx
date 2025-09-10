import { useEffect, useMemo, useRef, useState } from "react";
import HeroBackground from "@/components/HeroBackground";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import AiRecommendationSection from "@/components/AiRecommendationSection";
import ProcessingTimeline from "@/components/ProcessingTimeline";
import { LabReports, Certifications } from "@/components/LabAndCerts";
import TraceabilityDashboard from "@/components/TraceabilityDashboard";
import LabAnalytics from "@/components/LabAnalytics";
import FarmerProfileModal, { type FarmerProfile } from "@/components/FarmerProfileModal";
import SustainabilityPoints from "@/components/SustainabilityPoints";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { motion } from "framer-motion";
import {
  ScanLine,
  Leaf,
  CheckCircle2,
  FlaskConical,
  Factory,
  Store,
  ShieldCheck,
  Users,
  TreePine,
  Bot,
  MapPin,
  Camera,
  WifiOff,
  Smartphone,
} from "lucide-react";

interface JourneyPoint {
  id: string;
  label: string;
  meta: string;
  icon: React.ReactNode;
}

const JOURNEY: JourneyPoint[] = [
  { id: "farm", label: "Farm", meta: "Farmer: R. Singh | Bihar", icon: <TreePine className="h-4 w-4" /> },
  { id: "processing", label: "Processing", meta: "Delhi facility", icon: <Factory className="h-4 w-4" /> },
  { id: "lab", label: "Lab", meta: "ISO-17025 tested", icon: <FlaskConical className="h-4 w-4" /> },
  { id: "packaging", label: "Packaging", meta: "Mumbai unit", icon: <BoxIcon /> },
  { id: "store", label: "Store", meta: "Pan-India", icon: <Store className="h-4 w-4" /> },
];

function BoxIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M3 7l9 5 9-5" /><path d="M3 7v10l9 5 9-5V7" /><path d="M3 17l9 5 9-5" />
    </svg>
  );
}

const HERBS = [
  { key: "ashwagandha", name: "Ashwagandha", benefits: "Boosts immunity, reduces stress" },
  { key: "tulsi", name: "Tulsi", benefits: "Respiratory support, antioxidant" },
  { key: "giloy", name: "Giloy", benefits: "Detox, anti-inflammatory" },
  { key: "tripahala", name: "Triphala", benefits: "Digestion, gut health" },
  { key: "brahmi", name: "Brahmi", benefits: "Memory, focus" },
  { key: "shatavari", name: "Shatavari", benefits: "Hormonal balance, vitality" },
];

const FARMERS: FarmerProfile[] = [
  {
    id: "rajesh",
    name: "Rajesh Singh",
    location: "Bihar, India",
    img: "https://images.unsplash.com/photo-1542567455-cd733f37a033?q=80&w=600&auto=format&fit=crop",
    bio: "Third-generation cultivator of Ashwagandha practicing regenerative agriculture, rainwater harvesting, and on-farm composting.",
    coords: { lat: 25.61, lng: 85.13 },
    certifications: ["Organic", "Govt", "Blockchain Verified"],
    story: { text: "Rajesh transitioned from conventional methods to regenerative practices to improve soil health and crop resilience." },
    herbs: [
      { key: "ashwagandha", name: "Ashwagandha" },
      { key: "tulsi", name: "Tulsi" },
    ],
    timeline: [
      { date: "2025-06-18", event: "Monsoon planting" },
      { date: "2025-08-12", event: "First harvest batch" },
      { date: "2025-09-20", event: "Shipment to processor" },
    ],
  },
  {
    id: "anita",
    name: "Anita Devi",
    location: "Uttarakhand, India",
    img: "https://images.unsplash.com/photo-1509098681029-b6e83b75a5a4?q=80&w=600&auto=format&fit=crop",
    bio: "Leader of a women-run collective cultivating Tulsi with zero pesticides and natural pest control.",
    coords: { lat: 30.07, lng: 79.49 },
    certifications: ["Organic", "Blockchain Verified"],
    story: { text: "Anita empowers local communities by training women in organic farming and financial literacy." },
    herbs: [
      { key: "tulsi", name: "Tulsi" },
      { key: "brahmi", name: "Brahmi" },
    ],
    timeline: [
      { date: "2025-05-05", event: "Sapling propagation" },
      { date: "2025-07-14", event: "Collective harvest" },
      { date: "2025-08-01", event: "Quality check completed" },
    ],
  },
  {
    id: "ali",
    name: "Mohammed Ali",
    location: "Maharashtra, India",
    img: "https://images.unsplash.com/photo-1598170845058-32b9d6a5da37?q=80&w=600&auto=format&fit=crop",
    bio: "Implements drip irrigation and soil microbiome testing to sustainably increase Giloy yields.",
    coords: { lat: 19.08, lng: 72.88 },
    certifications: ["Govt", "Blockchain Verified"],
    story: { text: "Ali adopted precision irrigation to reduce water usage by 35% while maintaining crop quality." },
    herbs: [
      { key: "giloy", name: "Giloy" },
      { key: "neem", name: "Neem" },
    ],
    timeline: [
      { date: "2025-03-20", event: "New trellis setup" },
      { date: "2025-06-02", event: "Soil microbial analysis" },
      { date: "2025-07-28", event: "Second harvest" },
    ],
  },
];


export default function Index() {
  const [qr, setQr] = useState("");
  const [verifying, setVerifying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [verified, setVerified] = useState(false);
  const [activeStep, setActiveStep] = useState<string | null>(null);
  const [points, setPoints] = useState(0);
  const [recall, setRecall] = useState(false);
  const [rating, setRating] = useState(0);
  const [reviews, setReviews] = useState<{ stars: number; text: string }[]>([]);
  const [profileOpen, setProfileOpen] = useState(false);
  const [selectedFarmer, setSelectedFarmer] = useState<FarmerProfile | null>(null);

  useEffect(() => {
    setRecall(localStorage.getItem("recall_active") === "1");
  }, []);

  useEffect(() => {
    let raf: number;
    if (verifying) {
      const start = performance.now();
      const step = (t: number) => {
        const elapsed = t - start;
        const pct = Math.min(100, (elapsed / 1200) * 100);
        setProgress(pct);
        raf = requestAnimationFrame(step);
        if (pct >= 100) {
          setVerifying(false);
          setVerified(true);
          setPoints((p) => p + 15);
          cancelAnimationFrame(raf);
        }
      };
      raf = requestAnimationFrame(step);
    }
    return () => cancelAnimationFrame(raf);
  }, [verifying]);

  const verifiedText = useMemo(
    () =>
      "🌿 Collected in Bihar (12 Aug 2025) → Processed in Delhi → Tested in Lab → Packaged in Mumbai ✅",
    [],
  );

  return (
    <div className="relative">
      {/* Hero */}
      <section className="relative h-[88vh] min-h-[640px] overflow-hidden">
        <div className="absolute inset-0 bg-grid opacity-40 [background-size:36px_36px]" />
        <div className="absolute inset-0 bg-radial-faded" />
        <HeroBackground />
        <div className="relative z-10 container h-full flex items-center">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 rounded-full bg-secondary px-3 py-1 text-xs text-secondary-foreground shadow-glow">
              <ShieldCheck className="h-3.5 w-3.5" /> Blockchain Verified Ayurveda
            </div>
            <h1 className="mt-5 text-4xl leading-tight font-extrabold md:text-6xl">
              <span className="block overflow-hidden whitespace-nowrap border-r-2 border-primary pr-1 text-foreground md:pr-2 md:tracking-tight md:[animation:typing_3.5s_steps(40,end)_1,blink_1.1s_step-end_infinite]">
                Authenticity. Transparency.
              </span>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-emerald-500 to-amber-500">
                Ayurveda on Blockchain.
              </span>
            </h1>
            <div className="mt-4 flex flex-wrap gap-2 text-xs">
              {[
                "Hyperledger Fabric Network",
                "Smart Contract Validation",
                "GPS Geo-tagging",
                "FHIR-compliant Metadata",
              ].map((t) => (
                <span key={t} className="inline-flex items-center gap-2 rounded-full border px-3 py-1 bg-muted/40 shadow-glow">{t}</span>
              ))}
            </div>
            <p className="mt-4 max-w-2xl text-muted-foreground md:text-lg">
              From farm to formula – transparent, sustainable, verifiable.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#verify">
                <Button className="shadow-neon animate-pulseGlow">
                  <ScanLine className="mr-2 h-4 w-4" /> Scan Product
                </Button>
              </a>
              <a href="#users">
                <Button variant="outline">Mobile DApp</Button>
              </a>
            </div>
          </div>
        </div>
      </section>

      {recall && (
        <div className="container mt-4">
          <div className="rounded-md border border-red-500/40 bg-red-500/10 p-3 text-sm text-red-600">
            Recall in progress: Batch AYR-9823 flagged unsafe. Please refrain from use and contact support.
          </div>
        </div>
      )}

      {/* Hyperledger Status */}
      <section id="hyperledger" className="container py-10 md:py-16">
        <h2 className="text-2xl font-bold">Hyperledger Fabric Network Status</h2>
        <Card className="mt-4 shadow-glow">
          <CardContent className="p-6">
            <div className="grid gap-4 md:grid-cols-4" id="nodes">
              {[
                { name: "Farmers Node", status: "Online", blocks: 1243, tx: 345 },
                { name: "Processors Node", status: "Online", blocks: 1241, tx: 310 },
                { name: "Labs Node", status: "Syncing", blocks: 1238, tx: 298 },
                { name: "Regulators Node", status: "Online", blocks: 1242, tx: 332 },
              ].map((n) => (
                <div key={n.name} className="rounded-lg border bg-muted/40 p-4">
                  <div className="flex items-center justify-between">
                    <div className="font-medium">{n.name}</div>
                    <span className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs ${n.status === 'Online' ? 'bg-emerald-500 text-black shadow-neon' : 'bg-amber-400 text-black'}`}>{n.status}</span>
                  </div>
                  <div className="mt-3 grid grid-cols-2 gap-2 text-xs text-muted-foreground">
                    <div className="rounded-md border p-2 bg-background/80"><span className="text-foreground font-medium">{n.blocks}</span> Blocks</div>
                    <div className="rounded-md border p-2 bg-background/80"><span className="text-foreground font-medium">{n.tx}</span> Tx</div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </section>

      {/* QR Verification */}
      <section id="verify" className="container py-20">
        <div className="grid gap-8 lg:grid-cols-2">
          <Card className="relative overflow-hidden">
            <CardHeader>
              <CardTitle>QR Code Verification</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex gap-3">
                <Input
                  placeholder="Enter or paste QR code"
                  value={qr}
                  onChange={(e) => setQr(e.target.value)}
                />
                <Button
                  onClick={() => {
                    if (!qr) return;
                    setVerified(false);
                    setVerifying(true);
                    setProgress(0);
                    setActiveStep(null);
                  }}
                  className="min-w-28"
                >
                  Verify
                </Button>
              </div>
              <div className="space-y-2">
                <Progress value={progress} />
                {verifying && (
                  <div className="text-xs text-muted-foreground">{Math.round(progress)}% Verified</div>
                )}
              </div>
              {verified && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="rounded-lg border bg-muted/40 p-4 space-y-3"
                >
                  <div className="flex items-center gap-2 text-sm text-foreground">
                    <CheckCircle2 className="h-4 w-4 text-primary" /> Verified
                  </div>
                  <p className="text-sm">{verifiedText}</p>

                  <div className="grid gap-2 md:grid-cols-2">
                    <div>
                      <div className="mb-1 text-xs text-muted-foreground">Purity Verified</div>
                      <Progress value={95} />
                      <div className="mt-1 text-xs text-muted-foreground">95%</div>
                    </div>
                    <div className="rounded-md border p-3 text-sm">
                      <div className="font-medium">Health Benefits</div>
                      <ul className="mt-1 list-disc pl-5">
                        {getBenefitsFromQr(qr).map((b) => (
                          <li key={b}>{b}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </motion.div>
              )}
              <div className="mt-2 grid gap-4">
                <div className="text-sm text-muted-foreground">Blockchain Journey</div>
                <div className="relative">
                  <div className="absolute left-0 right-0 top-3 h-[2px] bg-gradient-to-r from-emerald-400/60 via-primary/60 to-amber-400/60" />
                  <div className="relative z-10 grid grid-cols-5 gap-3">
                    {JOURNEY.map((j, idx) => (
                      <button
                        key={j.id}
                        onMouseEnter={() => setActiveStep(j.id)}
                        onMouseLeave={() => setActiveStep(null)}
                        className="group"
                        title={j.meta}
                      >
                        <div className="mx-auto flex h-6 w-6 items-center justify-center rounded-full bg-background shadow-glow transition group-hover:shadow-neon">
                          {j.icon}
                        </div>
                        <div className="mt-2 text-xs text-muted-foreground group-hover:text-foreground">
                          {j.label}
                        </div>
                        <motion.div
                          layoutId="progressDot"
                          className="mx-auto mt-2 h-1 w-2 rounded bg-primary/70 group-hover:w-10"
                          animate={{ width: activeStep === j.id ? 24 : 8 }}
                          transition={{ type: "spring", stiffness: 300, damping: 25 }}
                        />
                        {verified && idx <= 4 && (
                          <motion.div
                            className="mx-auto mt-1 h-1 w-10 rounded bg-emerald-500/50"
                            initial={{ scaleX: 0 }}
                            animate={{ scaleX: 1 }}
                            transition={{ delay: idx * 0.06 }}
                          />
                        )}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </CardContent>
            <LeafAccent />
          </Card>

          {/* Mini Map + supply chain visualization */}
          <Card id="tracking">
            <CardHeader>
              <CardTitle>Supply Chain Journey</CardTitle>
            </CardHeader>
            <CardContent>
              <TraceabilityDashboard qr={qr} />
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Users Tabs */}
      <section id="users" className="container py-10 md:py-16">
        <h2 className="text-2xl font-bold">Use AyurChain</h2>
        <Tabs defaultValue="farmers" className="mt-4">
          <TabsList className="shadow-glow">
            <TabsTrigger value="farmers">For Farmers</TabsTrigger>
            <TabsTrigger value="consumers">For Consumers</TabsTrigger>
          </TabsList>
          <TabsContent value="farmers" className="mt-4">
            <div className="grid gap-6 md:grid-cols-3">
              <Card className="shadow-glow">
                <CardContent className="p-5">
                  <div className="flex items-center justify-between">
                    <div className="font-semibold">GPS Collection Event</div>
                    <span className="grid h-8 w-8 place-items-center rounded-md bg-herb-200 text-primary shadow-neon"><MapPin className="h-4 w-4" /></span>
                  </div>
                  <p className="mt-2 text-sm text-muted-foreground">Record geo-tag, timestamp, and batch details on-chain.</p>
                  <Button className="mt-3 shadow-neon" variant="outline">Record Collection Event</Button>
                </CardContent>
              </Card>
              <Card className="shadow-glow">
                <CardContent className="p-5">
                  <div className="flex items-center justify-between">
                    <div className="font-semibold">Photo & Species ID</div>
                    <span className="grid h-8 w-8 place-items-center rounded-md bg-herb-200 text-primary shadow-neon"><Camera className="h-4 w-4" /></span>
                  </div>
                  <p className="mt-2 text-sm text-muted-foreground">Attach field photos and identification metadata.</p>
                  <Button className="mt-3 shadow-neon" variant="outline">Add Photos & Data</Button>
                </CardContent>
              </Card>
              <Card className="shadow-glow">
                <CardContent className="p-5">
                  <div className="flex items-center justify-between">
                    <div className="font-semibold">SMS Blockchain Sync</div>
                    <span className="grid h-8 w-8 place-items-center rounded-md bg-herb-200 text-primary shadow-neon"><WifiOff className="h-4 w-4" /></span>
                  </div>
                  <p className="mt-2 text-sm text-muted-foreground">Offline first—sync via SMS when internet is poor.</p>
                  <Button className="mt-3 shadow-neon" variant="outline">Go Offline</Button>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
          <TabsContent value="consumers" className="mt-4">
            <div className="grid gap-6 md:grid-cols-3">
              <Card className="shadow-glow">
                <CardContent className="p-5">
                  <div className="flex items-center justify-between">
                    <div className="font-semibold">Scan Product</div>
                    <span className="grid h-8 w-8 place-items-center rounded-md bg-herb-200 text-primary shadow-neon"><Smartphone className="h-4 w-4" /></span>
                  </div>
                  <p className="mt-2 text-sm text-muted-foreground">Verify authenticity and view the blockchain journey.</p>
                  <a href="#verify"><Button className="mt-3 shadow-neon">Open Scanner</Button></a>
                </CardContent>
              </Card>
              <Card className="shadow-glow">
                <CardContent className="p-5">
                  <div className="flex items-center justify-between">
                    <div className="font-semibold">Trace Journey</div>
                    <span className="grid h-8 w-8 place-items-center rounded-md bg-herb-200 text-primary shadow-neon"><Factory className="h-4 w-4" /></span>
                  </div>
                  <p className="mt-2 text-sm text-muted-foreground">See farm → lab → packaging → store on an interactive map.</p>
                  <a href="#tracking"><Button className="mt-3 shadow-neon" variant="outline">View Journey</Button></a>
                </CardContent>
              </Card>
              <Card className="shadow-glow">
                <CardContent className="p-5">
                  <div className="flex items-center justify-between">
                    <div className="font-semibold">Lab Reports</div>
                    <span className="grid h-8 w-8 place-items-center rounded-md bg-herb-200 text-primary shadow-neon"><FlaskConical className="h-4 w-4" /></span>
                  </div>
                  <p className="mt-2 text-sm text-muted-foreground">Check purity, safety, and certification analytics.</p>
                  <a href="#lab"><Button className="mt-3 shadow-neon" variant="outline">Open Reports</Button></a>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </section>

      {/* Processing & Lab */}
      <section id="lab" className="container py-10 md:py-16">
        <div className="grid gap-6 lg:grid-cols-2">
          <Card>
            <CardContent className="p-6">
              <ProcessingTimeline />
            </CardContent>
          </Card>
          <div className="grid gap-6">
            <LabReports />
            <Certifications />
            <LabAnalytics />
          </div>
        </div>
      </section>

      {/* Smart Contract Modules */}
      <section id="contracts" className="container py-10 md:py-16">
        <h2 className="text-2xl font-bold">Smart Contract Modules</h2>
        <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {[
            { title: "Batch Validation", desc: "Immutably validates batch provenance and quality gates." },
            { title: "Role-based Access", desc: "Chaincode enforces roles for farmers, labs, regulators." },
            { title: "Recall Trigger", desc: "Automatic consumer alerts on failed lab checks." },
            { title: "Tokenized Rewards", desc: "Eco-points minted for verified sustainable actions." },
          ].map((m) => (
            <Card key={m.title} className="shadow-glow">
              <CardContent className="p-5">
                <div className="font-semibold">{m.title}</div>
                <p className="mt-2 text-sm text-muted-foreground">{m.desc}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Smart Modules */}
      <section className="container py-10 md:py-16">
        <h2 className="text-2xl font-bold">Smart Modules</h2>
        <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {[
            {
              title: "Collection Event",
              body: ["GPS & timestamp", "Species & collector validation"],
            },
            {
              title: "Compliance Check",
              body: ["Conservation & season", "Eco-friendly compliance"],
            },
            {
              title: "Quality Test",
              body: ["Pesticides, microbial", "DNA barcode"],
            },
            {
              title: "QR Generator",
              body: ["Convert provenance", "Scannable QR code"],
            },
            {
              title: "GI-Tag",
              body: ["Region authenticity", "Traceable origin"],
            },
            {
              title: "Organic Certification",
              body: ["No pesticides", "Soil health tracked"],
            },
            {
              title: "AYUSH Validation",
              body: ["Standards compliance", "Evidence-backed"],
            },
          ].map((m) => (
            <Card key={m.title} className="shadow-glow">
              <CardContent className="p-5">
                <div className="flex items-center justify-between">
                  <div className="font-semibold">{m.title}</div>
                  <span className="inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs bg-emerald-500 text-black shadow-neon">Active</span>
                </div>
                <ul className="mt-3 space-y-1 text-sm text-muted-foreground list-disc pl-5">
                  {m.body.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* FHIR Compliance */}
      <section id="fhir" className="container py-10 md:py-16">
        <h2 className="text-2xl font-bold">FHIR Compliance</h2>
        <Card className="mt-4 shadow-glow">
          <CardContent className="p-6">
            <div className="grid gap-4 md:grid-cols-3">
              {[
                { title: "FHIR Resource Mapping", desc: "Batch metadata aligned to FHIR Observation & Provenance." },
                { title: "Secure Data Exchange", desc: "Standards-based sharing with clinics & regulators." },
                { title: "Consent & Privacy", desc: "Patient-safe metadata for wellness products." },
              ].map((i) => (
                <div key={i.title} className="rounded-lg border bg-muted/40 p-4">
                  <div className="font-medium">{i.title}</div>
                  <p className="mt-1 text-sm text-muted-foreground">{i.desc}</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </section>

      {/* Herbal Batch Tracker */}
      <section className="container py-10 md:py-16">
        <h2 className="text-2xl font-bold">Herbal Batch Tracker</h2>
        <Card className="mt-4">
          <CardContent className="p-0">
            <div className="divide-y">
              {[
                { herb: "Ashwagandha", loc: "25.61, 85.13", qual: "Moisture 12%", status: "Blockchain Verified", color: "bg-emerald-500" },
                { herb: "Neem", loc: "Nagpur, IN", qual: "Moisture 10%", status: "Lab Processing", color: "bg-amber-400" },
                { herb: "Turmeric", loc: "Erode, IN", qual: "Curcumin 5.2%", status: "Consumer Delivered", color: "bg-blue-500" },
              ].map((b, i) => (
                <div key={i} className="grid grid-cols-1 gap-2 p-4 md:grid-cols-4 md:items-center">
                  <div className="font-medium">{b.herb}</div>
                  <div className="text-sm text-muted-foreground">{b.loc}</div>
                  <div className="text-sm text-muted-foreground">{b.qual}</div>
                  <div className="md:text-right">
                    <span className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs text-black ${b.color}`}>{b.status}</span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </section>

      {/* Roadmap / Timeline */}
      <section className="container py-10 md:py-16">
        <h2 className="text-2xl font-bold">Implementation Roadmap</h2>
        <div className="relative mt-6">
          <div className="absolute left-0 right-0 top-3 h-[2px] bg-gradient-to-r from-emerald-400/60 via-primary/60 to-amber-400/60" />
          <div className="relative z-10 grid grid-cols-5 gap-3">
            {["Collection", "Processing", "Lab Testing", "Packaging", "Consumer Access"].map((p, i) => (
              <div key={p} className="text-center">
                <div className={`mx-auto flex h-6 w-6 items-center justify-center rounded-full bg-background ${i <= 2 ? 'shadow-neon' : 'shadow-glow'}`}> {i + 1} </div>
                <div className="mt-2 text-xs text-muted-foreground">Phase {i + 1}: {p}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* AI Herb Recommendation */}
      {/** This replaces the previous "Know Your Herb" grid with an interactive AI section */}
      {/** Componentized for reuse and maintainability */}
      <AiRecommendationSection />

      {/* Farmer & Community Profiles */}
      <section className="container py-10 md:py-16">
        <h2 className="text-2xl font-bold">Farmer & Community Profiles</h2>
        <div className="mt-6 grid gap-6 md:grid-cols-3">
          {FARMERS.map((f, i) => (
            <motion.button
              type="button"
              onClick={() => { setSelectedFarmer(f); setProfileOpen(true); }}
              key={f.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ delay: i * 0.05 }}
              className="text-left"
            >
              <div className="group relative overflow-hidden rounded-xl border bg-card shadow-glow transition hover:shadow-neon">
                <img src={f.img} alt={f.name} className="h-48 w-full object-cover" />
                <div className="p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="font-semibold">{f.name}</div>
                      <div className="text-xs text-muted-foreground">{f.location}</div>
                    </div>
                    <Badge className="bg-emerald-500 text-black">Blockchain Verified</Badge>
                  </div>
                </div>
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-background/90 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
                <div className="absolute bottom-3 left-3 right-3 translate-y-4 rounded-md bg-background/90 p-3 text-sm text-muted-foreground opacity-0 shadow-glow transition-all group-hover:translate-y-0 group-hover:opacity-100">
                  {f.story.text}
                </div>
              </div>
            </motion.button>
          ))}
        </div>
        <FarmerProfileModal open={profileOpen} onOpenChange={setProfileOpen} farmer={selectedFarmer} />
      </section>

      {/* Trust counters */}
      <section className="container py-10 md:py-16">
        <div className="grid gap-6 rounded-xl border bg-card p-6 shadow-glow md:grid-cols-3">
          <Counter title="100% Verified" icon={<ShieldCheck className="h-5 w-5" />} end={100} suffix="%" />
          <Counter title="0% Adulteration" icon={<FlaskConical className="h-5 w-5" />} end={0} suffix="%" />
          <Counter title="100+ Farmers Empowered" icon={<Users className="h-5 w-5" />} end={100} suffix="+" />
        </div>
      </section>

      {/* Sustainability & Rewards */}
      <section className="container pb-24 pt-6">
        <SustainabilityPoints points={points} onEarn={(d) => setPoints((p) => Math.max(0, p + d))} />
      </section>

      {/* Feedback Section */}
      <section className="container pb-16">
        <h3 className="text-xl font-semibold">Share Your Feedback</h3>
        <div className="mt-4 grid gap-3 md:grid-cols-[auto,1fr] md:items-center">
          <div className="flex gap-1">
            {[1,2,3,4,5].map((s) => (
              <button
                key={s}
                onClick={() => setRating(s)}
                className={`h-8 w-8 rounded border ${s <= rating ? 'bg-primary text-primary-foreground shadow-neon' : 'bg-background'}`}
                aria-label={`Rate ${s}`}
              >★</button>
            ))}
          </div>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              const fd = new FormData(e.currentTarget as HTMLFormElement);
              const text = String(fd.get("review") || "").trim();
              if (!rating || !text) return;
              setReviews((r) => [{ stars: rating, text }, ...r]);
              (e.currentTarget as HTMLFormElement).reset();
              setRating(0);
            }}
            className="grid gap-2 md:grid-cols-[1fr_auto]"
          >
            <textarea name="review" placeholder="Your review" className="min-h-10 rounded-md border border-input bg-background px-3 py-2 text-sm" />
            <Button className="shadow-neon">Submit</Button>
          </form>
        </div>
        {!!reviews.length && (
          <div className="mt-4 space-y-2">
            {reviews.map((r, i) => (
              <div key={i} className="rounded-md border p-3 text-sm">
                <div className="mb-1 text-amber-400">{"★".repeat(r.stars)}{"☆".repeat(5 - r.stars)}</div>
                <div>{r.text}</div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Awareness Info */}
      <section className="container pb-24">
        <Card className="shadow-glow">
          <CardContent className="p-6">
            <h3 className="text-xl font-semibold">Why Herbal Traceability Matters?</h3>
            <p className="mt-2 text-muted-foreground">
              Traceability ensures authenticity, safety, and fairness across the herbal supply chain — from collectors to consumers.
              It prevents adulteration, promotes sustainability, and builds trust in Ayurveda worldwide.
            </p>
          </CardContent>
        </Card>
      </section>

      <a href="#" className="fixed bottom-6 right-6 inline-flex items-center gap-2 rounded-full bg-primary px-4 py-2 text-primary-foreground shadow-neon transition hover:opacity-90">
        <Bot className="h-4 w-4" /> Ask AyurChain AI
      </a>
    </div>
  );
}

function getBenefitsFromQr(qr: string): string[] {
  const q = qr.toLowerCase();
  if (q.includes("ashwagandha")) return ["Reduces stress", "Supports sleep", "Adaptogenic"];
  if (q.includes("tulsi")) return ["Boosts immunity", "Respiratory support", "Antioxidant"];
  if (q.includes("giloy")) return ["Detox support", "Anti-inflammatory", "Immunity"];
  if (q.includes("brahmi")) return ["Memory & focus", "Calms mind"];
  if (q.includes("shatavari")) return ["Vitality", "Hormonal balance"];
  if (q.includes("triphala") || q.includes("triphala")) return ["Digestion", "Gentle cleanse"];
  return ["Boosts immunity", "Reduces stress"];
}

function Counter({ title, end, suffix = "", icon }: { title: string; end: number; suffix?: string; icon?: React.ReactNode }) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const [val, setVal] = useState(0);
  useEffect(() => {
    let raf: number;
    let started = false;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting && !started) {
            started = true;
            const t0 = performance.now();
            const run = (t: number) => {
              const p = Math.min(1, (t - t0) / 1200);
              const eased = 1 - Math.pow(1 - p, 3);
              setVal(Math.round(end * eased));
              if (p < 1) raf = requestAnimationFrame(run);
            };
            raf = requestAnimationFrame(run);
          }
        });
      },
      { threshold: 0.6 },
    );
    if (ref.current) observer.observe(ref.current);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [end]);

  return (
    <div className="flex items-center gap-4 rounded-lg border bg-muted/40 p-4">
      <div className="grid h-10 w-10 place-items-center rounded-md bg-herb-200 text-primary shadow-neon">
        {icon}
      </div>
      <div>
        <div className="text-2xl font-bold"><span ref={ref}>{val}</span>{suffix}</div>
        <div className="text-xs text-muted-foreground">{title}</div>
      </div>
    </div>
  );
}

function LeafAccent() {
  return (
    <div className="pointer-events-none absolute -right-10 top-6 hidden h-32 w-32 rotate-12 items-center justify-center rounded-full bg-emerald-500/10 shadow-glow md:flex">
      <Leaf className="h-6 w-6 text-emerald-600" />
    </div>
  );
}
