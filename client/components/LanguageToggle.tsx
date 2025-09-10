import { useLang } from "@/components/Language";
import { Button } from "@/components/ui/button";

export function LanguageToggle() {
  const { lang, setLang } = useLang();
  const next = lang === "en" ? "hi" : "en";
  return (
    <Button
      variant="ghost"
      size="sm"
      aria-label="Toggle language"
      onClick={() => setLang(next)}
      className="px-2 text-xs"
    >
      {lang === "en" ? "EN" : "हिन्दी"}
    </Button>
  );
}
