import { PolicyPage, SupportLines } from "@/components/site/policy";

export const metadata = { title: "Order Cancellation & Payment Policy" };

export default function Page() {
  return (
    <PolicyPage title="Order Cancellation & Payment Policy">
      <h2>Payment Methods</h2>
      <p>Zatch accepts online payments through the payment methods available on the platform. Cash on Delivery (COD) is not currently available.</p>
      <p><strong>Payment Gateway:</strong> Razorpay</p>
      <p>All transactions are processed securely through our payment gateway. Zatch does not store your credit/debit card details.</p>

      <h2>Order Cancellation by Customer</h2>
      <p>Orders cannot be cancelled once they have been placed. Please carefully review your order details, delivery address, and product selection before completing payment.</p>
      <p>Zatch does not accept cancellation requests or provide refunds for change of mind.</p>

      <h2>Cancellation or Non-Fulfilment by Seller</h2>
      <p>In some cases, a seller may be unable to fulfil your order due to stock unavailability, pricing errors, or other reasons. If a seller cancels your order:</p>
      <ul>
        <li>You will be notified via email</li>
        <li>A full refund will be initiated automatically to your original payment method</li>
        <li>The refund will be processed within 7–10 business days</li>
      </ul>
      <p>Zatch is not liable for seller-initiated cancellations but will ensure your refund is processed promptly.</p>

      <h2>Failed Payments</h2>
      <p>If a payment fails during checkout:</p>
      <ul>
        <li>The order will not be placed</li>
        <li>Any amount debited will be automatically reversed by your bank or payment provider, typically within 5–7 business days</li>
        <li>If the amount is debited but the order is not confirmed, please contact our support team with your transaction reference number</li>
      </ul>

      <h2>Duplicate Payments</h2>
      <p>If you are charged more than once for the same order due to a technical issue:</p>
      <ul>
        <li>Contact our support team with your order ID and payment receipts/screenshots</li>
        <li>We will verify the duplicate charge with our payment gateway</li>
        <li>The duplicate amount will be refunded within 7–10 business days after verification</li>
      </ul>

      <h2>Unfulfilled Orders</h2>
      <p>If your order is confirmed and payment is received but the order is not dispatched within 7 business days:</p>
      <ul>
        <li>Contact our support team with your order ID</li>
        <li>We will follow up with the seller</li>
        <li>If the seller cannot fulfil the order, a full refund will be processed within 7–10 business days</li>
      </ul>

      <h2>Payment Support</h2>
      <SupportLines />
    </PolicyPage>
  );
}
