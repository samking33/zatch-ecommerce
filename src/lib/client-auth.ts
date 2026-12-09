"use client";

// Client-side session. Token lives in a readable cookie so server components
// pick it up on the next request, and in localStorage for instant UI.
// ponytail: non-httpOnly cookie (same model as the mobile app's stored token).
// Upgrade to an httpOnly cookie set by a route handler if XSS surface grows.

export const TOKEN_COOKIE = "zatch_token";
const USER_KEY = "zatch_user";
const MAX_AGE = 60 * 60 * 24 * 30; // 30 days

export type SessionUser = {
  _id: string;
  username?: string;
  phone?: string;
  email?: string;
  profilePic?: { url?: string };
  [k: string]: unknown;
};

export function getToken(): string | undefined {
  if (typeof document === "undefined") return undefined;
  const m = document.cookie.match(/(?:^|;\s*)zatch_token=([^;]+)/);
  return m ? decodeURIComponent(m[1]) : undefined;
}

// The cart stores the applied coupon as an id only, but checkout needs the code,
// so the cart page remembers it here.
const COUPON_KEY = "zatch_coupon";
export function getAppliedCoupon(): string | undefined {
  try { return localStorage.getItem(COUPON_KEY) ?? undefined; } catch { return undefined; }
}
export function setAppliedCoupon(code: string | undefined) {
  try { if (code) localStorage.setItem(COUPON_KEY, code); else localStorage.removeItem(COUPON_KEY); } catch { /* storage blocked */ }
}

export const USERNAME_MAX = 15;

/** Where to go after signing in. Like the app, someone with no shopping preferences picks categories first.
 *  Shoppers go to the home page (landing on Account left them with no way back, QA BUG-03). */
export function afterSignIn(user: SessionUser): string {
  const home = isSellerStatus(user.sellerStatus) ? "/seller/dashboard" : "/";
  const picked = (user.shoppingPreferences as { categories?: string[] } | undefined)?.categories?.length;
  return picked ? home : `/account/preferences?welcome=1&next=${encodeURIComponent(home)}`;
}

/** Approved sellers are "approved" or "active"; everyone else is a buyer or an applicant. */
export const isSellerStatus = (s: unknown) => ["approved", "active"].includes(String(s ?? "").toLowerCase());

// Earlier versions stored the refresh token here (no route uses it yet); cleared whenever the user is stored.
const REFRESH_KEY = "zatch_refresh";

// The login response also carries seller KYC document links and GSTIN; only what the UI reads is kept.
const STORED_USER_FIELDS = [
  "_id", "username", "phone", "countryCode", "email", "isEmailVerified",
  "gender", "profilePic", "sellerStatus", "shoppingPreferences",
];

function storeUser(user: SessionUser): SessionUser {
  const kept = Object.fromEntries(STORED_USER_FIELDS.filter((k) => k in user).map((k) => [k, user[k]])) as SessionUser;
  localStorage.setItem(USER_KEY, JSON.stringify(kept));
  localStorage.removeItem(REFRESH_KEY);
  return kept;
}

export function getUser(): SessionUser | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = localStorage.getItem(USER_KEY);
    if (!raw) return null;
    const user = JSON.parse(raw) as SessionUser;
    // Sessions stored before the whitelist still hold the full login response; trim them on first read.
    return Object.keys(user).every((k) => STORED_USER_FIELDS.includes(k)) ? user : storeUser(user);
  } catch {
    return null;
  }
}

// Add Secure on HTTPS so the token is never sent over plain HTTP.
const SECURE = typeof location !== "undefined" && location.protocol === "https:" ? "; secure" : "";

function setSession(token: string, user: SessionUser) {
  document.cookie = `${TOKEN_COOKIE}=${encodeURIComponent(token)}; path=/; max-age=${MAX_AGE}; samesite=lax${SECURE}`;
  storeUser(user);
}

/** Access tokens last 7 days. Returns true when the stored one has expired. */
export function isTokenExpired(): boolean {
  const t = getToken();
  if (!t) return false;
  try {
    const p = JSON.parse(atob(t.split(".")[1].replace(/-/g, "+").replace(/_/g, "/")));
    return typeof p.exp === "number" && p.exp * 1000 < Date.now();
  } catch {
    return false;
  }
}

export function clearSession() {
  document.cookie = `${TOKEN_COOKIE}=; path=/; max-age=0; samesite=lax${SECURE}`;
  localStorage.removeItem(USER_KEY);
  localStorage.removeItem(REFRESH_KEY);
}

async function post(path: string, body: unknown) {
  const res = await fetch(`/api/v1${path}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  const json = await res.json().catch(() => null);
  if (!res.ok || json?.success === false) {
    throw new Error(json?.message ?? "Something went wrong. Try again.");
  }
  return json;
}

export async function login(input: {
  phone: string;
  countryCode: string;
  password: string;
}): Promise<SessionUser> {
  // Same-origin via the Next rewrite → no CORS, no token header needed here.
  const json = await post("/user/login", input);
  if (!json?.token) throw new Error(json?.message ?? "Login failed.");
  setSession(json.token, json.user);
  return json.user as SessionUser;
}

export async function register(input: {
  username: string;
  phone: string;
  countryCode: string;
  password: string;
  email?: string;
  gender?: "Male" | "Female" | "Other";
}): Promise<SessionUser> {
  await post("/user/register", input);
  // Registration succeeded - sign in to establish the session.
  return login({ phone: input.phone, countryCode: input.countryCode, password: input.password });
}

// OTP login - the mobile app's primary sign-in. Send a code to the phone,
// then log in with method:"otp" and that code (no password required).
export const otp = {
  send: (phone: string, countryCode: string) =>
    post("/twilio-sms/send-otp", { phoneNumber: phone, countryCode }),
};

/** Sign-up only: proves the phone is the user's before the account is created, as the app does.
 *  The server answers 200 for a wrong code too, so only status "approved" counts. */
export async function verifyPhone(phone: string, countryCode: string, code: string): Promise<void> {
  const json = await post("/twilio-sms/verify-otp", { phoneNumber: phone, countryCode, otp: code });
  if (json?.data?.status !== "approved") throw new Error("That code is wrong or has expired.");
}

// The server checks the code itself as part of login, so it must not be verified separately first
// (a code can only be used once).
export async function loginWithOtp(input: {
  phone: string;
  countryCode: string;
  otp: string;
}): Promise<SessionUser> {
  const json = await post("/user/login", { ...input, method: "otp" });
  if (!json?.token) throw new Error(json?.message ?? "Login failed.");
  setSession(json.token, json.user);
  return json.user as SessionUser;
}

// Forgot-password flow (3 steps). The code check returns a short-lived resetToken; it is sent
// with the reset so the server can require it (it doesn't yet, see the parity checklist).
export const forgot = {
  sendOtp: (phone: string, countryCode: string) => post("/user/forgot-password/send-otp", { phone, countryCode }),
  verifyOtp: async (phone: string, countryCode: string, otp: string): Promise<string | undefined> =>
    (await post("/user/forgot-password/verify-otp", { phone, countryCode, otp }))?.resetToken,
  reset: (phone: string, countryCode: string, newPassword: string, confirmPassword: string, resetToken?: string) =>
    post("/user/forgot-password/reset", { phone, countryCode, newPassword, confirmPassword, resetToken }),
};

/** The server's rule for a new password on reset: 8+ characters with upper case, lower case and a number. */
export const STRONG_PASSWORD = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/;
