import { Globe } from "lucide-react";
import { useI18n } from "../context/I18nContext";

export default function LangSwitcher({ className = "" }) {
  const { lang, setLang } = useI18n();
  return (
    <div className={`inline-flex items-center gap-0.5 rounded-[10px] border border-black/10 bg-white p-0.5 ${className}`} data-testid="lang-switcher">
      <button
        type="button"
        onClick={() => setLang("ro")}
        className={`rounded-[8px] px-2.5 py-1 text-xs font-bold transition ${lang === "ro" ? "bg-black text-lime-400" : "text-zinc-500 hover:text-black"}`}
        data-testid="lang-ro"
      >
        RO
      </button>
      <button
        type="button"
        onClick={() => setLang("en")}
        className={`rounded-[8px] px-2.5 py-1 text-xs font-bold transition ${lang === "en" ? "bg-black text-lime-400" : "text-zinc-500 hover:text-black"}`}
        data-testid="lang-en"
      >
        EN
      </button>
    </div>
  );
}
