import { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

export default function Dashboard() {
  const [batches, setBatches] = useState(12);
  const [pending, setPending] = useState(3);
  const [certs, setCerts] = useState(5);
  const [fileName, setFileName] = useState("");
  const [recall, setRecall] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem("recall_active");
    setRecall(saved === "1");
  }, []);

  function toggleRecall() {
    const next = !recall;
    setRecall(next);
    localStorage.setItem("recall_active", next ? "1" : "0");
  }

  function submitCollection(e: React.FormEvent) {
    e.preventDefault();
    alert("Herbal collection submitted ✅");
    setBatches((b) => b + 1);
    setPending((p) => p + 1);
  }

  return (
    <div className="container py-10 md:py-16">
      <h1 className="text-3xl font-bold">Collector Dashboard</h1>

      {/* KPI Cards */}
      <div className="mt-6 grid gap-4 md:grid-cols-3">
        <Card className="shadow-glow">
          <CardHeader>
            <CardTitle>Total Batches</CardTitle>
          </CardHeader>
          <CardContent className="text-3xl font-bold">{batches}</CardContent>
        </Card>
        <Card className="shadow-glow">
          <CardHeader>
            <CardTitle>Pending Lab Tests</CardTitle>
          </CardHeader>
          <CardContent className="text-3xl font-bold">{pending}</CardContent>
        </Card>
        <Card className="shadow-glow">
          <CardHeader>
            <CardTitle>Certificates Earned</CardTitle>
          </CardHeader>
          <CardContent className="text-3xl font-bold">{certs}</CardContent>
        </Card>
      </div>

      {/* Recall Simulation */}
      <div className="mt-6 rounded-md border p-4">
        <div className="flex items-center justify-between">
          <div>
            <div className="font-medium">Recall Simulation</div>
            <div className="text-sm text-muted-foreground">Mark a batch as unsafe to test consumer banner</div>
          </div>
          <Button variant={recall ? "destructive" : "outline"} onClick={toggleRecall} className={recall ? "shadow-neon" : ""}>
            {recall ? "Disable Recall" : "Trigger Recall"}
          </Button>
        </div>
      </div>

      {/* Collection Form */}
      <div className="mt-10 grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Herbal Collection Form</CardTitle>
          </CardHeader>
          <CardContent>
            <form className="grid gap-4" onSubmit={submitCollection}>
              <div className="grid gap-2">
                <label className="text-sm">Herb name</label>
                <Select defaultValue="tulsi">
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="tulsi">Tulsi</SelectItem>
                    <SelectItem value="ashwagandha">Ashwagandha</SelectItem>
                    <SelectItem value="giloy">Giloy</SelectItem>
                    <SelectItem value="neem">Neem</SelectItem>
                    <SelectItem value="amla">Amla</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="grid gap-2">
                <label className="text-sm">Quantity collected</label>
                <Input placeholder="e.g. 25 kg" />
              </div>

              <div className="grid gap-2">
                <label className="text-sm">Collection method</label>
                <Select defaultValue="cultivation">
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="wild">Wild harvest</SelectItem>
                    <SelectItem value="cultivation">Cultivation</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="grid gap-2">
                <label className="text-sm">Season of collection</label>
                <Select defaultValue="monsoon">
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="summer">Summer</SelectItem>
                    <SelectItem value="winter">Winter</SelectItem>
                    <SelectItem value="monsoon">Monsoon</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="grid gap-2">
                <label className="text-sm">Upload herb image</label>
                <input
                  type="file"
                  onChange={(e) => setFileName(e.target.files?.[0]?.name || "")}
                  className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm file:mr-4 file:rounded-md file:border-0 file:bg-primary file:px-3 file:py-2 file:text-primary-foreground"
                />
                {fileName && <div className="text-xs text-muted-foreground">Selected: {fileName}</div>}
              </div>

              <Button className="shadow-neon">Submit Collection</Button>
            </form>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Sustainability Practices</CardTitle>
          </CardHeader>
          <CardContent className="grid gap-3">
            <label className="flex items-center gap-2 text-sm">
              <Checkbox /> No chemicals used
            </label>
            <label className="flex items-center gap-2 text-sm">
              <Checkbox /> Eco-friendly collection
            </label>
            <label className="flex items-center gap-2 text-sm">
              <Checkbox /> Proper drying
            </label>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
