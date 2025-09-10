import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export function LabReports() {
  const items = [
    { name: "Heavy Metals", link: "#" },
    { name: "Microbial Contamination", link: "#" },
    { name: "Pesticide Residue", link: "#" },
  ];
  return (
    <Card>
      <CardHeader>
        <CardTitle>Lab Test Reports</CardTitle>
      </CardHeader>
      <CardContent className="grid gap-3 md:grid-cols-3">
        {items.map((i) => (
          <a
            key={i.name}
            href={i.link}
            className="rounded-md border p-3 text-sm hover:bg-accent hover:text-accent-foreground"
          >
            {i.name} — PDF
          </a>
        ))}
      </CardContent>
    </Card>
  );
}

export function Certifications() {
  const logos = [
    { name: "AYUSH", color: "bg-emerald-500" },
    { name: "Organic", color: "bg-green-400" },
    { name: "GI-Tag", color: "bg-amber-400" },
  ];
  return (
    <Card>
      <CardHeader>
        <CardTitle>Certifications</CardTitle>
      </CardHeader>
      <CardContent className="flex flex-wrap gap-3">
        {logos.map((l) => (
          <Badge key={l.name} className={`${l.color} text-black shadow-gold`}>
            {l.name}
          </Badge>
        ))}
      </CardContent>
    </Card>
  );
}
