import { PolicyPage, SupportLines } from "@/components/site/policy";
import { COMPANY } from "@/lib/company";

export const metadata = { title: "Privacy Policy" };

export default function Page() {
  return (
    <PolicyPage eyebrow="Legal" title="Privacy Policy">
      <p>This Privacy Policy explains how {COMPANY.legalName} (&ldquo;Zatch&rdquo;, &ldquo;we&rdquo;, &ldquo;us&rdquo;) collects, uses, shares, and protects your personal information when you use our website (live.zatch.shop) and services.</p>

      <h2>Information We Collect</h2>
      <p>We collect the following information to operate our platform and process your orders:</p>
      <h3>Information You Provide</h3>
      <ul>
        <li>Name, email address, phone number, and delivery address (during registration or checkout)</li>
        <li>Order and transaction details</li>
        <li>Account login credentials</li>
        <li>Customer support communications (emails, chat messages, enquiry form submissions)</li>
        <li>Any information you share during live shopping sessions (chat messages, bargaining offers)</li>
      </ul>
      <h3>Information Collected Automatically</h3>
      <ul>
        <li>Device information (device type, operating system, browser type)</li>
        <li>IP address and approximate location</li>
        <li>Pages visited, time spent, clicks, and browsing behaviour on our website</li>
        <li>Referral source (how you arrived at our website)</li>
      </ul>

      <h2>Tracking Technologies We Use</h2>
      <p>Zatch uses the following analytics and advertising technologies on our website:</p>
      <ul>
        <li>Google Analytics (GA4): to understand website traffic, user behaviour, and improve our platform. GA4 collects anonymised usage data including pages viewed, session duration, and device information.</li>
        <li>Meta Pixel (Facebook Pixel): to measure the effectiveness of our advertising on Meta platforms (Facebook, Instagram). The Meta Pixel tracks actions such as page views, add-to-cart events, and purchases for conversion tracking and to build remarketing audiences.</li>
        <li>Google Ads Conversion Tags: to measure the performance of our Google Ads campaigns. These tags track specific actions (viewing a product, adding to cart, beginning checkout, completing a purchase) to help us optimise our advertising.</li>
      </ul>
      <h3>Data Shared with Advertising Platforms</h3>
      <p>When you interact with our website, the following data may be shared with Meta and Google through their tracking technologies:</p>
      <ul>
        <li>Pages you visited and actions you took (e.g., product views, purchases)</li>
        <li>Device and browser information</li>
        <li>IP address (may be used for approximate location targeting)</li>
        <li>Hashed email or phone number (if used for custom audience matching)</li>
      </ul>
      <p>This data is used for conversion tracking, ad performance measurement, and remarketing (showing you relevant ads on other platforms based on your activity on Zatch). We do not sell your personal information to these platforms; data is shared solely for advertising measurement and optimisation.</p>
      <h3>Cookie Consent &amp; Opt-Out</h3>
      <p>Our website uses cookies and similar technologies. By continuing to use our website, you consent to the use of cookies as described in this policy.</p>
      <p>You can manage your cookie preferences:</p>
      <ul>
        <li>Browser settings: most browsers allow you to block or delete cookies through their settings</li>
        <li>Google Analytics opt-out: install the <a href="https://tools.google.com/dlpage/gaoptout" target="_blank" rel="noopener noreferrer">Google Analytics Opt-out Browser Add-on</a></li>
        <li>Meta ad preferences: manage your ad settings at <a href="https://www.facebook.com/adpreferences" target="_blank" rel="noopener noreferrer">facebook.com/adpreferences</a></li>
        <li>Google ad settings: manage your ad personalisation at <a href="https://adssettings.google.com" target="_blank" rel="noopener noreferrer">adssettings.google.com</a></li>
      </ul>
      <p>Disabling cookies may affect some features of our website, including checkout and personalised recommendations.</p>

      <h2>How We Use Your Information</h2>
      <ul>
        <li>Processing and fulfilling your orders</li>
        <li>Coordinating delivery through our shipping partner (Shiprocket)</li>
        <li>Processing payments through our payment gateway</li>
        <li>Providing customer support and responding to enquiries</li>
        <li>Facilitating live shopping sessions, bargaining, and BuyBits features</li>
        <li>Improving our website, services, and user experience</li>
        <li>Sending order updates, delivery notifications, and service-related communications</li>
        <li>Sending promotional offers and marketing communications (with your consent; you can unsubscribe at any time)</li>
        <li>Measuring advertising performance and showing you relevant ads</li>
        <li>Detecting and preventing fraud or unauthorised activity</li>
      </ul>

      <h2>Sharing of Information</h2>
      <p>We share your information only as necessary to operate our platform:</p>
      <h3>With Sellers</h3>
      <ul>
        <li>When you place an order, the seller receives your name, delivery address, phone number, and order details necessary to fulfil the order</li>
        <li>Sellers do not receive your payment information</li>
      </ul>
      <h3>With Shipping Partners</h3>
      <ul>
        <li>Shiprocket (our delivery partner) receives your name, delivery address, phone number, and order details to process and deliver your shipment</li>
      </ul>
      <h3>With Payment Providers</h3>
      <ul>
        <li>Razorpay processes your payment transactions securely</li>
        <li>We do not store your credit/debit card details on our servers</li>
      </ul>
      <h3>With Advertising &amp; Analytics Partners</h3>
      <ul>
        <li>Google (Analytics and Ads): anonymised usage data and conversion events</li>
        <li>Meta (Facebook/Instagram): conversion events and remarketing data</li>
      </ul>
      <p>We do not sell your personal information to any third party.</p>

      <h2>Data Retention</h2>
      <p>We retain your personal information for as long as necessary to:</p>
      <ul>
        <li>Maintain your account and provide our services</li>
        <li>Fulfil legal, tax, and regulatory obligations</li>
        <li>Resolve disputes and enforce our terms</li>
      </ul>
      <p>Specific retention periods:</p>
      <ul>
        <li>Account data: retained as long as your account is active, plus 180 days after account deletion request</li>
        <li>Order and transaction records: retained for a minimum of 8 years as required under Indian tax and accounting regulations</li>
        <li>Customer support communications: retained for 2 years from the date of last communication</li>
        <li>Analytics and advertising data: retained as per the respective platform&apos;s data retention policies (Google: 14 months; Meta: as per their data policy)</li>
      </ul>

      <h2>Account Deletion</h2>
      <p>You may request deletion of your account and associated personal information by contacting <a href={`mailto:${COMPANY.email}?subject=Account%20Deletion%20Request`}>{COMPANY.email}</a> with the subject line &ldquo;Account Deletion Request&rdquo;.</p>
      <p>Upon receiving your request:</p>
      <ul>
        <li>We will verify your identity</li>
        <li>Your account will be deactivated within 7 business days</li>
        <li>Personal data will be deleted within 180 days, except where retention is required by law</li>
        <li>Order and transaction records may be retained in anonymised form for legal and accounting purposes</li>
      </ul>

      <h2>Consent Withdrawal</h2>
      <p>You may withdraw your consent for:</p>
      <ul>
        <li>Marketing communications: by clicking &ldquo;Unsubscribe&rdquo; in any promotional email, or by contacting us</li>
        <li>Cookies and tracking: by adjusting your browser settings or using the opt-out links above</li>
        <li>Account and data processing: by requesting account deletion</li>
      </ul>
      <p>Withdrawing consent for essential processing (order fulfilment, payment) may require closing your account, as we cannot provide our services without processing this information.</p>

      <h2>Data Security</h2>
      <p>We implement reasonable technical and organisational measures to protect your personal information, including encrypted data transmission (SSL/TLS), secure payment processing through our payment gateway, and access controls on our systems.</p>
      <p>However, no method of electronic transmission or storage is 100% secure. We cannot guarantee absolute security of your data.</p>

      <h2>Your Rights</h2>
      <p>Subject to applicable law, you have the right to:</p>
      <ul>
        <li>Access the personal information we hold about you</li>
        <li>Request correction of inaccurate or incomplete information</li>
        <li>Request deletion of your personal information</li>
        <li>Object to or restrict processing of your information</li>
        <li>Withdraw consent at any time</li>
      </ul>
      <p>To exercise any of these rights, contact us at <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a>.</p>

      <h2>Privacy Contact</h2>
      <SupportLines />
    </PolicyPage>
  );
}
