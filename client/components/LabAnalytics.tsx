import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, Tooltip as RTooltip, BarChart, Bar, PieChart, Pie, Cell } from "recharts";

export default function LabAnalytics() {
  const lineData = [
    { name: "Batch A", purity: 92 },
    { name: "Batch B", purity: 94 },
    { name: "Batch C", purity: 95 },
    { name: "Batch D", purity: 97 },
  ];
  const barData = [
    { name: "Lead", value: 0.3 },
    { name: "Cadmium", value: 0.1 },
    { name: "Arsenic", value: 0.05 },
    { name: "Mercury", value: 0.02 },
  ];
  const pieData = [
    { name: "Passed", value: 86 },
    { name: "Review", value: 10 },
    { name: "Failed", value: 4 },
  ];
  const colors = ["hsl(var(--primary))", "#22c55e", "#f59e0b"]; // primary, emerald, amber

  return (
    <Card className="shadow-glow">
      <CardHeader>
        <CardTitle>Lab Reports & Analytics</CardTitle>
      </CardHeader>
      <CardContent className="grid gap-6 md:grid-cols-3">
        <div className="h-48 rounded-md border bg-muted/40 p-2">
          <div className="mb-1 text-xs text-muted-foreground">Purity Trend</div>
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={lineData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
              <XAxis dataKey="name" tick={{ fontSize: 12 }} axisLine={false} tickLine={false} />
              <YAxis domain={[88, 100]} tick={{ fontSize: 12 }} axisLine={false} tickLine={false} />
              <RTooltip contentStyle={{ background: "hsl(var(--card))", border: "1px solid hsl(var(--border))" }} />
              <Line type="monotone" dataKey="purity" stroke="hsl(var(--primary))" strokeWidth={2} dot={false} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="h-48 rounded-md border bg-muted/40 p-2">
          <div className="mb-1 text-xs text-muted-foreground">Heavy Metals (ppm)</div>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={barData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
              <XAxis dataKey="name" tick={{ fontSize: 12 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 12 }} axisLine={false} tickLine={false} />
              <RTooltip contentStyle={{ background: "hsl(var(--card))", border: "1px solid hsl(var(--border))" }} />
              <Bar dataKey="value" fill="hsl(var(--primary))" radius={[4,4,0,0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="h-48 rounded-md border bg-muted/40 p-2">
          <div className="mb-1 text-xs text-muted-foreground">Test Outcomes</div>
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie data={pieData} innerRadius={34} outerRadius={48} paddingAngle={3} dataKey="value">
                {pieData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={colors[index % colors.length]} />
                ))}
              </Pie>
            </PieChart>
          </ResponsiveContainer>
          <div className="mt-1 grid grid-cols-3 gap-2 text-[10px]">
            {pieData.map((p, i) => (
              <div key={p.name} className="flex items-center gap-1">
                <span className="inline-block h-2 w-2 rounded-sm" style={{ background: colors[i % colors.length] }} />
                <span>{p.name}</span>
              </div>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
