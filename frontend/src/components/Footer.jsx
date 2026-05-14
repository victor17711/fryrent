import { useState } from "react";
import { Link } from "react-router-dom";
import {
  Facebook,
  Instagram,
  Linkedin,
  ChevronDown,
  X,
  Smartphone,
} from "lucide-react";
import { FaTiktok } from "react-icons/fa";

import { useI18n } from "../context/I18nContext";

function getFooterColumns(lang) {
  return lang === "en"
    ? [
        {
          title: "For customers",
          links: [
            { label: "About Us", href: "/about" },
            { label: "FAQ", href: "/faq" },
            { label: "Car catalog", href: "/cars" },
            { label: "Car rental companies", href: "/companies" },
            { label: "How it works", href: "/about" },
            { label: "How to book a car", href: "/faq" },
            { label: "Become a partner", href: "/register?role=company" },
            { label: "Contact", href: "/contact" },
          ],
        },
        {
          title: "Car rentals",
          links: [
            { label: "Sedan", href: "/cars?body_type=sedan" },
            { label: "SUV", href: "/cars?body_type=suv" },
            { label: "Hatchback", href: "/cars?body_type=hatchback" },
            { label: "Coupe", href: "/cars?body_type=coupe" },
            { label: "Estate", href: "/cars?body_type=universal" },
            { label: "Minivan", href: "/cars?body_type=minivan" },
            { label: "Bus", href: "/cars?body_type=bus" },
          ],
        },
        {
          title: "Platform",
          links: [
            { label: "Pricing Plans", href: "/pricing-plans" },
            { label: "Promote your company", href: "/promote-your-company" },
            { label: "Blog", href: "/blog" },
            { label: "Sitemap", href: "/sitemap" },
            { label: "Support", href: "/support" },
            { label: "Useful resources", href: "/resources" },
          ],
        },
        {
          title: "Companies",
          links: [
            { label: "EuroRentCars", href: "/companies/eurorentcars" },
            { label: "Lun AutoRent", href: "/companies/lun-autorent" },
            { label: "Smart Rent Cars", href: "/companies/smart-rent-cars" },
            { label: "RentMoldova", href: "/companies/rentmoldova" },
            { label: "Donor Auto", href: "/companies/donor-auto" },
            { label: "Cars Rent", href: "/companies/cars-rent" },
            { label: "Just Rent", href: "/companies/just-rent" },
            { label: "CrazyRent", href: "/companies/crazyrent" },
            { label: "Panda Rent Car", href: "/companies/panda-rent-car" },
          ],
        },
      ]
    : [
        {
          title: "Pentru clienți",
          links: [
            { label: "Despre Noi", href: "/about" },
            { label: "Întrebări frecvente", href: "/faq" },
            { label: "Catalog mașini", href: "/cars" },
            { label: "Companii chirie auto", href: "/companies" },
            { label: "Cum funcționează", href: "/about" },
            { label: "Cum rezerv o mașină", href: "/faq" },
            { label: "Devino partener", href: "/register?role=company" },
            { label: "Contacte", href: "/contact" },
          ],
        },
        {
          title: "Închirieri auto",
          links: [
            { label: "Sedan", href: "/cars?body_type=sedan" },
            { label: "SUV", href: "/cars?body_type=suv" },
            { label: "Hatchback", href: "/cars?body_type=hatchback" },
            { label: "Coupe", href: "/cars?body_type=coupe" },
            { label: "Universal", href: "/cars?body_type=universal" },
            { label: "Minivan", href: "/cars?body_type=minivan" },
            { label: "Bus", href: "/cars?body_type=bus" },
          ],
        },
        {
          title: "Platformă",
          links: [
            { label: "Planuri de preț", href: "/pricing-plans" },
            { label: "Promovează compania", href: "/promote-your-company" },
            { label: "Blog", href: "/blog" },
            { label: "Sitemap", href: "/sitemap" },
            { label: "Suport", href: "/support" },
            { label: "Resurse utile", href: "/resources" },
          ],
        },
        {
          title: "Companii",
          links: [
            { label: "EuroRentCars", href: "/companies/eurorentcars" },
            { label: "Lun AutoRent", href: "/companies/lun-autorent" },
            { label: "Smart Rent Cars", href: "/companies/smart-rent-cars" },
            { label: "RentMoldova", href: "/companies/rentmoldova" },
            { label: "Donor Auto", href: "/companies/donor-auto" },
            { label: "Cars Rent", href: "/companies/cars-rent" },
            { label: "Just Rent", href: "/companies/just-rent" },
            { label: "CrazyRent", href: "/companies/crazyrent" },
            { label: "Panda Rent Car", href: "/companies/panda-rent-car" },
          ],
        },
      ];
}

function getBottomLinks(lang) {
  return lang === "en"
    ? [
        { label: "Terms and Conditions", href: "/terms-and-conditions" },
        { label: "Privacy Policy", href: "/privacy-policy" },
        { label: "Cookie Policy", href: "/cookie-policy" },
        { label: "Booking and Cancellation Policy", href: "/booking-policy" },
        { label: "Partner Companies Policy", href: "/partner-policy" },
      ]
    : [
        { label: "Termeni și Condiții", href: "/terms-and-conditions" },
        { label: "Politica de Confidențialitate", href: "/privacy-policy" },
        { label: "Politica Cookies", href: "/cookie-policy" },
        { label: "Politica de Rezervare și Anulare", href: "/booking-policy" },
        { label: "Politica pentru Companii Partenere", href: "/partner-policy" },
      ];
}

function AppStoreIcon({ className = "h-5 w-5" }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M16.365 1.43c0 1.14-.415 2.01-1.245 2.93-.75.82-1.98 1.45-3.01 1.36-.13-1.06.39-2.19 1.11-2.99.79-.87 2.15-1.5 3.14-1.3zM20.91 17.12c-.56 1.24-.83 1.79-1.55 2.93-1 1.58-2.42 3.55-4.19 3.57-1.58.02-1.99-1.03-4.13-1.02-2.14.01-2.59 1.04-4.17 1-1.77-.03-3.12-1.8-4.12-3.38-2.8-4.43-3.1-9.63-1.37-12.28 1.22-1.87 3.15-2.97 4.97-2.97 1.85 0 3.01 1.02 4.54 1.02 1.48 0 2.38-1.02 4.53-1.02 1.62 0 3.34.89 4.56 2.43-4 2.2-3.35 7.94.93 9.72z" />
    </svg>
  );
}

function GooglePlayIcon({ className = "h-5 w-5" }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M3.609 1.814L13.792 12 3.61 22.186a1.2 1.2 0 01-.35-.847V2.661c0-.33.13-.64.35-.847zM14.5 12.707l2.71 2.71-10.8 6.03 8.09-8.74zm2.71-4.124L14.5 11.293 6.41 2.553l10.8 6.03zM18.02 9.06l2.322 1.296c.878.49.878 1.798 0 2.288l-2.322 1.296L15.21 12l2.81-2.94z" />
    </svg>
  );
}

export default function Footer() {
  const { lang } = useI18n();
  const [openColumn, setOpenColumn] = useState(null);
  const [appPopupOpen, setAppPopupOpen] = useState(false);

  const footerColumns = getFooterColumns(lang);
  const bottomLinks = getBottomLinks(lang);

  return (
    <>
      <footer className="bg-[#181818] text-white" data-testid="site-footer">
        <div className="mx-auto max-w-[1500px] px-5 py-10 md:px-10 md:py-10 lg:px-20">
          <div className="hidden grid-cols-4 gap-16 md:grid">
            {footerColumns.map((column) => (
              <div key={column.title}>
                <h4 className="mb-6 text-sm font-semibold text-lime-500">
                  {column.title}
                </h4>

                <ul className="space-y-4">
                  {column.links.map((item) => (
                    <li key={item.label}>
                      <Link
                        to={item.href}
                        className="text-[15px] text-zinc-100 transition hover:text-lime-400"
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="divide-y divide-zinc-800 md:hidden">
            {footerColumns.map((column, index) => (
              <div key={column.title} className="py-4">
                <button
                  onClick={() => setOpenColumn(openColumn === index ? null : index)}
                  className="flex w-full items-center justify-between text-left"
                >
                  <span className="text-sm font-semibold text-zinc-300">
                    {column.title}
                  </span>

                  <ChevronDown
                    className={`h-4 w-4 text-zinc-400 transition-transform ${
                      openColumn === index ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {openColumn === index && (
                  <ul className="mt-4 space-y-3">
                    {column.links.map((item) => (
                      <li key={item.label}>
                        <Link
                          to={item.href}
                          className="text-sm text-zinc-100 transition hover:text-lime-400"
                        >
                          {item.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </div>

          <div className="mt-14 flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
            <div className="flex flex-wrap items-center gap-5">
              <span className="text-sm text-zinc-500">
                {lang === "en" ? "Social Media" : "Rețele sociale"}
              </span>

              <a href="https://facebook.com/fryrent" className="text-white transition hover:text-lime-400">
                <Facebook className="h-5 w-5 fill-white" />
              </a>

              <a href="https://instagram.com/fryrent.md" className="text-white transition hover:text-lime-400">
                <Instagram className="h-5 w-5" />
              </a>

              <a href="https://tiktok.com/fryrent" className="text-white transition hover:text-lime-400">
                <FaTiktok className="h-5 w-5" />
              </a>

              <a href="#" className="text-white transition hover:text-lime-400">
                <Linkedin className="h-5 w-5" />
              </a>

              <a href="#" className="text-white transition hover:text-lime-400">
                <span className="text-xl leading-none">𝕏</span>
              </a>

            </div>

            <div className="flex items-center gap-5">
              <span className="text-sm text-zinc-500">
                {lang === "en" ? "Mobile app" : "Aplicație mobilă"}
              </span>

              <button
                type="button"
                onClick={() => setAppPopupOpen(true)}
                className="text-white transition hover:text-lime-400"
                aria-label="App Store"
              >
                <AppStoreIcon />
              </button>

              <button
                type="button"
                onClick={() => setAppPopupOpen(true)}
                className="text-white transition hover:text-lime-400"
                aria-label="Google Play"
              >
                <GooglePlayIcon />
              </button>
            </div>
          </div>

          <div className="mt-8 flex flex-col gap-5 border-t border-zinc-700 pt-6 lg:flex-row lg:items-center">
            <p className="text-sm text-lime-500">
              © 2026 FRYRENT Marketplace
            </p>

            <div className="flex flex-wrap gap-x-7 gap-y-3 text-sm">
              {bottomLinks.map((item) => (
                <Link
                  key={item.label}
                  to={item.href}
                  className="text-zinc-100 transition hover:text-lime-400"
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </footer>

      <div
        className={`fixed inset-0 z-[999] flex items-center justify-center px-4 transition duration-300 ${
          appPopupOpen
            ? "pointer-events-auto bg-black/60 opacity-100 backdrop-blur-sm"
            : "pointer-events-none bg-black/0 opacity-0"
        }`}
        onClick={() => setAppPopupOpen(false)}
      >
        <div
          className={`relative w-full max-w-[420px] rounded-[32px] border border-white/10 bg-[#181818] p-7 text-center text-white shadow-2xl transition duration-300 ${
            appPopupOpen
              ? "translate-y-0 scale-100 opacity-100"
              : "translate-y-4 scale-95 opacity-0"
          }`}
          onClick={(e) => e.stopPropagation()}
        >
          <button
            type="button"
            onClick={() => setAppPopupOpen(false)}
            className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-lime-400 hover:text-black"
            aria-label={lang === "en" ? "Close popup" : "Închide popup"}
          >
            <X className="h-4 w-4" />
          </button>

          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-lime-400 text-black">
            <Smartphone className="h-8 w-8" />
          </div>

          <h3 className="mt-6 font-display text-2xl font-black">
            {lang === "en"
              ? "The mobile app is coming soon"
              : "Aplicația mobilă va fi lansată în curând"}
          </h3>

          <p className="mt-3 text-sm leading-relaxed text-zinc-400">
            {lang === "en"
              ? "We are working on the mobile version. Soon you will be able to use the platform directly from the App Store and Google Play."
              : "Lucrăm la versiunea pentru mobil. În curând vei putea folosi platforma direct din App Store și Google Play."}
          </p>

          <div className="mt-6 flex items-center justify-center gap-3">
            <div className="flex items-center gap-2 rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-zinc-300">
              <AppStoreIcon className="h-5 w-5" />
              <span className="text-sm font-semibold">App Store</span>
            </div>

            <div className="flex items-center gap-2 rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-zinc-300">
              <GooglePlayIcon className="h-5 w-5" />
              <span className="text-sm font-semibold">Google Play</span>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}