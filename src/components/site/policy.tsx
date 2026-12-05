import { PageShell, PageHeader } from "@/components/site/page-shell";
import { COMPANY } from "@/lib/company";

/** A policy page: the site header, then the copy in the same `.doc` card the legal pages use. */
export function PolicyPage({ eyebrow = "Policies", title, children }: { eyebrow?: string; title: string; children: React.ReactNode }) {
  return (
    <PageShell>
      <PageHeader eyebrow={eyebrow} title={title} sub={`Last updated ${COMPANY.policiesUpdated}`} />
      <article className="doc card rounded-[1.5rem] px-5 py-6 sm:px-10 sm:py-10">{children}</article>
    </PageShell>
  );
}

/** Email and phone lines, as each policy's support section lists them. */
export function SupportLines() {
  return (
    <ul>
      <li>Email: <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a></li>
      <li>Phone: <a href={COMPANY.phoneHref}>{COMPANY.phone}</a></li>
    </ul>
  );
}

export function GrievanceOfficer() {
  return (
    <ul>
      <li>Grievance Officer: {COMPANY.grievanceOfficer}</li>
      <li>Email: <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a></li>
      <li>Phone: <a href={COMPANY.phoneHref}>{COMPANY.phone}</a></li>
    </ul>
  );
}
