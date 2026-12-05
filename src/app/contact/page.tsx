import { PolicyPage, GrievanceOfficer } from "@/components/site/policy";
import { EnquiryForm } from "@/components/site/enquiry-form";
import { COMPANY } from "@/lib/company";

export const metadata = { title: "Contact Us" };

export default function Page() {
  return (
    <PolicyPage eyebrow="Company" title="Contact Us">
      <p>We&apos;re here to help with your Zatch shopping experience. Whether you have a question about a product, an order, delivery, a live session, or a refund request, our customer support team is ready to assist.</p>

      <h2>Customer Support Details</h2>
      <ul>
        <li>Company: {COMPANY.legalName}</li>
        <li>Email: <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a></li>
        <li>Phone: <a href={COMPANY.phoneHref}>{COMPANY.phone}</a></li>
        <li>Address: {COMPANY.address}</li>
        <li>Working Hours: {COMPANY.hours}</li>
      </ul>

      <h2>Send Us an Enquiry</h2>
      <p>Please complete the form below and our support team will review your enquiry.</p>
      <EnquiryForm />

      <h2>Response Timelines</h2>
      <ul>
        <li>Email enquiries: Response within 24–48 business hours</li>
        <li>Order-related issues: Priority handling within 24 hours on business days</li>
        <li>Escalations: If your issue is not resolved within 48 hours, you may request escalation to a senior support representative by replying to your original enquiry or emailing <a href={`mailto:${COMPANY.email}?subject=ESCALATION`}>{COMPANY.email}</a> with &ldquo;ESCALATION&rdquo; in the subject line.</li>
      </ul>

      <h2>Grievance Officer</h2>
      <p>In accordance with the Information Technology Act, 2000 and the Consumer Protection (E-Commerce) Rules, 2020, Zatch has appointed a Grievance Officer to address customer complaints.</p>
      <GrievanceOfficer />
      <p>Grievance complaints will be acknowledged within 48 hours and resolved within 30 days of receipt, in accordance with applicable law.</p>
    </PolicyPage>
  );
}
