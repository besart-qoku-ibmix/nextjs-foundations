"use server";

import { cookies } from "next/headers";
import { apiFetch } from "@/lib/daily/api";
import { SUBSCRIPTION_COOKIE } from "@/lib/daily/subscription";

export async function subscribe() {
  const created = await apiFetch("/subscription/create", { method: "POST" });
  const token = created.headers.get("x-subscription-token");
  if (!(created.ok && token)) {
    throw new Error("Could not create a subscription");
  }

  const activated = await apiFetch("/subscription", {
    method: "POST",
    headers: { "x-subscription-token": token },
  });
  if (!activated.ok) {
    throw new Error("Could not activate the subscription");
  }

  // Session cookie: lasts for the browser session, survives page refreshes.
  (await cookies()).set(SUBSCRIPTION_COOKIE, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
  });
}

export async function unsubscribe() {
  const cookieStore = await cookies();
  const token = cookieStore.get(SUBSCRIPTION_COOKIE)?.value;

  if (token) {
    await apiFetch("/subscription", {
      method: "DELETE",
      headers: { "x-subscription-token": token },
    });
  }
  cookieStore.delete(SUBSCRIPTION_COOKIE);
}
