import Link from "next/link";
import { PolicyPage } from "@/components/site/policy";
import { COMPANY } from "@/lib/company";

export const metadata = { title: "About Us" };

export default function AboutPage() {
  return (
    <PolicyPage eyebrow="Company" title="About Zatch">
      <p>Zatch is an online live-shopping marketplace operated by {COMPANY.legalName}.</p>
      <p>Zatch brings together sellers and customers in a live, interactive shopping experience. Unlike traditional e-commerce, Zatch lets you watch products being showcased in real time, ask questions directly to sellers, and purchase instantly, all within a live stream.</p>

      <h2>What Makes Zatch Different</h2>
      <ul>
        <li><strong>Live Shopping:</strong> Watch sellers showcase products in real-time video streams. See the product up close, ask questions in the live chat, and buy on the spot.</li>
        <li><strong>Interactive Bargaining:</strong> Don&apos;t like the listed price? Use Zatch&apos;s bargaining feature to make an offer directly to the seller during a live session. The seller responds in real time, with no waiting and no back-and-forth emails.</li>
        <li><strong>BuyBits:</strong> Zatch&apos;s quick-buy feature that lets you grab deals and make purchases seamlessly during live sessions without interrupting the stream.</li>
        <li><strong>Real Sellers, Real Products:</strong> Every product on Zatch is sold by an independent seller. Product information, including the actual product brand and seller details, is displayed on the relevant product pages.</li>
      </ul>

      <h2>Our Business</h2>
      <p>Zatch operates as a marketplace connecting sellers with customers. We provide the platform; sellers provide the products. Each seller is responsible for the accuracy of their product listings, pricing, and fulfilment.</p>
      <p>Product information, including the actual product brand and seller details, is displayed on the relevant product pages. Zatch does not manufacture, warehouse, or directly sell products.</p>

      <h2>Company Information</h2>
      <ul>
        <li>Legal Business Name: {COMPANY.legalName}</li>
        <li>Business Address: {COMPANY.address}</li>
        <li>GSTIN: {COMPANY.gstin}</li>
        <li>CIN: {COMPANY.cin}</li>
        <li>Customer Support Email: <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a></li>
        <li>Customer Support Phone: <a href={COMPANY.phoneHref}>{COMPANY.phone}</a></li>
      </ul>
      <p>Questions? Visit <Link href="/contact">Contact Us</Link> or <Link href="/support">Customer Support</Link>.</p>

      <h2>Credits</h2>
      <p>
        Our Christmas artwork uses 3D models shared on Sketchfab under the{" "}
        <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener noreferrer">Creative Commons Attribution 4.0</a> licence:{" "}
        <a href="https://sketchfab.com/models/ec0756141c9f49e397311abe528d3622" target="_blank" rel="noopener noreferrer">Santa Claus and Sleigh</a>,{" "}
        <a href="https://sketchfab.com/models/9390ef7065484d0099cc957bb07aabff" target="_blank" rel="noopener noreferrer">Santa Reindeer</a> and{" "}
        <a href="https://sketchfab.com/models/dcb425023d944cdf8193f4f5f0f75371" target="_blank" rel="noopener noreferrer">Christmas Presents</a> by CMBC.
        Our tree is{" "}
        <a href="https://sketchfab.com/models/9ae4764ab7924aa785f7682d1329bac8" target="_blank" rel="noopener noreferrer">Xmas Tree - Cartoonish &amp; Stylized</a> by raylo-artelier.
        The models were posed, lit and rendered for Zatch.
      </p>
    </PolicyPage>
  );
}
