import {
  Mail,
  Phone,
  MapPin,
  Clock3,
  Facebook,
  Instagram,
  Linkedin,
  Send,
} from "lucide-react";
import { useState } from "react";
import { useI18n } from "../context/I18nContext";
import { Input } from "../components/ui/input";
import { Textarea } from "../components/ui/textarea";
import { Button } from "../components/ui/button";
import { toast } from "sonner";
import api, { formatApiError } from "../lib/api";
import { FaTiktok } from "react-icons/fa";
import { useSEO, breadcrumbLd } from "../lib/seo";

export default function ContactPage() {
  const { lang } = useI18n();

  useSEO({
    title:
      lang === "en"
        ? "Contact FRYRENT — get in touch"
        : "Contact FRYRENT — scrie-ne",
    description:
      lang === "en"
        ? "Get in touch with the FRYRENT team. We help you find the perfect rental car in Moldova and answer your questions fast."
        : "Contactează echipa FRYRENT. Te ajutăm să găsești mașina perfectă de închiriat în Moldova și răspundem rapid întrebărilor tale.",
    path: "/contact",
    lang,
    jsonLd: breadcrumbLd([
      { name: "Acasă", url: "/" },
      { name: "Contact", url: "/contact" },
    ]),
  });

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const [sending, setSending] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setSending(true);

      await api.post("/contact-messages", form);

      toast.success(
        lang === "en"
          ? "Message sent successfully"
          : "Mesaj trimis cu succes"
      );

      setForm({
        name: "",
        email: "",
        phone: "",
        message: "",
      });
    } catch (e) {
      toast.error(
        formatApiError(e.response?.data?.detail) ||
          (lang === "en"
            ? "Something went wrong"
            : "A apărut o eroare")
      );
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="min-h-screen bg-zinc-50" data-testid="contact-page">
      <section className="relative overflow-hidden bg-black">
        <div className="absolute inset-0 bg-gradient-to-br from-lime-400/20 via-transparent to-transparent" />

        <div className="relative mx-auto max-w-6xl px-4 py-20 text-center lg:px-8">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-[20px] bg-lime-400">
            <Mail className="h-8 w-8 text-black" strokeWidth={2.5} />
          </div>

          <h1 className="mt-6 font-display text-4xl font-black text-white md:text-6xl">
            {lang === "en" ? "Contact Us" : "Contactează-ne"}
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-base text-zinc-300 md:text-lg">
            {lang === "en"
              ? "Have questions about bookings, companies or the platform? Our team is here to help you."
              : "Ai întrebări despre rezervări, companii sau platformă? Echipa noastră este gata să te ajute."}
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-[1500px] px-2 py-10 md:px-10 md:py-10 lg:px-20">
        <div className="grid items-stretch gap-8 lg:grid-cols-[420px_1fr]">
          <div className="flex h-full flex-col rounded-[18px] border border-black/5 bg-white p-6 shadow-sm">
            <h2 className="font-display text-2xl font-black text-black">
              {lang === "en" ? "Contact Information" : "Informații de contact"}
            </h2>

            <p className="mt-2 text-sm leading-relaxed text-zinc-500">
              {lang === "en"
                ? "You can contact us anytime using the information below."
                : "Ne poți contacta oricând folosind informațiile de mai jos."}
            </p>

            <div className="mt-8 space-y-5">
              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 items-center justify-center rounded-[12px] bg-lime-100">
                  <Phone className="h-5 w-5 text-lime-600" />
                </div>

                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-zinc-400">
                    {lang === "en" ? "Phone" : "Telefon"}
                  </p>

                  <a
                    href="tel:+37360000000"
                    className="mt-1 block font-semibold text-black hover:text-lime-500"
                  >
                    +373 60 000 000
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 items-center justify-center rounded-[12px] bg-lime-100">
                  <Mail className="h-5 w-5 text-lime-600" />
                </div>

                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-zinc-400">
                    Email
                  </p>

                  <a
                    href="mailto:hello@fryrent.md"
                    className="mt-1 block font-semibold text-black hover:text-lime-500"
                  >
                    hello@fryrent.md
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 items-center justify-center rounded-[12px] bg-lime-100">
                  <MapPin className="h-5 w-5 text-lime-600" />
                </div>

                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-zinc-400">
                    {lang === "en" ? "Address" : "Adresă"}
                  </p>

                  <p className="mt-1 font-semibold text-black">
                    Chișinău, Moldova
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 items-center justify-center rounded-[12px] bg-lime-100">
                  <Clock3 className="h-5 w-5 text-lime-600" />
                </div>

                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-zinc-400">
                    {lang === "en" ? "Working Hours" : "Program"}
                  </p>

                  <p className="mt-1 font-semibold text-black">
                    Mon - Fri · 09:00 - 18:00
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-auto pt-8">
              <p className="mb-3 text-xs font-bold uppercase tracking-wider text-zinc-400">
                Social Media
              </p>

              <div className="flex gap-3">
                <a href="https://facebook.com/fryrent" className="flex h-11 w-11 items-center justify-center rounded-[12px] bg-black text-white transition hover:bg-lime-400 hover:text-black">
                  <Facebook className="h-5 w-5" />
                </a>

                <a href="https://instagram.com/fryrent.md" className="flex h-11 w-11 items-center justify-center rounded-[12px] bg-black text-white transition hover:bg-lime-400 hover:text-black">
                  <Instagram className="h-5 w-5" />
                </a>

                <a href="https://tiktok.com/fryrent" className="flex h-11 w-11 items-center justify-center rounded-[12px] bg-black text-white transition hover:bg-lime-400 hover:text-black">
                  <FaTiktok className="h-5 w-5" />
                </a>

                <a href="#" className="flex h-11 w-11 items-center justify-center rounded-[12px] bg-black text-white transition hover:bg-lime-400 hover:text-black">
                  <Linkedin className="h-5 w-5" />
                </a>

                <a href="#" className="flex h-11 w-11 items-center justify-center rounded-[12px] bg-black text-white transition hover:bg-lime-400 hover:text-black">
                  <span className="text-xl leading-none">𝕏</span>
                </a>

              </div>
            </div>
          </div>

          <div className="flex h-full flex-col rounded-[18px] border border-black/5 bg-white p-6 shadow-sm">
            <h2 className="font-display text-2xl font-black text-black">
              {lang === "en" ? "Send us a message" : "Trimite-ne un mesaj"}
            </h2>

            <p className="mt-2 text-sm leading-relaxed text-zinc-500">
              {lang === "en"
                ? "Complete the form below and we will get back to you as soon as possible."
                : "Completează formularul de mai jos și revenim cât mai curând posibil."}
            </p>

            <form onSubmit={handleSubmit} className="mt-8 flex flex-1 flex-col">
              <div className="space-y-5">
                <div className="grid gap-5 md:grid-cols-2">
                  <div>
                    <label className="mb-2 block text-xs font-bold uppercase tracking-wider text-zinc-500">
                      {lang === "en" ? "Full Name" : "Nume complet"}
                    </label>

                    <Input
                      value={form.name}
                      onChange={(e) =>
                        setForm({ ...form, name: e.target.value })
                      }
                      placeholder={lang === "en" ? "Your name" : "Numele tău"}
                      className="h-12 rounded-[12px]"
                      required
                    />
                  </div>

                  <div>
                    <label className="mb-2 block text-xs font-bold uppercase tracking-wider text-zinc-500">
                      Email
                    </label>

                    <Input
                      type="email"
                      value={form.email}
                      onChange={(e) =>
                        setForm({ ...form, email: e.target.value })
                      }
                      placeholder="you@example.com"
                      className="h-12 rounded-[12px]"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="mb-2 block text-xs font-bold uppercase tracking-wider text-zinc-500">
                    {lang === "en" ? "Phone Number" : "Telefon"}
                  </label>

                  <Input
                    value={form.phone}
                    onChange={(e) =>
                      setForm({ ...form, phone: e.target.value })
                    }
                    placeholder="+373 60 000 000"
                    className="h-12 rounded-[12px]"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-xs font-bold uppercase tracking-wider text-zinc-500">
                    {lang === "en" ? "Message" : "Mesaj"}
                  </label>

                  <Textarea
                    value={form.message}
                    onChange={(e) =>
                      setForm({ ...form, message: e.target.value })
                    }
                    placeholder={
                      lang === "en"
                        ? "Write your message..."
                        : "Scrie mesajul tău..."
                    }
                    className="min-h-[90px] rounded-[12px]"
                    required
                  />
                </div>
              </div>

              <div className="mt-auto pt-6">
                <Button
                  type="submit"
                  disabled={sending}
                  className="h-14 rounded-[12px] bg-lime-400 px-8 text-base font-bold text-black hover:bg-lime-500 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {sending
                    ? lang === "en"
                      ? "Sending..."
                      : "Se trimite..."
                    : lang === "en"
                    ? "Send Message"
                    : "Trimite mesajul"}

                  <Send className="ml-2 h-5 w-5" />
                </Button>
              </div>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}