import { useEffect, useState } from "react";
import { Star, MessageSquarePlus, Trash2 } from "lucide-react";
import api, { formatApiError } from "../lib/api";
import { useAuth } from "../context/AuthContext";
import { useI18n } from "../context/I18nContext";
import { Button } from "./ui/button";
import { Textarea } from "./ui/textarea";
import { toast } from "sonner";
import { Link } from "react-router-dom";

function Stars({ value, size = 4 }) {
  return (
    <div className="flex">
      {[1, 2, 3, 4, 5].map((i) => (
        <Star
          key={i}
          className={`h-${size} w-${size} ${
            i <= value ? "fill-lime-400 text-lime-400" : "text-zinc-300"
          }`}
        />
      ))}
    </div>
  );
}

export default function CompanyReviews({ companyId, slug }) {
  const { t, lang } = useI18n();
  const { user } = useAuth();

  const [reviews, setReviews] = useState([]);
  const [open, setOpen] = useState(false);
  const [rating, setRating] = useState(5);
  const [hover, setHover] = useState(0);
  const [comment, setComment] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const ref = slug || companyId;

  const load = () =>
    api.get(`/companies/${ref}/reviews`).then((r) => setReviews(r.data));

  useEffect(() => {
    if (ref) load();
    // eslint-disable-next-line
  }, [ref]);

  const submit = async (e) => {
    e.preventDefault();
    setSubmitting(true);

    try {
      await api.post(`/companies/${ref}/reviews`, { rating, comment });

      toast.success(
        lang === "en" ? "Review published" : "Recenzie publicată"
      );

      setOpen(false);
      setComment("");
      setRating(5);
      load();
    } catch (err) {
      toast.error(
        formatApiError(err.response?.data?.detail) ||
          (lang === "en"
            ? "Something went wrong"
            : "A apărut o eroare")
      );
    } finally {
      setSubmitting(false);
    }
  };

  const remove = async (id) => {
    if (
      !confirm(
        lang === "en"
          ? "Delete this review?"
          : "Ștergi recenzia?"
      )
    )
      return;

    try {
      await api.delete(`/reviews/${id}`);

      toast.success(lang === "en" ? "Deleted" : "Șters");

      load();
    } catch (err) {
      toast.error(
        formatApiError(err.response?.data?.detail) ||
          (lang === "en"
            ? "Something went wrong"
            : "A apărut o eroare")
      );
    }
  };

  const myReview = user && reviews.find((r) => r.user_id === user.id);

  return (
    <section className="mt-8" data-testid="reviews-section">
      <div className="mb-5 flex items-center justify-between">
        <h2 className="flex items-center gap-2 font-display text-2xl font-black">
          {t("company.reviews")}
          <span className="text-base font-normal text-zinc-400">
            ({reviews.length})
          </span>
        </h2>

        {user && user !== false ? (
          <Button
            onClick={() => {
              setOpen(!open);

              if (myReview) {
                setRating(myReview.rating);
                setComment(myReview.comment);
              }
            }}
            className="rounded-[10px] bg-lime-400 font-bold text-black hover:bg-lime-500"
            data-testid="write-review-btn"
          >
            <MessageSquarePlus className="mr-2 h-4 w-4" />
            {myReview ? t("common.edit") : t("company.writeReview")}
          </Button>
        ) : (
          <Link
            to="/login"
            className="text-[12px] font-bold text-zinc-500 hover:text-lime-500 md:text-sm"
          >
            {t("company.loginToReview")}
          </Link>
        )}
      </div>

      {open && (
        <form
          onSubmit={submit}
          className="mb-6 rounded-[10px] border-2 border-lime-400 bg-lime-50 p-5"
          data-testid="review-form"
        >
          <p className="mb-2 text-sm font-bold">{t("company.yourRating")}</p>

          <div className="mb-4 flex gap-1">
            {[1, 2, 3, 4, 5].map((i) => (
              <button
                type="button"
                key={i}
                onMouseEnter={() => setHover(i)}
                onMouseLeave={() => setHover(0)}
                onClick={() => setRating(i)}
                aria-label={
                  lang === "en" ? `${i} stars` : `${i} stele`
                }
                data-testid={`star-${i}`}
              >
                <Star
                  className={`h-7 w-7 transition ${
                    i <= (hover || rating)
                      ? "fill-lime-400 text-lime-400"
                      : "text-zinc-300"
                  }`}
                />
              </button>
            ))}
          </div>

          <p className="mb-2 text-sm font-bold">{t("company.yourComment")}</p>

          <Textarea
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            rows={3}
            className="rounded-[10px] bg-white"
            placeholder={
              lang === "en"
                ? "Write your review..."
                : "Scrie recenzia ta..."
            }
            required
            minLength={3}
            data-testid="review-comment"
          />

          <div className="mt-3 flex justify-end gap-2">
            <Button
              type="button"
              variant="ghost"
              onClick={() => setOpen(false)}
              className="rounded-[10px]"
            >
              {t("common.cancel")}
            </Button>

            <Button
              type="submit"
              disabled={submitting}
              className="rounded-[10px] bg-black text-white hover:bg-zinc-800"
              data-testid="submit-review-btn"
            >
              {submitting
                ? lang === "en"
                  ? "Publishing..."
                  : "Se publică..."
                : t("company.submitReview")}
            </Button>
          </div>
        </form>
      )}

      {reviews.length === 0 ? (
        <div className="rounded-[10px] border border-dashed border-zinc-300 bg-white p-12 text-center text-zinc-500">
          {t("company.noReviews")}
        </div>
      ) : (
        <div className="space-y-4">
          {reviews.map((r) => (
            <div
              key={r.id}
              className="rounded-[10px] border border-black/5 bg-white p-5"
              data-testid={`review-${r.id}`}
            >
              <div className="flex items-start gap-3">
                <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center overflow-hidden rounded-full bg-lime-400 font-display text-sm font-black text-black">
                  {r.user?.avatar_url ? (
                    <img
                      src={r.user.avatar_url}
                      alt={r.user?.name || ""}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    r.user?.name?.charAt(0) || "U"
                  )}
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <p className="font-bold">
                      {r.user?.name ||
                        (lang === "en" ? "User" : "Utilizator")}
                    </p>

                    {user &&
                      (user.id === r.user_id || user.role === "admin") && (
                        <button
                          onClick={() => remove(r.id)}
                          aria-label={
                            lang === "en"
                              ? "Delete review"
                              : "Șterge recenzia"
                          }
                          className="text-zinc-400 hover:text-red-500"
                          data-testid={`delete-review-${r.id}`}
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      )}
                  </div>

                  <div className="mt-1">
                    <Stars value={r.rating} />
                  </div>

                  <p className="mt-2 text-sm leading-relaxed text-zinc-700">
                    {r.comment}
                  </p>

                  <p className="mt-1 text-xs text-zinc-400">
                    {new Date(r.created_at).toLocaleDateString(
                      lang === "en" ? "en-US" : "ro-RO"
                    )}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}