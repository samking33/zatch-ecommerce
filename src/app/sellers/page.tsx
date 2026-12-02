import Link from "next/link";
import Image from "next/image";
import { Star, Package, Users as UsersIcon } from "lucide-react";
import { PageShell, PageHeader } from "@/components/site/page-shell";
import { api } from "@/lib/api";
import { FollowButton } from "@/components/seller/follow-button";
import { serverToken } from "@/lib/session";
import { compact } from "@/lib/utils";

export const metadata = { title: "Sellers" };
export const dynamic = "force-dynamic";

type SellerRow = {
  _id: string;
  username?: string;
  name?: string;
  businessName?: string;
  profilePic?: { url?: string };
  sellerCategories?: string[];
  followerCount?: number;
  customerRating?: number;
  productsSoldCount?: number;
  activeProductCount?: number;
  activeBitsCount?: number;
  isFollowing?: boolean;
};
type SellersPage = { sellers?: SellerRow[]; totalSellers?: number; currentPage?: number; totalPages?: number };

const SORTS = [
  { key: "", label: "Most active" },
  { key: "rating", label: "Top rated" },
  { key: "products", label: "Most products" },
  { key: "reels", label: "Most Bits" },
];

export default async function SellersPage({
  searchParams,
}: {
  searchParams: Promise<{ sort?: string; page?: string }>;
}) {
  const { sort = "", page = "1" } = await searchParams;
  const qs = new URLSearchParams({ ...(sort && { sortBy: sort }), page: String(Math.max(1, Number(page) || 1)) });
  // v2 (optionalAuth), so signed-out visitors see the sellers too.
  const res = await api<SellersPage>(`/user/all-users?${qs}`, { token: await serverToken(), raw: true, revalidate: 0, version: "v2" });
  const list = res?.sellers ?? [];
  const current = res?.currentPage ?? 1;
  const pages = res?.totalPages ?? 1;
  const pageHref = (n: number) => `/sellers?${new URLSearchParams({ ...(sort && { sort }), page: String(n) })}`;

  return (
    <PageShell>
      <PageHeader
        eyebrow="Community"
        title="Sellers on Zatch"
        sub={`${res?.totalSellers ?? list.length} sellers going live, dropping Bits, and open to offers.`}
      />

      <div className="mb-5 flex flex-wrap items-center gap-1.5 text-sm">
        <span className="text-muted">Sort</span>
        {SORTS.map((x) => (
          <Link
            key={x.key}
            href={x.key ? `/sellers?sort=${x.key}` : "/sellers"}
            className={`rounded-full px-3.5 py-1.5 font-medium transition-colors ${
              (sort || "") === x.key ? "bg-ink text-surface" : "bg-surface-2 text-ink hover:bg-canvas"
            }`}
          >
            {x.label}
          </Link>
        ))}
      </div>

      {list.length === 0 ? (
        <div className="card grid place-items-center rounded-[2rem] px-6 py-16 text-center">
          <p className="text-muted">No sellers to show right now.</p>
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((s) => {
            const name = s.businessName || s.name || s.username || "Seller";
            return (
              <div key={s._id} className="card card-hover flex items-center gap-4 rounded-[1.5rem] p-5">
              <Link href={`/seller/${s._id}`} className="flex min-w-0 flex-1 items-center gap-4">
                <span className="grid h-14 w-14 shrink-0 place-items-center overflow-hidden rounded-2xl bg-surface-2 text-lg font-semibold text-ink">
                  {s.profilePic?.url
                    ? <Image src={s.profilePic.url} alt={name} width={56} height={56} className="h-full w-full object-cover" />
                    : name[0]?.toUpperCase()}
                </span>
                <div className="min-w-0 flex-1">
                  <p className="line-clamp-1 font-display text-[15px] font-semibold text-ink">{name}</p>
                  {!!s.sellerCategories?.length && (
                    <p className="line-clamp-1 text-[13px] text-muted">{s.sellerCategories.slice(0, 2).join(" · ")}</p>
                  )}
                  <div className="mt-1.5 flex flex-wrap gap-3 text-[12px] text-muted">
                    <span className="inline-flex items-center gap-1"><UsersIcon className="h-3 w-3" />{compact(s.followerCount ?? 0)}</span>
                    <span className="inline-flex items-center gap-1"><Package className="h-3 w-3" />{s.activeProductCount ?? 0}</span>
                    {(s.customerRating ?? 0) > 0 && (
                      <span className="inline-flex items-center gap-1"><Star className="h-3 w-3 fill-lime text-lime" />{s.customerRating}</span>
                    )}
                  </div>
                </div>
              </Link>
              <FollowButton userId={s._id} initialFollowing={s.isFollowing} followers={s.followerCount ?? 0} compact />
              </div>
            );
          })}
        </div>
      )}
      {pages > 1 && (
        <nav aria-label="Pages" className="mt-6 flex items-center justify-center gap-3 text-sm">
          {current > 1 && <Link href={pageHref(current - 1)} className="rounded-full bg-surface-2 px-3.5 py-1.5 font-medium text-ink hover:bg-canvas">Previous</Link>}
          <span className="text-muted">Page {current} of {pages}</span>
          {current < pages && <Link href={pageHref(current + 1)} className="rounded-full bg-surface-2 px-3.5 py-1.5 font-medium text-ink hover:bg-canvas">Next</Link>}
        </nav>
      )}
    </PageShell>
  );
}
