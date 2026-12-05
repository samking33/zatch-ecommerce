import Link from "next/link";
import { Logo } from "@/components/ui/logo";
import { StoreButtons } from "./get-app";
import { COMPANY } from "@/lib/company";

const groups = [
  {
    title: "Shop",
    links: [
      ["All products", "/shop"],
      ["Trending", "/trending"],
      ["Live now", "/live"],
      ["Bits", "/bits"],
      ["Sellers", "/sellers"],
    ],
  },
  {
    title: "Sell",
    links: [
      ["Become a seller", "/sell"],
      ["Seller dashboard", "/seller/dashboard"],
      ["Go live", "/seller/live"],
      ["Seller payouts", "/seller/payouts"],
    ],
  },
  {
    title: "Company",
    links: [
      ["About Us", "/about"],
      ["Contact Us", "/contact"],
      ["Customer Support", "/support"],
    ],
  },
  // Every policy, on every page (website policy document, section 10).
  {
    title: "Policies",
    links: [
      ["Shipping Policy", "/shipping"],
      ["Return & Refund Policy", "/returns"],
      ["Cancellation & Payment Policy", "/cancellation"],
      ["Privacy Policy", "/privacy"],
      ["Terms & Conditions", "/terms"],
      ["Seller Policy", "/seller-policy"],
    ],
  },
];

export function Footer() {
  return (
    <footer className="px-3 pb-4 pt-6 sm:px-5">
      <div className="card mx-auto max-w-[1400px] rounded-[1.75rem] px-6 py-10 sm:px-10">
        <div className="grid gap-10 sm:grid-cols-2 md:grid-cols-[1.4fr_repeat(4,1fr)]">
          <div className="max-w-xs">
            <Logo />
            <p className="mt-4 text-[15px] leading-relaxed text-muted">
              India&apos;s first live bargain marketplace. Watch, negotiate, and
              own it - in real time.
            </p>
            <p className="mt-6 text-xs font-semibold uppercase tracking-widest text-muted">Get the Zatch app</p>
            <div className="mt-3">
              <StoreButtons />
            </div>
          </div>
          {groups.map((g) => (
            <nav key={g.title} aria-label={g.title}>
              <h3 className="text-xs font-semibold uppercase tracking-widest text-muted">
                {g.title}
              </h3>
              <ul className="mt-4 space-y-2.5">
                {g.links.map(([label, href]) => (
                  <li key={label}>
                    <Link
                      href={href}
                      className="text-[15px] text-ink-soft transition-colors hover:text-ink"
                    >
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
        <div className="mt-10 flex flex-col gap-2 border-t border-hairline pt-6 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Zatch, operated by {COMPANY.legalName}. Made in India.</p>
          <p>Shop live. Name your price.</p>
        </div>
      </div>
    </footer>
  );
}
