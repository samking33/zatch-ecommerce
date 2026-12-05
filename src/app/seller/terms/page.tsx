import Link from "next/link";
import { SellerShell, SellerHeader } from "@/components/seller/seller-shell";

export const metadata = { title: "Seller · Terms" };

// The seller agreement sellers accept at the last step of registration. Hosted on the site
// (it was the backend's /user/seller/terms-and-conditions copy), so anyone can read it before applying.
export default function SellerTermsPage() {
  return (
    <SellerShell>
      <SellerHeader title="Seller terms" sub="The agreement you accept when selling on Zatch." />
      <article className="doc card rounded-[1.5rem] px-5 py-6 sm:px-10 sm:py-10">
        <p>These Seller Terms and Conditions (&ldquo;Seller Agreement&rdquo;) govern the access, registration, listing, promotion, sale, fulfilment, and settlement of products by Sellers on the Platform <strong>Zatch</strong> operated by <strong>Just Emagine Pvt Ltd.</strong> (&ldquo;Company&rdquo;, &ldquo;We&rdquo;, &ldquo;Us&rdquo;, &ldquo;Our&rdquo;). By registering, listing products, going live, or transacting through the Platform, you (&ldquo;Seller&rdquo;, &ldquo;You&rdquo;, &ldquo;Your&rdquo;) agree to be legally bound by these Terms, the Platform <Link href="/terms">Terms of Use</Link>, <Link href="/privacy">Privacy Policy</Link>, and all applicable laws of India.</p>

        <h2>1. Nature of the Platform</h2>
        <p>Zatch is a technology-enabled digital marketplace that allows independent sellers to showcase, promote and sell their products to buyers through live video streaming, short videos, chat, and interactive commerce tools. The Company is only a technology service provider and intermediary. The Company does not own, manufacture, warehouse, inspect, package, transport, store, or deliver any products listed or sold on the Platform. All contracts of sale are formed strictly between the Seller and the Buyer.</p>
        <p>At no time shall the Company obtain ownership, possession, custody, or title to any products sold on the Platform, nor shall the Company be responsible for product quality, delivery, or legal compliance of any sale.</p>

        <h2>2. Seller Eligibility and Compliance</h2>
        <p>By registering as a Seller, you represent and warrant that you are legally entitled to carry on business in India and possess all licenses, registrations, approvals and authorizations required to sell your products, including but not limited to GST registration, trade licenses, and any product-specific certifications. You further confirm that you are not restricted, banned, or blacklisted by any government, regulatory, tax or enforcement authority.</p>
        <p>The Company may request, verify, and update your documentation at any time and reserves the right to suspend or terminate your Seller account if such documents are invalid, expired, or non-compliant.</p>

        <h2>3. Product Listings and Live Selling</h2>
        <p>Sellers are solely responsible for all product information, images, pricing, livestream claims, demonstrations, warranties, expiry dates, safety instructions, and representations made during live streams or in listings. The Company does not verify the accuracy, legality, or authenticity of Seller-provided content.</p>
        <p>Sellers shall ensure that no false, misleading, exaggerated, or unlawful claims are made about any product, whether through live video, chat, or listings. Any regulatory violation, consumer complaint, or misrepresentation shall be the Seller&apos;s sole responsibility.</p>

        <h2>4. Pricing, Bargaining and Sales</h2>
        <p>Sellers determine all base prices, bargain limits, discounts, and offers. During live bargaining, Sellers may accept, reject or counter Buyer offers. Once a negotiated price is accepted by both parties, that price becomes final and binding for that transaction.</p>
        <p>The Company merely provides the digital tools for negotiation and checkout and is not a party to the pricing agreement between Buyer and Seller.</p>

        <h2>5. Payments, Settlements and Deductions</h2>
        <p>All payments from Buyers are collected digitally through authorized payment gateways. The Company may collect Buyer payments on behalf of Sellers and release them after deducting applicable platform fees, refunds, chargebacks, tax withholdings, or compliance holds.</p>
        <p>The Company does not guarantee payment completion, Buyer solvency, or settlement timing, and may delay or withhold settlements in cases of fraud, disputes, regulatory requirements, or chargebacks.</p>

        <h2>6. Taxes and GST Compliance</h2>
        <p>Sellers are solely responsible for charging, reporting, and paying all applicable taxes including GST. Sellers must issue valid GST-compliant invoices to Buyers. Where required under law, the Company may collect GST from Buyers on behalf of Sellers and remit it to the government, but this does not transfer tax liability from the Seller.</p>
        <p>Any mismatch, incorrect GSTIN, tax shortfall, penalty, or compliance failure remains entirely the Seller&apos;s responsibility.</p>

        <h2>7. Shipping, Delivery and Fulfilment</h2>
        <p>Sellers are solely responsible for packaging, shipping, tracking, and delivering products to Buyers. Sellers must bear all logistics costs, courier fees, packaging charges, customs, and delivery risks.</p>
        <p>The Company currently does not provide courier, logistics, warehousing, or delivery services and shall not be liable for delayed, lost, damaged, or undelivered shipments.</p>

        <h2>8. Returns, Refunds and Replacements</h2>
        <p>Sellers shall set, communicate, and honour their own return, refund, and replacement policies in compliance with Indian consumer protection laws. Sellers shall handle all return logistics, inspections, refunds, and replacements directly with Buyers.</p>
        <p>The Company may facilitate communication but shall not be responsible for approving, processing, or funding returns or refunds.</p>

        <h2>9. Disputes and Buyer Protection</h2>
        <p>All disputes regarding product quality, delivery, refunds, or warranties are strictly between Buyer and Seller. The Company may provide support tools and communication channels but does not guarantee resolution outcomes and is not liable for any dispute.</p>

        <h2>10. Prohibited Products and Conduct</h2>
        <p>Sellers shall not list or sell illegal, counterfeit, restricted, infringing, harmful, unsafe, or prohibited products. Sellers shall not encourage gambling, illegal activity, exploitation, abuse, or harm to minors. Sellers shall not violate intellectual property rights or consumer laws.</p>
        <p>Violations may result in account suspension, fund forfeiture, legal action, and reporting to authorities.</p>

        <h2>11. Indemnity</h2>
        <p>Sellers agree to indemnify and hold harmless the Company against all claims, losses, penalties, disputes, chargebacks, legal actions, tax demands, intellectual property claims, or consumer complaints arising from Seller products, conduct, or violations of law.</p>

        <h2>12. Limitation of Liability</h2>
        <p>The Company shall not be liable for any indirect, incidental, consequential, or business losses. The Company&apos;s maximum liability shall not exceed the platform fees collected from the Seller for the disputed transaction.</p>

        <h2>13. Suspension and Termination</h2>
        <p>The Company may suspend, restrict, or terminate Seller accounts at its discretion for violations, fraud, regulatory non-compliance, or platform abuse. Pending funds may be held until investigations are completed.</p>

        <h2>14. Governing Law</h2>
        <p>These Seller Terms shall be governed by the laws of India. Courts at Hyderabad shall have exclusive jurisdiction.</p>
      </article>
    </SellerShell>
  );
}
