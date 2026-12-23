import "server-only";

import { cookies } from "next/headers";
import { cache } from "react";
import { apiFetch } from "./api";
import type { Subscription } from "./types";

export const SUBSCRIPTION_COOKIE = "vd-subscription-token";

/**
 * Whether the current visitor has an active subscription. Verified against the
 * API (not just the cookie) and deduplicated per request.
 */
export const isSubscribed = cache(async (): Promise<boolean> => {
  const token = (await cookies()).get(SUBSCRIPTION_COOKIE)?.value;
  if (!token) {
    return false;
  }

  const res = await apiFetch("/subscription", {
    headers: { "x-subscription-token": token },
    cache: "no-store",
  });
  if (!res.ok) {
    return false;
  }
  const body = (await res.json()) as { data: Subscription };
  return body.data.status === "active";
});
