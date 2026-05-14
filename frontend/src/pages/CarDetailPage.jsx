import { useEffect, useMemo, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Thumbs, Keyboard } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import api, { formatApiError } from "../lib/api";
import {
  Calendar as CalIcon,
  MapPin,
  Users,
  Settings2,
  Fuel,
  CheckCircle,
  ShieldCheck,
  ArrowRight,
  Clock3,
  Car,
  ChevronLeft,
  X,
  Maximize2,
} from "lucide-react";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Textarea } from "../components/ui/textarea";
import { toast } from "sonner";
import { useAuth } from "../context/AuthContext";
import { useTrack } from "../lib/track";
import { useSEO, breadcrumbLd, carProductLd, vehicleLd } from "../lib/seo";
import { useI18n } from "../context/I18nContext";

const FUEL = {
  petrol: { ro: "Benzină", en: "Petrol" },
  diesel: { ro: "Diesel", en: "Diesel" },
  hybrid: { ro: "Hibrid", en: "Hybrid" },
  electric: { ro: "Electric", en: "Electric" },
};

export default function CarDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const { lang } = useI18n();

  const l = lang === "en" ? "en" : "ro";

  const [car, setCar] = useState(null);
  const [loading, setLoading] = useState(true);
  const [thumbs, setThumbs] = useState(null);

  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [activeImage, setActiveImage] = useState(0);

  const [success, setSuccess] = useState(null);
  const [successPopupOpen, setSuccessPopupOpen] = useState(false);

  const tomorrow10 = useMemo(() => {
    const d = new Date();
    d.setDate(d.getDate() + 1);
    d.setHours(10, 0, 0, 0);
    return d;
  }, []);

  const dayAfter10 = useMemo(() => {
    const d = new Date();
    d.setDate(d.getDate() + 2);
    d.setHours(10, 0, 0, 0);
    return d;
  }, []);

  const [startDate, setStartDate] = useState(tomorrow10);
  const [endDate, setEndDate] = useState(dayAfter10);
  const [pickupId, setPickupId] = useState("");
  const [returnId, setReturnId] = useState("");
  const [insuranceId, setInsuranceId] = useState("");

  const formatTimeForApi = (date) => {
  const d = new Date(date);
  return `${String(d.getHours()).padStart(2, "0")}:${String(
    d.getMinutes()
  ).padStart(2, "0")}`;
};

  const [form, setForm] = useState({
    full_name: user?.name || "",
    phone: user?.phone || "",
    email: user?.email || "",
    notes: "",
  });

  const [submitting, setSubmitting] = useState(false);
  const [quote, setQuote] = useState(null);

  useEffect(() => {
    setLoading(true);

    api
      .get(`/cars/${id}`)
      .then((r) => {
        setCar(r.data);

        const locs = r.data.company?.pickup_locations || [];
        const ins = r.data.company?.insurance_options || [];

        if (locs.length) {
          setPickupId(locs[0].id);
          setReturnId(locs[0].id);
        }

        if (ins.length) {
          setInsuranceId(ins[0].id);
        }
      })
      .catch(() => setCar(null))
      .finally(() => setLoading(false));
  }, [id]);

  useTrack("car", car?.id);

  const carName = car ? `${car.brand} ${car.model} ${car.year}` : "";
  const carImage = car?.images?.[0];
  const carUrl = car ? `/cars/${car.slug || car.id}` : "/cars";

  useSEO({
    title: car
      ? lang === "en"
        ? `${carName} for rent in Moldova from ${car.price_per_day}€/day`
        : `${carName} de închiriat în Moldova de la ${car.price_per_day}€/zi`
      : lang === "en"
      ? "Car"
      : "Mașină",
    description: car
      ? lang === "en"
        ? `Rent ${carName} (${car.transmission}, ${car.fuel}, ${car.seats} seats) from ${
            car.company?.name || "verified companies"
          }. Price from ${car.price_per_day}€/day. Fast online booking.`
        : `Închiriază ${carName} (${car.transmission}, ${car.fuel}, ${car.seats} locuri) de la ${
            car.company?.name || "companii verificate"
          }. Preț de la ${car.price_per_day}€/zi. Rezervare online rapidă.`
      : lang === "en"
      ? "Car details"
      : "Detalii mașină",
    keywords: car
      ? lang === "en"
        ? `${car.brand} ${car.model} rent, rent ${car.brand} Moldova, rent ${car.brand} ${car.model} Chisinau`
        : `${car.brand} ${car.model} chirie, închiriere ${car.brand} Moldova, rent ${car.brand} ${car.model} Chișinău`
      : undefined,
    path: carUrl,
    image: carImage,
    ogType: "product",
    noindex: !car,
    lang,
    jsonLd: car
      ? [
          breadcrumbLd([
            { name: lang === "en" ? "Home" : "Acasă", url: "/" },
            { name: lang === "en" ? "Cars" : "Mașini", url: "/cars" },
            { name: carName, url: carUrl },
          ]),
          carProductLd({
            name: carName,
            description: car.description,
            image: car.images,
            brand: car.brand,
            model: car.model,
            year: car.year,
            pricePerDay: car.price_per_day,
            url: carUrl,
          }),
          vehicleLd({
            name: carName,
            description: car.description,
            image: car.images,
            brand: car.brand,
            model: car.model,
            year: car.year,
            fuelType: car.fuel,
            vehicleTransmission: car.transmission,
            seatingCapacity: car.seats,
            bodyType: car.body_type,
            url: carUrl,
            pricePerDay: car.price_per_day,
          }),
        ]
      : undefined,
  });

  useEffect(() => {
    if (user) {
      setForm((f) => ({
        ...f,
        full_name: user.name || f.full_name,
        email: user.email || f.email,
        phone: user.phone || f.phone,
      }));
    }
  }, [user]);

  useEffect(() => {
    if (lightboxOpen || successPopupOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }

    return () => {
      document.body.style.overflow = "";
    };
  }, [lightboxOpen, successPopupOpen]);

  useEffect(() => {
    if (!id || !startDate || !endDate) return;
    if (endDate <= startDate) return;

    const ctrl = new AbortController();

    const t = setTimeout(() => {
      api
        .post(`/cars/${id}/quote`, null, {
          params: {
  start_date: startDate.toISOString().slice(0, 10),
  end_date: endDate.toISOString().slice(0, 10),
  pickup_time: formatTimeForApi(startDate),
  return_time: formatTimeForApi(endDate),
  pickup_location_id: pickupId || undefined,
  return_location_id: returnId || undefined,
  insurance_id: insuranceId || undefined,
},
          signal: ctrl.signal,
        })
        .then((r) => setQuote(r.data))
        .catch(() => setQuote(null));
    }, 200);

    return () => {
      clearTimeout(t);
      ctrl.abort();
    };
  }, [id, startDate, endDate, pickupId, returnId, insuranceId]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);

    try {
      const { data } = await api.post("/bookings", {
  ...form,
  car_id: id,
  start_date: startDate.toISOString().slice(0, 10),
  end_date: endDate.toISOString().slice(0, 10),
  pickup_time: formatTimeForApi(startDate),
  return_time: formatTimeForApi(endDate),
  pickup_location_id: pickupId || null,
  return_location_id: returnId || null,
  insurance_id: insuranceId || null,
});

      setSuccess(data);
      setSuccessPopupOpen(true);

      toast.success(
        lang === "en" ? "Booking created!" : "Rezervare creată!"
      );
    } catch (err) {
      toast.error(
        formatApiError(err.response?.data?.detail) ||
          (lang === "en" ? "Something went wrong" : "A apărut o eroare")
      );
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-zinc-50 px-4 py-20 text-center text-zinc-500">
        {lang === "en" ? "Loading..." : "Se încarcă..."}
      </div>
    );
  }

  if (!car) {
    return (
      <div className="min-h-screen bg-zinc-50 px-4 py-20 text-center">
        <h1 className="font-display text-2xl font-black">
          {lang === "en" ? "Car not found" : "Mașină negăsită"}
        </h1>
        <Link to="/cars" className="mt-3 inline-block text-lime-500 underline">
          {lang === "en" ? "Back" : "Înapoi"}
        </Link>
      </div>
    );
  }

  const images =
    car.images && car.images.length
      ? car.images
      : ["https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=1200"];

  const locations = car.company?.pickup_locations || [];
  const insurances = car.company?.insurance_options || [];

  return (
    <div className="min-h-screen bg-zinc-50" data-testid="car-detail-page">
      <div className="mx-auto max-w-[1500px] px-2 pb-10 pt-5 md:px-10 lg:px-20">
        <div className="mb-4 flex items-center justify-between sm:mb-5">
          <Link
            to="/cars"
            className="inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-2 text-xs font-bold text-zinc-600 shadow-sm transition hover:text-black sm:px-4 sm:text-sm"
          >
            <ChevronLeft className="h-4 w-4" />
            {lang === "en" ? "Back" : "Înapoi"}
          </Link>

          {car.company && (
            <Link
              to={`/companies/${car.company.slug || car.company.id}`}
              className="flex h-11 w-[90px] shrink-0 items-center justify-center overflow-hidden rounded-[14px] border border-black/5 bg-white px-3 shadow-sm transition hover:border-lime-400 sm:h-12 sm:w-[120px]"
            >
              {car.company.logo_url ? (
                <img
                  src={car.company.logo_url}
                  alt={car.company.name}
                  className="max-h-full w-full object-contain"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center bg-lime-400">
                  <Car className="h-5 w-5 text-black" />
                </div>
              )}
            </Link>
          )}
        </div>

        <div className="grid gap-5 lg:grid-cols-[1.45fr_0.95fr] lg:gap-8">
          <div className="min-w-0">
            <div className="overflow-hidden rounded-[20px] border border-black/5 bg-white shadow-sm transition hover:border-lime-400 sm:rounded-[28px]">
              <Swiper
                modules={[Navigation, Pagination, Thumbs]}
                navigation
                pagination={{ clickable: true }}
                thumbs={{ swiper: thumbs && !thumbs.destroyed ? thumbs : null }}
                className="car-gallery-swiper overflow-hidden rounded-[16px] bg-zinc-100 sm:rounded-[22px]"
              >
                {images.map((src, i) => (
                  <SwiperSlide key={i}>
                    <button
                      type="button"
                      onClick={() => {
                        setActiveImage(i);
                        setLightboxOpen(true);
                      }}
                      className="group relative block w-full cursor-zoom-in"
                    >
                      <div className="aspect-[4/3] w-full md:aspect-[16/10]">
                        <img
                          src={src}
                          alt={`${car.brand} ${car.model}`}
                          className="h-full w-full object-cover"
                        />
                      </div>

                      <div className="absolute right-3 top-3 flex h-10 w-10 items-center justify-center rounded-full bg-black/45 text-white opacity-100 backdrop-blur-md transition group-hover:bg-lime-400 group-hover:text-black md:opacity-0 md:group-hover:opacity-100">
                        <Maximize2 className="h-4 w-4" />
                      </div>
                    </button>
                  </SwiperSlide>
                ))}
              </Swiper>
            </div>

            {images.length > 1 && (
              <Swiper
                modules={[Thumbs]}
                onSwiper={setThumbs}
                watchSlidesProgress
                slidesPerView={3.4}
                spaceBetween={8}
                breakpoints={{
                  640: {
                    slidesPerView: 4,
                    spaceBetween: 12,
                  },
                }}
                className="mt-3"
              >
                {images.map((src, i) => (
                  <SwiperSlide key={i} className="cursor-pointer">
                    <button
                      type="button"
                      onClick={() => {
                        setActiveImage(i);
                        setLightboxOpen(true);
                      }}
                      className="block w-full"
                    >
                      <div className="aspect-[4/3] overflow-hidden rounded-[12px] border-2 border-transparent transition hover:border-lime-400 sm:rounded-[16px]">
                        <img
                          src={src}
                          alt=""
                          className="h-full w-full object-cover"
                        />
                      </div>
                    </button>
                  </SwiperSlide>
                ))}
              </Swiper>
            )}

            <div className="mt-5 rounded-[22px] border border-black/5 bg-white p-4 shadow-sm sm:mt-8 sm:rounded-[28px] sm:p-5 md:p-7">
              <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
                <div className="min-w-0">
                  <h1
                    className="mt-3 font-display text-2xl font-black leading-tight sm:text-3xl md:text-5xl"
                    data-testid="car-title"
                  >
                    {car.brand} {car.model}
                  </h1>

                  <p className="mt-2 text-sm text-zinc-500 sm:text-base">
                    {car.year} · {car.body_type}
                  </p>
                </div>

                <div className="inline-flex w-fit items-end gap-2 rounded-[20px] bg-black px-5 py-3 text-white sm:px-5 sm:py-4">
                  <div className="font-display text-3xl font-black leading-none text-lime-400 sm:text-4xl">
                    €{car.price_per_day}
                  </div>

                  <div className="pb-1 text-sm font-bold text-zinc-400 sm:text-base">
                    {lang === "en" ? "/ day" : "/ zi"}
                  </div>
                </div>
              </div>

              <div className="mt-5 grid grid-cols-2 gap-2.5 sm:mt-6 sm:grid-cols-4 sm:gap-3">
                <SpecCard
                  icon={Users}
                  label={lang === "en" ? "Seats" : "Locuri"}
                  value={car.seats}
                />
                <SpecCard
                  icon={Settings2}
                  label={lang === "en" ? "Transmission" : "Transmisie"}
                  value={
                    car.transmission === "automatic"
                      ? lang === "en"
                        ? "Automatic"
                        : "Automat"
                      : "Manual"
                  }
                />
                <SpecCard
                  icon={Fuel}
                  label={lang === "en" ? "Fuel" : "Combustibil"}
                  value={FUEL[car.fuel]?.[l] || car.fuel}
                />
                <SpecCard
                  icon={CalIcon}
                  label={lang === "en" ? "Year" : "An"}
                  value={car.year}
                />
              </div>

              <div className="mt-5 rounded-[18px] bg-zinc-50 p-4 sm:mt-7 sm:rounded-[22px] sm:p-5">
                <h2 className="font-display text-lg font-black sm:text-xl">
                  {lang === "en" ? "Description" : "Descriere"}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-zinc-700">
                  {car.description}
                </p>
              </div>
            </div>

            <PricingTable car={car} activeTier={quote?.tier} lang={lang} />

            {car.company && (
              <Link
                to={`/companies/${car.company.slug || car.company.id}`}
                className="mt-5 flex items-center gap-3 rounded-[20px] border border-black/5 bg-white p-4 shadow-sm transition hover:-translate-y-0.5 hover:border-lime-400 hover:shadow-md sm:mt-6 sm:gap-4 sm:rounded-[22px] sm:p-5"
                data-testid="car-company-link"
              >
                <div className="flex h-12 w-[90px] shrink-0 items-center justify-center overflow-hidden rounded-[14px] bg-zinc-100 px-2 sm:h-14 sm:w-[120px] sm:rounded-[16px]">
                  {car.company.logo_url ? (
                    <img
                      src={car.company.logo_url}
                      alt=""
                      className="max-h-full w-full object-contain"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center bg-lime-400">
                      <Car className="h-6 w-6 text-black" />
                    </div>
                  )}
                </div>

                <div className="min-w-0 flex-1">
                  <p className="text-[10px] font-bold uppercase tracking-wider text-zinc-400 sm:text-xs">
                    {lang === "en" ? "Operated by" : "Operat de"}
                  </p>
                  <p className="truncate font-display font-black">
                    {car.company.name}
                  </p>
                  <p className="mt-0.5 flex items-center gap-1 text-xs text-zinc-500">
                    <MapPin className="h-3 w-3" /> {car.company.city}
                  </p>
                </div>

                <ArrowRight className="h-5 w-5 shrink-0 text-zinc-400" />
              </Link>
            )}
          </div>

          <div className="lg:sticky lg:top-28 lg:self-start">
            <div
              className="overflow-hidden rounded-[22px] border border-black/5 bg-white shadow-lg sm:rounded-[28px] sm:shadow-xl"
              data-testid="booking-card"
            >
              <div className="bg-black p-4 text-white sm:p-6">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[14px] bg-lime-400 sm:h-12 sm:w-12">
                    <CalIcon className="h-5 w-5 text-black sm:h-6 sm:w-6" />
                  </div>

                  <div>
                    <h2 className="font-display text-xl font-black sm:text-2xl">
                      {lang === "en" ? "Book this car" : "Rezervă mașina"}
                    </h2>
                    <p className="mt-1 text-xs leading-relaxed text-zinc-400 sm:text-sm">
                      {lang === "en"
                        ? "The company will contact you for confirmation."
                        : "Compania te va contacta pentru confirmare."}
                    </p>
                  </div>
                </div>
              </div>

              <div className="p-4 sm:p-5 md:p-6">
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <StableDateTimeField
                      label={lang === "en" ? "Pickup date" : "Data preluare"}
                      value={startDate}
                      onChange={setStartDate}
                      minDate={new Date()}
                      testid="booking-start-date"
                    />

                    <StableDateTimeField
                      label={lang === "en" ? "Return date" : "Data retur"}
                      value={endDate}
                      onChange={setEndDate}
                      minDate={startDate}
                      testid="booking-end-date"
                    />
                  </div>

                  {locations.length > 0 && (
                    <>
                      <LocationSelect
                        label={lang === "en" ? "Pickup location" : "Loc preluare"}
                        value={pickupId}
                        onChange={setPickupId}
                        options={locations}
                        testid="pickup-select"
                      />

                      <LocationSelect
                        label={lang === "en" ? "Return location" : "Loc retur"}
                        value={returnId}
                        onChange={setReturnId}
                        options={locations}
                        testid="return-select"
                      />
                    </>
                  )}

                  {insurances.length > 0 && (
                    <InsuranceSelect
                      lang={lang}
                      value={insuranceId}
                      onChange={setInsuranceId}
                      options={insurances}
                      testid="insurance-select"
                    />
                  )}

                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <FormInput
                      label={lang === "en" ? "Full name" : "Nume complet"}
                      value={form.full_name}
                      onChange={(value) =>
                        setForm({ ...form, full_name: value })
                      }
                      required
                      testid="booking-name"
                    />

                    <FormInput
                      label={lang === "en" ? "Phone" : "Telefon"}
                      value={form.phone}
                      onChange={(value) => setForm({ ...form, phone: value })}
                      required
                      testid="booking-phone"
                    />
                  </div>

                  <FormInput
                    label="Email"
                    type="email"
                    value={form.email}
                    onChange={(value) => setForm({ ...form, email: value })}
                    required
                    testid="booking-email"
                  />

                  <div>
                    <Label className="mb-2 block text-xs font-black uppercase tracking-wider text-zinc-500">
                      {lang === "en" ? "Optional notes" : "Note opțional"}
                    </Label>
                    <Textarea
                      value={form.notes}
                      onChange={(e) =>
                        setForm({ ...form, notes: e.target.value })
                      }
                      className="min-h-[88px] rounded-[14px] border-zinc-200 bg-zinc-50 text-sm focus-visible:ring-lime-100"
                      rows={2}
                      data-testid="booking-notes"
                    />
                  </div>

                  <PriceBreakdown quote={quote} lang={lang} />

                  <Button
                    type="submit"
                    disabled={submitting || !quote}
                    className="h-13 w-full rounded-[14px] bg-lime-400 text-sm font-black text-black hover:bg-lime-500 sm:h-14 sm:text-base"
                    data-testid="booking-submit-btn"
                  >
                    {submitting
                      ? lang === "en"
                        ? "Sending..."
                        : "Se trimite..."
                      : lang === "en"
                      ? "Confirm booking"
                      : "Confirmă rezervarea"}
                  </Button>

                  <p className="text-center text-xs text-zinc-500">
                    {lang === "en"
                      ? "No online payment. The company contacts you directly."
                      : "Fără plată online. Compania te contactează direct."}
                  </p>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>

      {successPopupOpen && success && (
        <div
          className={`fixed inset-0 z-[99999] flex items-center justify-center px-4 transition duration-300 ${
            successPopupOpen
              ? "pointer-events-auto bg-black/60 opacity-100 backdrop-blur-sm"
              : "pointer-events-none bg-black/0 opacity-0"
          }`}
          onClick={() => setSuccessPopupOpen(false)}
        >
          <div
            className={`relative w-full max-w-[460px] rounded-[30px] bg-white p-6 text-center shadow-2xl transition duration-300 md:p-8 ${
              successPopupOpen
                ? "translate-y-0 scale-100 opacity-100"
                : "translate-y-4 scale-95 opacity-0"
            }`}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSuccessPopupOpen(false)}
              className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-zinc-100 text-black transition hover:bg-black hover:text-white"
              aria-label={lang === "en" ? "Close popup" : "Închide popup-ul"}
            >
              <X className="h-5 w-5" />
            </button>

            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-[22px] bg-lime-400 text-black shadow-lg">
              <CheckCircle className="h-9 w-9" />
            </div>

            <h3 className="mt-6 font-display text-3xl font-black text-black">
              {lang === "en" ? "Booking created!" : "Rezervare creată!"}
            </h3>

            <p className="mt-3 text-sm leading-relaxed text-zinc-600">
              {lang === "en"
                ? "Your request has been sent successfully. The company will contact you shortly for final confirmation."
                : "Cererea ta a fost trimisă cu succes. Compania te va contacta în scurt timp pentru confirmarea finală."}
            </p>

            <div className="mt-5 rounded-[22px] bg-zinc-50 p-5">
              <p className="text-[11px] font-black uppercase tracking-[0.2em] text-zinc-400">
                {lang === "en" ? "Booking total" : "Total rezervare"}
              </p>

              <p className="mt-2 font-mono-custom text-4xl font-black text-black">
                €{success.total_price?.toFixed?.(0) ?? success.total_price}
              </p>
            </div>

            <div className="mt-6 grid gap-3">
              <Button
                asChild
                className="h-12 rounded-[14px] bg-black font-black text-white hover:bg-lime-400 hover:text-black"
              >
                <Link to="/">
                  {lang === "en" ? "Homepage" : "Pagina principală"}
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>

              <Button
                asChild
                variant="outline"
                className="h-12 rounded-[14px] border-2 border-black font-black hover:bg-black hover:text-white"
              >
                <Link to="/cars">
                  {lang === "en" ? "Other cars" : "Alte mașini"}
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      )}

      {lightboxOpen && (
        <div className="fixed inset-0 z-[99999] bg-black/95 backdrop-blur-sm">
          <button
            type="button"
            onClick={() => setLightboxOpen(false)}
            className="absolute right-3 top-3 z-50 flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white backdrop-blur-md transition hover:bg-lime-400 hover:text-black sm:right-5 sm:top-5"
            aria-label={lang === "en" ? "Close gallery" : "Închide galeria"}
          >
            <X className="h-5 w-5" />
          </button>

          <div className="absolute left-3 top-3 z-50 rounded-full bg-white/10 px-4 py-2 text-xs font-bold text-white backdrop-blur-md sm:left-5 sm:top-5">
            {car.brand} {car.model}
          </div>

          <div className="flex h-full items-center justify-center px-2 sm:px-8">
            <Swiper
              modules={[Navigation, Pagination, Keyboard]}
              navigation
              pagination={{ clickable: true }}
              keyboard={{ enabled: true }}
              initialSlide={activeImage}
              className="lightbox-swiper h-full w-full max-w-[1500px]"
            >
              {images.map((src, i) => (
                <SwiperSlide key={i}>
                  <div className="flex h-full items-center justify-center">
                    <img
                      src={src}
                      alt=""
                      className="max-h-[88vh] w-auto max-w-full object-contain sm:max-h-[92vh]"
                    />
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
        </div>
      )}
    </div>
  );
}

function StableDateTimeField({ label, value, onChange, minDate, testid }) {
  const pad = (n) => String(n).padStart(2, "0");

  const formatDate = (date) => {
    if (!date) return "";
    const d = new Date(date);
    return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  };

  const formatTime = (date) => {
    if (!date) return "";
    const d = new Date(date);
    return `${pad(d.getHours())}:${pad(d.getMinutes())}`;
  };

  const updateDate = (newDate) => {
    const current = new Date(value);
    const selected = new Date(newDate);

    if (Number.isNaN(selected.getTime())) return;

    selected.setHours(current.getHours());
    selected.setMinutes(current.getMinutes());
    selected.setSeconds(0);
    selected.setMilliseconds(0);

    onChange(selected);
  };

  const updateTime = (newTime) => {
    const current = new Date(value);
    const [hours, minutes] = newTime.split(":");

    current.setHours(Number(hours));
    current.setMinutes(Number(minutes));
    current.setSeconds(0);
    current.setMilliseconds(0);

    onChange(current);
  };

  return (
    <div className="min-w-0 overflow-hidden">
      <Label className="mb-2 block text-[11px] font-black uppercase tracking-wider text-zinc-500 sm:text-xs">
        {label}
      </Label>

      <div className="w-full overflow-hidden rounded-[16px] border border-zinc-200 bg-zinc-50 p-2 transition focus-within:border-lime-400 focus-within:bg-white focus-within:ring-2 focus-within:ring-lime-100">
        <div className="grid min-w-0 grid-cols-[1.25fr_0.9fr] gap-2">
          <div className="relative min-w-0 overflow-hidden">
            <CalIcon className="pointer-events-none absolute left-3 top-1/2 z-10 h-4 w-4 -translate-y-1/2 text-zinc-400 sm:left-2.5 sm:h-3.5 sm:w-3.5" />
            <input
              type="date"
              value={formatDate(value)}
              min={formatDate(minDate)}
              onChange={(e) => updateDate(e.target.value)}
              data-testid={`${testid}-date`}
              className="block h-11 w-full max-w-full appearance-none rounded-[12px] border border-zinc-200 bg-white pl-10 pr-3 text-center text-sm font-bold text-zinc-900 outline-none transition focus:border-lime-400 sm:h-10 sm:pl-8 sm:text-[11px]"
            />
          </div>

          <div className="relative min-w-0 overflow-hidden">
            <Clock3 className="pointer-events-none absolute left-3 top-1/2 z-10 h-4 w-4 -translate-y-1/2 text-zinc-400 sm:left-2.5 sm:h-3.5 sm:w-3.5" />
            <input
              type="time"
              value={formatTime(value)}
              onChange={(e) => updateTime(e.target.value)}
              data-testid={`${testid}-time`}
              className="block h-11 w-full max-w-full appearance-none rounded-[12px] border border-zinc-200 bg-white pl-10 pr-3 text-center text-sm font-bold text-zinc-900 outline-none transition focus:border-lime-400 sm:h-10 sm:pl-8 sm:text-[11px]"
            />
          </div>
        </div>
      </div>
    </div>
  );
}

function FormInput({
  label,
  value,
  onChange,
  type = "text",
  required = false,
  testid,
}) {
  return (
    <div>
      <Label className="mb-2 block text-xs font-black uppercase tracking-wider text-zinc-500">
        {label}
      </Label>

      <Input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        required={required}
        className="h-12 rounded-[14px] border-zinc-200 bg-zinc-50 font-semibold focus-visible:ring-lime-100"
        data-testid={testid}
      />
    </div>
  );
}

function SpecCard({ icon: Icon, label, value }) {
  return (
    <div className="rounded-[16px] border border-black/5 bg-zinc-50 p-3 sm:rounded-[18px] sm:p-4">
      <div className="flex h-9 w-9 items-center justify-center rounded-[11px] bg-lime-100 sm:h-10 sm:w-10 sm:rounded-[12px]">
        <Icon className="h-4.5 w-4.5 text-lime-600 sm:h-5 sm:w-5" />
      </div>
      <p className="mt-3 text-[10px] font-bold uppercase tracking-wider text-zinc-400 sm:text-xs">
        {label}
      </p>
      <p className="mt-1 break-words font-display text-sm font-black text-black sm:text-base">
        {value}
      </p>
    </div>
  );
}

function LocationSelect({ label, value, onChange, options, testid }) {
  return (
    <div>
      <Label className="mb-2 block text-[11px] font-black uppercase tracking-wider text-zinc-500">
        {label}
      </Label>

      <div className="grid grid-cols-1 gap-2 sm:flex sm:flex-wrap">
        {options.map((o) => (
          <label
            key={o.id}
            className={`flex cursor-pointer items-center gap-2 rounded-[12px] border px-3 py-2.5 text-xs transition sm:py-2 ${
              value === o.id
                ? "border-lime-400 bg-lime-50 text-black"
                : "border-zinc-200 bg-white text-zinc-700 hover:border-lime-300"
            }`}
            data-testid={`${testid}-${o.id}`}
          >
            <input
              type="radio"
              checked={value === o.id}
              onChange={() => onChange(o.id)}
              className="h-3.5 w-3.5 shrink-0 accent-lime-500"
            />

            <span className="font-bold sm:whitespace-nowrap">{o.name}</span>
          </label>
        ))}
      </div>
    </div>
  );
}

function InsuranceSelect({ lang, value, onChange, options, testid }) {
  return (
    <div>
      <Label className="mb-2 flex items-center gap-1 text-[11px] font-black uppercase tracking-wider text-zinc-500">
        <ShieldCheck className="h-3 w-3 text-lime-500" />
        {lang === "en" ? "Insurance" : "Asigurare"}
      </Label>

      <div className="grid grid-cols-1 gap-2 sm:flex sm:flex-wrap">
        {options.map((o) => (
          <label
            key={o.id}
            className={`flex cursor-pointer items-center gap-2 rounded-[12px] border px-3 py-2.5 text-xs transition sm:py-2 ${
              value === o.id
                ? "border-lime-400 bg-lime-50 text-black"
                : "border-zinc-200 bg-white text-zinc-700 hover:border-lime-300"
            }`}
            data-testid={`${testid}-${o.id}`}
          >
            <input
              type="radio"
              checked={value === o.id}
              onChange={() => onChange(o.id)}
              className="h-3.5 w-3.5 shrink-0 accent-lime-500"
            />

            <span className="font-bold sm:whitespace-nowrap">{o.name}</span>
          </label>
        ))}
      </div>
    </div>
  );
}

function PriceBreakdown({ quote, lang }) {
  if (!quote) {
    return (
      <div className="rounded-[16px] bg-zinc-100 p-4 text-center text-sm font-semibold text-zinc-500 sm:rounded-[18px]">
        {lang === "en"
          ? "Select dates for calculation"
          : "Selectează datele pentru calcul"}
      </div>
    );
  }

  const rentalTotal = quote.rental_total ?? quote.total;

  return (
    <div className="overflow-hidden rounded-[18px] border border-lime-200 bg-gradient-to-br from-lime-50 to-white">
      <div className="bg-lime-400 px-4 py-3">
        <p className="text-sm font-black text-black">
          {lang === "en" ? "Booking total" : "Total rezervare"}
        </p>
      </div>

      <div className="space-y-2 p-4 text-sm">
        <div className="flex justify-between gap-3 text-zinc-700">
          <span>
            {lang === "en" ? "Daily rate" : "Tarif zilnic"} ({quote.days}{" "}
            {quote.days === 1
              ? lang === "en"
                ? "day"
                : "zi"
              : lang === "en"
              ? "days"
              : "zile"}
            )
          </span>
          <span className="shrink-0 font-mono-custom font-bold">
            €{Number(quote.rate_per_day).toFixed(2)}
          </span>
        </div>

        <div className="flex justify-between gap-3 text-zinc-700">
          <span>
            {lang === "en" ? "Rental subtotal" : "Subtotal închiriere"}
          </span>
          <span className="shrink-0 font-mono-custom">
            €{Number(rentalTotal).toFixed(2)}
          </span>
        </div>

        {quote.pickup_price > 0 && (
          <div className="flex justify-between gap-3 text-zinc-700">
            <span>{lang === "en" ? "Pickup location" : "Loc preluare"}</span>
            <span className="shrink-0 font-mono-custom">
              +€{Number(quote.pickup_price).toFixed(2)}
            </span>
          </div>
        )}

        {quote.return_price > 0 && (
          <div className="flex justify-between gap-3 text-zinc-700">
            <span>{lang === "en" ? "Return location" : "Loc retur"}</span>
            <span className="shrink-0 font-mono-custom">
              +€{Number(quote.return_price).toFixed(2)}
            </span>
          </div>
        )}

        {quote.insurance_total > 0 && (
          <div className="flex justify-between gap-3 text-zinc-700">
            <span>
              {lang === "en" ? "Insurance" : "Asigurare"} ({quote.days}{" "}
              {lang === "en" ? "days" : "zile"})
            </span>
            <span className="shrink-0 font-mono-custom">
              +€{Number(quote.insurance_total).toFixed(2)}
            </span>
          </div>
        )}

        {quote.after_hours_pickup_fee > 0 && (
          <div
            className="flex justify-between gap-3 text-amber-700"
            data-testid="after-hours-pickup-row"
          >
            <span>
              {lang === "en"
                ? "After-hours pickup"
                : "Preluare în afara programului"}
            </span>
            <span className="shrink-0 font-mono-custom">
              +€{Number(quote.after_hours_pickup_fee).toFixed(2)}
            </span>
          </div>
        )}
        {quote.after_hours_return_fee > 0 && (
          <div
            className="flex justify-between gap-3 text-amber-700"
            data-testid="after-hours-return-row"
          >
            <span>
              {lang === "en"
                ? "After-hours return"
                : "Predare în afara programului"}
            </span>
            <span className="shrink-0 font-mono-custom">
              +€{Number(quote.after_hours_return_fee).toFixed(2)}
            </span>
          </div>
        )}

        <div className="mt-3 flex items-end justify-between gap-3 border-t border-lime-300 pt-3 text-base font-black">
          <span>Total</span>
          <span
            className="shrink-0 font-mono-custom text-2xl text-black"
            data-testid="price-total"
          >
            €{Number(quote.total).toFixed(2)}
          </span>
        </div>
      </div>
    </div>
  );
}

const TIERS = [
  { key: "tier_1_2", ro: "1 - 2 zile", en: "1 - 2 days" },
  { key: "tier_3_5", ro: "3 - 5 zile", en: "3 - 5 days" },
  { key: "tier_6_20", ro: "6 - 20 zile", en: "6 - 20 days" },
  { key: "tier_21_45", ro: "21 - 45 zile", en: "21 - 45 days" },
  { key: "tier_46_plus", ro: "46+ zile", en: "46+ days" },
];

function PricingTable({ car, activeTier, lang }) {
  const tiers = car.pricing_tiers || {};
  const base = car.price_per_day;
  const l = lang === "en" ? "en" : "ro";

  return (
    <div
      className="mt-5 overflow-hidden rounded-[22px] border border-black/5 bg-white shadow-sm md:mt-6 md:rounded-[28px]"
      data-testid="pricing-table"
    >
      <div className="bg-black px-4 py-4 text-white md:px-6 md:py-5">
        <h2 className="font-display text-lg font-black md:text-xl">
          {lang === "en" ? "Rates by period" : "Tarife pe perioadă"}
        </h2>
        <p className="mt-1 text-[11px] leading-relaxed text-zinc-400 md:text-xs">
          {lang === "en"
            ? "The longer you rent, the less you pay per day"
            : "Cu cât închiriezi mai mult, cu atât plătești mai puțin pe zi"}
        </p>
      </div>

      <div className="space-y-2 p-2 md:hidden">
        {TIERS.map((t) => {
          const val = tiers[t.key] ?? base;
          const isActive = activeTier === t.key;
          const discount =
            base > 0 && val < base ? Math.round((1 - val / base) * 100) : 0;

          return (
            <div
              key={t.key}
              className={`rounded-[14px] border px-3 py-2.5 ${
                isActive
                  ? "border-lime-400 bg-lime-50"
                  : "border-zinc-100 bg-zinc-50"
              }`}
              data-testid={`tier-row-${t.key}`}
            >
              <div className="flex items-center justify-between gap-2">
                <div className="min-w-0">
                  <p className="font-display text-sm font-black text-black">
                    {t[l]}
                  </p>
                  <p className="mt-0.5 text-[10px] font-bold uppercase tracking-wider text-zinc-400">
                    {lang === "en" ? "Period" : "Perioadă"}
                  </p>
                </div>

                {isActive ? (
                  <span className="shrink-0 rounded-full bg-lime-400 px-2 py-0.5 text-[9px] font-black text-black">
                    {lang === "en" ? "ACTIVE" : "ACTIV"}
                  </span>
                ) : (
                  <span className="shrink-0 rounded-full bg-white px-2 py-0.5 text-[9px] font-bold text-zinc-500">
                    {lang === "en" ? "Available" : "Disponibil"}
                  </span>
                )}
              </div>

              <div className="mt-2 flex items-center justify-between gap-2 border-t border-zinc-200 pt-2">
                <div>
                  <p className="text-[10px] font-black uppercase tracking-wider text-zinc-400">
                    {lang === "en" ? "Price / day" : "Preț / zi"}
                  </p>
                  <p className="font-mono-custom text-lg font-black text-black">
                    €{Number(val).toFixed(0)}
                    <span className="ml-1 text-[10px] font-semibold text-zinc-400">
                      {lang === "en" ? "/ day" : "/ zi"}
                    </span>
                  </p>
                </div>

                {discount > 0 ? (
                  <span className="shrink-0 rounded-full bg-lime-100 px-2 py-0.5 text-[10px] font-black text-lime-700">
                    −{discount}%
                  </span>
                ) : (
                  <span className="shrink-0 text-xs font-semibold text-zinc-400">
                    —
                  </span>
                )}
              </div>
            </div>
          );
        })}
      </div>

      <div className="hidden overflow-x-auto md:block">
        <table className="w-full border-collapse text-left">
          <thead>
            <tr className="bg-zinc-50 text-xs font-black uppercase tracking-wider text-zinc-500">
              <th className="px-4 py-3">
                {lang === "en" ? "Period" : "Perioadă"}
              </th>
              <th className="px-4 py-3">
                {lang === "en" ? "Price / day" : "Preț / zi"}
              </th>
              <th className="px-4 py-3">
                {lang === "en" ? "Discount" : "Reducere"}
              </th>
              <th className="px-4 py-3">Status</th>
            </tr>
          </thead>

          <tbody>
            {TIERS.map((t) => {
              const val = tiers[t.key] ?? base;
              const isActive = activeTier === t.key;
              const discount =
                base > 0 && val < base ? Math.round((1 - val / base) * 100) : 0;

              return (
                <tr
                  key={t.key}
                  className={`border-t border-zinc-100 text-sm transition ${
                    isActive ? "bg-lime-50" : "bg-white"
                  }`}
                  data-testid={`tier-row-${t.key}`}
                >
                  <td className="px-4 py-4 font-black text-black">
                    {t[l]}
                  </td>

                  <td className="px-4 py-4">
                    <span className="font-mono-custom text-lg font-black text-black">
                      €{Number(val).toFixed(0)}
                    </span>
                    <span className="ml-1 text-xs font-semibold text-zinc-400">
                      {lang === "en" ? "/ day" : "/ zi"}
                    </span>
                  </td>

                  <td className="px-4 py-4">
                    {discount > 0 ? (
                      <span className="rounded-full bg-lime-100 px-2.5 py-1 text-xs font-black text-lime-700">
                        −{discount}%
                      </span>
                    ) : (
                      <span className="text-xs font-semibold text-zinc-400">
                        —
                      </span>
                    )}
                  </td>

                  <td className="px-4 py-4">
                    {isActive ? (
                      <span className="rounded-full bg-lime-400 px-3 py-1 text-xs font-black text-black">
                        {lang === "en" ? "ACTIVE" : "ACTIV"}
                      </span>
                    ) : (
                      <span className="text-xs font-semibold text-zinc-400">
                        {lang === "en" ? "Available" : "Disponibil"}
                      </span>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}