import React, { useEffect, useState } from "react";
import { Globe, X } from "lucide-react";

const COOKIE_KEY = "fryrent_cookie_consent";
const LANG_KEY = "fryrent_cookie_lang";

const content = {
  ro: {
    badge: "Setări cookies",
    title: "Confidențialitatea ta contează",
    text: "Folosim cookies pentru a îmbunătăți experiența pe FRYRENT, pentru funcționalități esențiale, analiză și optimizarea platformei. Poți accepta toate cookies sau le poți respinge pe cele opționale.",
    accept: "Accept toate",
    reject: "Respinge opționale",
    close: "Închide",
    language: "Limba",
  },
  en: {
    badge: "Cookie settings",
    title: "Your privacy matters",
    text: "We use cookies to improve your experience on FRYRENT, for essential functionality, analytics and platform optimization. You can accept all cookies or reject optional ones.",
    accept: "Accept all",
    reject: "Reject optional",
    close: "Close",
    language: "Language",
  },
};

export default function CookieConsent() {
  const [visible, setVisible] = useState(false);
  const [lang, setLang] = useState("ro");

  useEffect(() => {
    const savedConsent = localStorage.getItem(COOKIE_KEY);
    const savedLang = localStorage.getItem(LANG_KEY);

    if (savedLang === "en" || savedLang === "ro") {
      setLang(savedLang);
    }

    if (!savedConsent) {
      setVisible(true);
    }
  }, []);

  const handleLanguageChange = () => {
    const nextLang = lang === "ro" ? "en" : "ro";
    setLang(nextLang);
    localStorage.setItem(LANG_KEY, nextLang);
  };

  const handleAccept = () => {
    localStorage.setItem(COOKIE_KEY, "accepted");
    setVisible(false);
  };

  const handleReject = () => {
    localStorage.setItem(COOKIE_KEY, "rejected");
    setVisible(false);
  };

  const handleClose = () => {
    setVisible(false);
  };

  if (!visible) return null;

  const t = content[lang];

return (
  <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/60 px-4 backdrop-blur-sm">
    <div className="relative w-full max-w-[620px] overflow-hidden rounded-[30px] border border-white/10 bg-[#181818] text-white shadow-2xl animate-in fade-in zoom-in-95 duration-300">
      <button
        type="button"
        onClick={handleClose}
        aria-label={t.close}
        className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-zinc-300 transition hover:bg-white hover:text-black"
      >
        <X className="h-4 w-4" />
      </button>

      <div className="p-6 md:p-8">
        <span className="rounded-full bg-lime-400 px-4 py-1.5 text-[11px] font-black uppercase tracking-[0.2em] text-black">
          {t.badge}
        </span>

        <h3 className="mt-6 font-display text-3xl font-black md:text-4xl">
          {t.title}
        </h3>

        <p className="mt-4 text-sm leading-7 text-zinc-300 md:text-base">
          {t.text}
        </p>

        <div className="absolute right-16 top-4">
  <button
    type="button"
    onClick={handleLanguageChange}
    className="inline-flex h-10 items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 text-xs font-black uppercase tracking-wide text-white transition hover:border-lime-400 hover:text-lime-400"
  >
    <Globe className="h-3.5 w-3.5" />
    {lang === "ro" ? "RO" : "EN"}
  </button>
</div>

        <div className="mt-6 grid gap-3 sm:grid-cols-2">
          <button
            type="button"
            onClick={handleReject}
            className="rounded-[14px] border border-white/15 bg-white/5 px-5 py-4 text-sm font-black text-white transition hover:bg-white hover:text-black"
          >
            {t.reject}
          </button>

          <button
            type="button"
            onClick={handleAccept}
            className="rounded-[14px] bg-lime-400 px-5 py-4 text-sm font-black text-black transition hover:bg-lime-500"
          >
            {t.accept}
          </button>
        </div>
      </div>
    </div>
  </div>
);
}