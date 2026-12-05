import Link from "next/link";
import { PageShell, PageHeader } from "@/components/site/page-shell";
import { GrievanceOfficer } from "@/components/site/policy";
import { Faq } from "@/components/support/faq";
import { COMPANY } from "@/lib/company";

export const metadata = { title: "Customer Support" };

export default function Page() {
  return (
    <PageShell>
      <PageHeader eyebrow="Help" title="Customer Support" sub="Need help with your order, a live session, or anything else? The Zatch customer support team is here to assist you." />
      <article className="doc card mb-4 rounded-[1.5rem] px-5 py-6 sm:px-10 sm:py-10">
        <h2>Contact Details</h2>
        <ul>
          <li>Company: {COMPANY.legalName}</li>
          <li>Email: <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a></li>
          <li>Phone: <a href={COMPANY.phoneHref}>{COMPANY.phone}</a></li>
          <li>Working Hours: {COMPANY.hours} (closed on Sundays and national holidays)</li>
        </ul>
        <p>You can also send us an enquiry from our <Link href="/contact">Contact Us</Link> page.</p>

        <h2>What We Can Help With</h2>
        <ul>
          <li>Product enquiries and live session questions</li>
          <li>Order status and tracking</li>
          <li>Delivery issues and delays</li>
          <li>Return, replacement, and refund requests</li>
          <li>Payment issues (failed payments, duplicate charges)</li>
          <li>Account-related enquiries</li>
          <li>Bargaining and BuyBits support</li>
          <li>Technical issues with the website or live streams</li>
        </ul>

        <h2>Response Timelines</h2>
        <ul>
          <li>Email enquiries: Response within 24–48 business hours</li>
          <li>Order-related issues: Priority response within 24 business hours</li>
          <li>Refund processing: 7–10 business days from date of approval</li>
          <li>Payment disputes: Investigation within 48 business hours</li>
        </ul>

        <h2>Escalation Process</h2>
        <p>If your issue is not resolved satisfactorily:</p>
        <ul>
          <li>Step 1: Contact our support team via email or phone with your order ID and issue details</li>
          <li>Step 2: If not resolved within 48 hours, reply to your original email with &ldquo;ESCALATION&rdquo; in the subject line, or request escalation on the phone</li>
          <li>Step 3: Escalated issues will be reviewed by a senior support representative and resolved within 5 business days</li>
          <li>Step 4: If still unresolved, you may contact our Grievance Officer (below)</li>
        </ul>

        <h2>Grievance Officer</h2>
        <p>In accordance with the Consumer Protection (E-Commerce) Rules, 2020:</p>
        <GrievanceOfficer />
        <p>Complaints will be acknowledged within 48 hours and resolved within 30 days.</p>
      </article>
      <Faq />
    </PageShell>
  );
}
