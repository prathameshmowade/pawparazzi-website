import type { Metadata } from "next";
import { LOCATIONS } from "@/data/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Privacy Policy and Content & Image Protection terms for Pawparazzi (P6 Ventures).",
};

export default function PrivacyPolicyPage() {
  return (
    <div className="bg-white py-[65px] lg:py-[100px]">
      <div className="mx-auto max-w-[900px] rounded-[16px] border border-[#E5E5DC] bg-white p-8 sm:p-14">
        <p className="font-heading text-[13px] font-medium uppercase tracking-[1px] text-[#86898C]">
          LAST UPDATED: AUGUST 17, 2026
        </p>
        <p className="mt-4 font-sans text-[16px] leading-[26px] text-[#86898C]">
          Pawparazzi (&quot;we,&quot; &quot;our,&quot; or &quot;us&quot;)
          respects your privacy and is committed to protecting the information
          you share with us. This Privacy Policy explains how we collect, use,
          and safeguard your information when you visit our website and use our
          services.
        </p>

        <div className="article-prose mt-8 [&_h2]:font-heading [&_h2]:text-[20px] [&_h2]:font-medium [&_h2]:text-[#2A1E1B]">
          <h2>Information We Collect</h2>
          <p>We may collect information that you provide directly to us when you:</p>
          <ul>
            <li>Contact us through our website</li>
            <li>Submit an inquiry or request</li>
            <li>Subscribe to communications from us</li>
            <li>Purchase or interact with our products and services</li>
            <li>Participate in promotions, surveys, or other activities</li>
          </ul>
          <p>
            This information may include your name, email address, phone number,
            shipping or billing information, and any other information you
            choose to provide.
          </p>
          <p>
            We may also automatically collect certain technical information when
            you visit our website, including your IP address, browser type,
            operating system, referring URLs, and usage data.
          </p>

          <h2>How We Use Your Information</h2>
          <p>We may use the information we collect to:</p>
          <ul>
            <li>Respond to your inquiries and requests</li>
            <li>Process and fulfill orders or services</li>
            <li>Communicate with you about your account, orders, or interactions with us</li>
            <li>Provide customer support</li>
            <li>Improve our website, products, and services</li>
            <li>Understand how visitors use our website</li>
            <li>Prevent fraud, misuse, or unauthorized activity</li>
            <li>Comply with applicable legal and regulatory requirements</li>
            <li>
              Send marketing or promotional communications where permitted and,
              where required, with your consent
            </li>
          </ul>
          <p>We do not sell, trade, or rent your personal information to third parties.</p>
          <p>
            We may share information with trusted service providers who help us
            operate our website, process transactions, provide services, or
            conduct our business, subject to confidentiality obligations.
          </p>

          <h2>Cookies and Tracking Technologies</h2>
          <p>
            Our website may use essential cookies and similar technologies to
            provide basic functionality and maintain website performance. We may
            also use analytics technologies to understand how visitors interact
            with our website and improve user experience. You can manage or
            disable cookies through your browser settings.
          </p>

          <h2>Data Security</h2>
          <p>
            We use reasonable technical and organizational measures designed to
            protect your personal information against unauthorized access,
            alteration, disclosure, or destruction. However, no method of
            transmitting or storing information over the Internet is completely
            secure.
          </p>

          <h2>Data Retention</h2>
          <p>
            We retain personal information only for as long as reasonably
            necessary to fulfill the purposes for which it was collected, provide
            our services, maintain business records, or comply with legal
            obligations.
          </p>

          <h2>Your Rights</h2>
          <p>Depending on your location and applicable law, you may have the right to:</p>
          <ul>
            <li>Access the personal information we hold about you</li>
            <li>Request correction or updating of inaccurate information</li>
            <li>Request deletion of your personal information</li>
            <li>Withdraw consent where processing is based on consent</li>
            <li>Opt out of certain marketing communications</li>
            <li>Request information about how your personal information is processed</li>
          </ul>
          <p>
            If you are located in the European Economic Area (EEA), you may have
            additional rights under the General Data Protection Regulation (GDPR).
          </p>

          <h2>Third-Party Links</h2>
          <p>
            Our website may contain links to third-party websites, services, or
            platforms. Pawparazzi is not responsible for the privacy practices,
            security, or content of third-party websites.
          </p>

          <h2>Content &amp; Image Protection</h2>
          <p>
            All content available on the Pawparazzi website, including text,
            graphics, logos, icons, photographs, images, videos, product
            descriptions, and visual elements, is the intellectual property of
            Pawparazzi or used with proper licensing.
          </p>
          <p>Unless expressly permitted by Pawparazzi in writing, you may not:</p>
          <ul>
            <li>Copy, reproduce, or redistribute website content</li>
            <li>Download or reproduce our images, graphics, or visual assets for commercial or unauthorized use</li>
            <li>Republish or substantially reproduce our product descriptions or written content</li>
            <li>Use our content, images, logo, brand name, or visual identity without prior authorization</li>
            <li>Reproduce or replicate our website&apos;s design or visual elements</li>
            <li>Extract or use our content for unauthorized commercial purposes, automated systems, datasets, or AI model training</li>
            <li>Hotlink, embed, or otherwise use our image or media assets without permission</li>
          </ul>
          <p>
            If you wish to reference, reproduce, or repurpose any content from
            the Pawparazzi website, please obtain prior written permission by
            contacting us at{" "}
            <a href="mailto:csm@pawparazzistore.com">csm@pawparazzistore.com</a>.
          </p>

          <h2>Changes to This Privacy Policy</h2>
          <p>
            We may update this Privacy Policy from time to time to reflect
            changes in our practices, services, technology, or applicable legal
            requirements.
          </p>

          <h2>Contact Us</h2>
          <p>
            If you have questions, concerns, or requests regarding this Privacy
            Policy or the handling of your personal information, please contact us:
          </p>
          <p>
            <strong>Email:</strong>{" "}
            <a href="mailto:csm@pawparazzistore.com">csm@pawparazzistore.com</a>
          </p>
          <ul>
            <li>{LOCATIONS[0].address}</li>
            <li>{LOCATIONS[1].address}</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
