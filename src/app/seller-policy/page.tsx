import Link from "next/link";
import { PolicyPage } from "@/components/site/policy";

export const metadata = { title: "Seller Policy" };

// Public, unlike /seller/terms (the agreement a signed-in seller accepts, served by the backend).
export default function Page() {
  return (
    <PolicyPage title="Seller Policy">
      <p>This policy outlines the responsibilities and obligations of sellers who list and sell products on the Zatch platform.</p>

      <h2>Seller Obligations</h2>
      <ul>
        <li>Sellers must provide accurate and complete product information including brand name, description, images, pricing, available sizes/variants, and stock availability</li>
        <li>Sellers are responsible for ensuring all products listed are genuine and not counterfeit</li>
        <li>Sellers must honour the price agreed upon during live bargaining sessions</li>
        <li>Sellers must comply with all applicable Indian laws and regulations, including the Consumer Protection Act, 2019 and E-Commerce Rules, 2020</li>
      </ul>

      <h2>Product Authenticity</h2>
      <p>Zatch has a zero-tolerance policy for counterfeit products. Sellers who list counterfeit or misrepresented products will be:</p>
      <ul>
        <li>Subject to immediate listing removal</li>
        <li>Liable for customer refunds for affected orders</li>
        <li>Subject to account suspension or permanent removal from the platform</li>
        <li>Reported to appropriate authorities where required by law</li>
      </ul>

      <h2>Pricing &amp; Commission</h2>
      <p>Sellers set their own product prices and floor prices for bargaining. Zatch charges a commission on each successful sale. Commission rates and payment terms are as specified in the individual seller agreement.</p>

      <h2>Settlements</h2>
      <p>Seller settlements are processed as per the terms of the seller agreement. Settlements may be held or adjusted in cases of:</p>
      <ul>
        <li>Customer refund claims under review</li>
        <li>Product authenticity disputes</li>
        <li>Policy violations</li>
      </ul>

      <h2>Fulfilment Responsibilities</h2>
      <ul>
        <li>Sellers must dispatch confirmed orders within the timeframe specified in their seller agreement</li>
        <li>Sellers must use Zatch&apos;s designated shipping partner (Shiprocket) or as otherwise agreed</li>
        <li>Sellers are responsible for proper packaging to prevent damage during transit</li>
        <li>If a seller cannot fulfil an order, they must cancel it promptly so the customer can receive an automatic refund</li>
      </ul>

      <h2>Live Session Conduct</h2>
      <ul>
        <li>Sellers must accurately represent products during live sessions</li>
        <li>Products shown in live sessions must match the actual product the customer receives</li>
        <li>Misleading demonstrations, false claims about product features, or bait-and-switch tactics are prohibited</li>
      </ul>

      <p>Sellers also agree to our <Link href="/terms">Terms &amp; Conditions</Link>. Approved sellers can read their seller agreement in the <Link href="/seller/terms">seller console</Link>.</p>
    </PolicyPage>
  );
}
