import { useMemo, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Leaf, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";

type GoalKey =
  | "stress"
  | "immunity"
  | "digestion"
  | "skin"
  | "energy"
  | "memory";

interface Rec {
  herb: string;
  slug: string;
  benefits: string[];
}

const RECS: Record<GoalKey, Rec> = {
  stress: {
    herb: "Ashwagandha",
    slug: "ashwagandha",
    benefits: [
      "Helps reduce cortisol and anxiety",
      "Supports restorative sleep",
      "Adaptogen for overall resilience",
    ],
  },
  immunity: {
    herb: "Tulsi",
    slug: "tulsi",
    benefits: [
      "Antioxidant and antimicrobial",
      "Supports respiratory health",
      "Natural immunity booster",
    ],
  },
  digestion: {
    herb: "Triphala",
    slug: "triphala",
    benefits: [
      "Aids gentle detox and digestion",
      "Supports regularity",
      "Balances doshas for gut health",
    ],
  },
  skin: {
    herb: "Giloy",
    slug: "giloy",
    benefits: [
      "Promotes clear, healthy skin",
      "Supports liver and detox pathways",
      "Anti-inflammatory properties",
    ],
  },
  energy: {
    herb: "Shatavari",
    slug: "shatavari",
    benefits: [
      "Supports vitality and stamina",
      "Balances energy throughout the day",
      "Nourishing adaptogen",
    ],
  },
  memory: {
    herb: "Brahmi",
    slug: "brahmi",
    benefits: [
      "Enhances memory and focus",
      "Supports cognitive performance",
      "Calming effect on the mind",
    ],
  },
};

export default function AiRecommendationSection() {
  const [goal, setGoal] = useState<GoalKey | "">("");
  const [thinking, setThinking] = useState(false);
  const [show, setShow] = useState<Rec | null>(null);
  const [dots, setDots] = useState("");

  function handleRecommend() {
    if (!goal) return;
    setThinking(true);
    setShow(null);
    let step = 0;
    const timer = setInterval(() => {
      step = (step + 1) % 4;
      setDots(".".repeat(step));
    }, 250);
    setTimeout(() => {
      clearInterval(timer);
      setThinking(false);
      setShow(RECS[goal as GoalKey]);
    }, 1100);
  }

  const subtitle = useMemo(
    () => "Tell us your health goal, and we’ll recommend the best Ayurvedic herb for you.",
    [],
  );

  return (
    <section id="ai-recommendation" className="container py-12 md:py-16">
      <div className="mx-auto max-w-3xl text-center">
        <h2 className="text-3xl font-extrabold tracking-tight md:text-4xl">
          Find Your Herb 🌿
        </h2>
        <p className="mt-2 text-muted-foreground">{subtitle}</p>
      </div>

      <div className="mx-auto mt-8 max-w-2xl">
        <div className="grid gap-3 sm:grid-cols-[1fr_auto]">
          <Select value={goal} onValueChange={(v) => setGoal(v as GoalKey)}>
            <SelectTrigger className="shadow-glow">
              <SelectValue placeholder="Select your health goal" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="stress">Stress relief</SelectItem>
              <SelectItem value="immunity">Immunity boost</SelectItem>
              <SelectItem value="digestion">Better digestion</SelectItem>
              <SelectItem value="skin">Skin care</SelectItem>
              <SelectItem value="energy">Energy & vitality</SelectItem>
              <SelectItem value="memory">Memory & focus</SelectItem>
            </SelectContent>
          </Select>

          <Button
            onClick={handleRecommend}
            className="h-10 sm:h-auto animate-pulseGlow border border-primary/60 shadow-neon"
          >
            <Sparkles className="mr-2 h-4 w-4" /> Get Recommendation
          </Button>
        </div>

        {thinking && (
          <Card className="mt-6 border-primary/40 shadow-neon">
            <CardContent className="flex items-center gap-3 p-5 text-sm text-muted-foreground">
              <Leaf className="h-4 w-4 text-primary animate-float" />
              <span className="inline-block overflow-hidden whitespace-nowrap border-r-2 border-primary pr-1 [animation:typing_2.8s_steps(30,end)_1,blink_1.1s_step-end_infinite]">
                AI is thinking{dots}
              </span>
            </CardContent>
          </Card>
        )}

        {show && (
          <Card className="mt-6 border border-primary/40 shadow-neon">
            <CardHeader className="flex-row items-center gap-3">
              <div className="grid h-10 w-10 place-items-center rounded-md bg-herb-200 text-primary shadow-neon">
                <Leaf className="h-5 w-5" />
              </div>
              <div>
                <CardTitle className="tracking-tight">{show.herb}</CardTitle>
                <div className="text-xs text-muted-foreground">Personalized pick for your goal</div>
              </div>
            </CardHeader>
            <CardContent className="grid gap-4 p-6 pt-0">
              <ul className="list-disc space-y-1 pl-5 text-sm text-foreground/90">
                {show.benefits.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
              <div>
                <Button asChild className="shadow-neon">
                  <Link to={`/herbs/${show.slug}`}>Learn More</Link>
                </Button>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </section>
  );
}
