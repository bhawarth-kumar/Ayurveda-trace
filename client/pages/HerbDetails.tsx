import { useParams, Link } from "react-router-dom";

const DESCRIPTIONS: Record<string, string> = {
  ashwagandha:
    "Ashwagandha is a renowned adaptogen used traditionally to reduce stress and support vitality.",
  tulsi:
    "Tulsi (Holy Basil) supports respiratory health, immunity and overall balance.",
  giloy:
    "Giloy helps detox pathways, supports immunity and promotes clear skin.",
  triphala:
    "Triphala is a classic Ayurvedic blend supporting digestion and gentle cleanse.",
  brahmi:
    "Brahmi enhances memory, focus and a calm, clear mind.",
  shatavari:
    "Shatavari nourishes and supports energy, vitality and endurance.",
};

export default function HerbDetails() {
  const { slug } = useParams();
  const key = (slug || "").toLowerCase();
  const title = key.charAt(0).toUpperCase() + key.slice(1);

  return (
    <div className="container py-16">
      <h1 className="text-3xl font-bold">{title}</h1>
      <p className="mt-4 max-w-2xl text-muted-foreground">
        {DESCRIPTIONS[key] || "Details coming soon."}
      </p>
      <div className="mt-6">
        <Link className="text-primary underline" to="/">← Back to home</Link>
      </div>
    </div>
  );
}
