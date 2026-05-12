import { useEffect } from "react";
import api from "../lib/api";

const VISITOR_KEY = "fryrent_vid";

function visitorId() {
  let v = localStorage.getItem(VISITOR_KEY);
  if (!v) {
    v = Math.random().toString(36).slice(2) + Date.now().toString(36);
    localStorage.setItem(VISITOR_KEY, v);
  }
  return v;
}

/** Tracks a page view (company or car). Use as hook in components. */
export function useTrack(type, targetId) {
  useEffect(() => {
    if (!type || !targetId) return;
    const key = `fryrent_seen_${type}_${targetId}`;
    const last = parseInt(sessionStorage.getItem(key) || "0", 10);
    const now = Date.now();
    // Throttle: 1 view per type+target per 5 min per session
    if (now - last < 5 * 60 * 1000) return;
    sessionStorage.setItem(key, String(now));
    api.post("/track", { type, target_id: targetId, visitor_id: visitorId() }).catch(() => {});
  }, [type, targetId]);
}
