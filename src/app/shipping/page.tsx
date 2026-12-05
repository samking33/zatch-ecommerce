import Link from "next/link";
import { PolicyPage, SupportLines } from "@/components/site/policy";

export const metadata = { title: "Shipping & Delivery Policy" };

export default function Page() {
  return (
    <PolicyPage title="Shipping & Delivery Policy">
      <p>Zatch partners with Shiprocket for delivery and shipping to ensure smooth and reliable order fulfilment across India.</p>

      <h2>Shipping Charges</h2>
      <p>Shipping charges may vary depending on the customer&apos;s location, product weight, and delivery availability. The applicable shipping charges will be displayed at checkout before you place the order. There are no hidden shipping fees.</p>

      <h2>Delivery Timelines</h2>
      <p>Estimated delivery time is 5–10 business days depending on your location and product availability.</p>
      <p>Delivery timelines may vary due to location, product availability, and courier operations. The estimated delivery date shown during checkout is indicative and not a guaranteed delivery date.</p>

      <h2>Delivery Locations</h2>
      <p>Zatch delivers across India wherever our shipping partner provides coverage. You can enter your delivery PIN code during checkout to check whether delivery is available to your location.</p>

      <h2>Order Dispatch &amp; Tracking</h2>
      <p>Once your order is dispatched, tracking details will be shared via email and/or SMS. You can use the tracking information to check your shipment status in real time.</p>

      <h2>Delivery Delays</h2>
      <p>Deliveries may occasionally be delayed due to:</p>
      <ul>
        <li>Courier operations or logistics issues</li>
        <li>Weather conditions or natural events</li>
        <li>Local restrictions or regulatory requirements</li>
        <li>Incorrect or incomplete delivery address</li>
        <li>High order volumes during sales or festive periods</li>
      </ul>
      <p>If your shipment is delayed beyond the estimated delivery window, please contact our customer support team with your order ID.</p>

      <h2>Failed Delivery</h2>
      <p>Please ensure you provide a complete, accurate delivery address and an active phone number when placing your order.</p>
      <p>If delivery cannot be completed, the courier will attempt to contact you. If the shipment remains undeliverable after the courier&apos;s attempts, it will be returned to the seller (return to origin).</p>
      <p>You may contact our support team to request re-shipment. The first re-delivery attempt will be at no additional charge. Subsequent re-delivery requests may be subject to additional shipping charges at the seller&apos;s discretion.</p>

      <h2>Undelivered Orders</h2>
      <p>If your order is not delivered within 15 business days of dispatch and tracking shows no movement, please contact customer support. We will investigate with our shipping partner and provide an update within 48 hours.</p>
      <p>If the order is confirmed lost in transit, you will be eligible for a full refund, processed within 7–10 business days. See our <Link href="/returns">Return &amp; Refund Policy</Link>.</p>

      <h2>Shipping Support</h2>
      <SupportLines />
    </PolicyPage>
  );
}
