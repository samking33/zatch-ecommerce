"use client";

import { useState } from "react";
import { Mail } from "lucide-react";
import { COMPANY } from "@/lib/company";

const CATEGORIES = ["Product", "Order", "Delivery", "Refund", "Live Session", "Other"];
// Long mailto links get cut off by some mail apps.
const MAX_DETAILS = 1500;

/** The Contact page's enquiry form. The backend has no endpoint that takes enquiries, so this
 *  opens the visitor's mail app with the enquiry written out to support. Nothing is sent from here.
 *  ponytail: mailto only; post to a backend endpoint once one exists. */
export function EnquiryForm() {
  const [opened, setOpened] = useState(false);
  const input = "mt-1 h-11 w-full rounded-xl border border-hairline bg-surface-2 px-3.5 text-[15px] text-ink focus:border-ink focus:outline-none";

  function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const v = (k: string) => String(f.get(k) ?? "").trim();
    const subject = `${v("category")} enquiry${v("order") ? ` - Order ${v("order")}` : ""}`;
    const body = [
      `Name: ${v("name")}`,
      `Email: ${v("email")}`,
      v("phone") ? `Phone: ${v("phone")}` : null,
      v("order") ? `Order ID: ${v("order")}` : null,
      `Category: ${v("category")}`,
      "",
      v("details"),
    ].filter((l) => l !== null).join("\n");
    window.location.href = `mailto:${COMPANY.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setOpened(true);
  }

  return (
    <form onSubmit={submit} className="grid gap-4 sm:grid-cols-2">
      <label className="block">
        <span className="text-[13px] font-medium text-muted">Full name</span>
        <input name="name" required maxLength={80} autoComplete="name" className={input} />
      </label>
      <label className="block">
        <span className="text-[13px] font-medium text-muted">Email address</span>
        <input name="email" type="email" required maxLength={120} autoComplete="email" className={input} />
      </label>
      <label className="block">
        <span className="text-[13px] font-medium text-muted">Phone number (optional)</span>
        <input name="phone" type="tel" maxLength={20} autoComplete="tel" className={input} />
      </label>
      <label className="block">
        <span className="text-[13px] font-medium text-muted">Order ID (if applicable)</span>
        <input name="order" maxLength={40} className={input} />
      </label>
      <label className="block sm:col-span-2">
        <span className="text-[13px] font-medium text-muted">Enquiry category</span>
        <select name="category" required defaultValue="" className={input}>
          <option value="" disabled>Select a category</option>
          {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
        </select>
      </label>
      <label className="block sm:col-span-2">
        <span className="text-[13px] font-medium text-muted">Enquiry details</span>
        <textarea name="details" required rows={5} maxLength={MAX_DETAILS} className="mt-1 w-full rounded-xl border border-hairline bg-surface-2 px-3.5 py-2.5 text-[15px] text-ink focus:border-ink focus:outline-none" />
      </label>
      <p className="text-[13px] text-muted sm:col-span-2">For order-related enquiries, please include your order ID for faster assistance.</p>
      <div className="sm:col-span-2">
        <button type="submit" className="pill-lime inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold">
          <Mail className="h-4 w-4" /> Submit Enquiry
        </button>
      </div>
      {opened && (
        <p role="status" className="rounded-xl bg-lime/30 px-3.5 py-2.5 text-sm font-medium text-ink sm:col-span-2">
          Your email app should now be open with your enquiry addressed to {COMPANY.email}. Send it from there and our support team will respond within 24–48 business hours. If nothing opened, email us directly at {COMPANY.email}.
        </p>
      )}
    </form>
  );
}
