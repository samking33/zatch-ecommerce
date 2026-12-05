import { PolicyPage, SupportLines } from "@/components/site/policy";

export const metadata = { title: "Return, Replacement & Refund Policy" };

export default function Page() {
  return (
    <PolicyPage title="Return, Replacement & Refund Policy">
      <p>Zatch currently does not offer general returns or exchanges for orders once delivered. However, we are committed to ensuring you receive what you ordered, in the condition described.</p>

      <h2>When You Can Request a Return or Refund</h2>
      <p>You may contact our customer support team for assistance if you receive:</p>
      <ul>
        <li>A damaged product: the item arrived physically damaged during shipping</li>
        <li>A defective product: the item does not function as described</li>
        <li>An incorrect product: you received a different item than what you ordered</li>
        <li>A counterfeit or misrepresented product: the item is not genuine or does not match the seller&apos;s description in material ways (brand, material, specifications)</li>
        <li>An undelivered order: the order shows as delivered but you did not receive it, or the order was lost in transit</li>
      </ul>
      <p>Each request will be reviewed individually by the Zatch team. A return, replacement, or refund may be approved depending on the circumstances.</p>

      <h2>Reporting a Problem</h2>
      <p>If your order arrives damaged, defective, incorrect, or is not as described, please contact customer support within 48 hours of delivery with:</p>
      <ul>
        <li>Your order ID</li>
        <li>A clear description of the issue</li>
        <li>Photographs of the product and packaging</li>
      </ul>
      <p>You may also be asked to provide:</p>
      <ul>
        <li>Shipping label or order details</li>
        <li>An unboxing video, if available (this is helpful but not mandatory)</li>
      </ul>
      <p>Note: Providing supporting evidence helps us process your request faster but we will not reject a valid claim solely because an unboxing video was not provided. Your statutory rights as a consumer are not affected by this policy.</p>

      <h2>Review &amp; Approval</h2>
      <p>Our customer support team will review the information submitted and may request additional details. Each request is assessed individually based on the evidence provided and the nature of the issue.</p>
      <p>Approval of a return, replacement, or refund is not automatic. However, claims involving counterfeit, misrepresented, or undelivered products will be treated with priority.</p>

      <h2>Refund Processing</h2>
      <p>If a refund is approved:</p>
      <ul>
        <li>The refund will be processed to the original payment method, or another suitable method communicated to you</li>
        <li>Approved refunds are processed within 7–10 business days from the date of approval</li>
        <li>Your bank or payment provider may take additional time to reflect the amount in your account</li>
      </ul>
      <p>For partial order issues (one item in a multi-item order), only the affected item will be refunded or replaced.</p>

      <h2>Products Not Eligible for Return</h2>
      <p>The following products are generally not eligible for return or exchange:</p>
      <ul>
        <li>Products with no defect, damage, or mismatch (change of mind)</li>
        <li>Products that have been used, altered, or are not in their original condition</li>
        <li>Perishable goods, personal care items, or intimate apparel (unless defective or incorrect)</li>
      </ul>
      <p>Any exception is subject to review and approval by the Zatch team.</p>

      <h2>Refund Support</h2>
      <SupportLines />
      <p>Please include your order ID in all order-related communications.</p>
    </PolicyPage>
  );
}
