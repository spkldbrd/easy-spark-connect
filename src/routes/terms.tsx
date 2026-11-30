import { createFileRoute, Link } from "@tanstack/react-router";
import { LegalPage } from "@/components/site/LegalPage";
import { buildSeo } from "@/lib/seo";

export const Route = createFileRoute("/terms")({
  head: () => buildSeo({ title: "Website Terms", description: "Digital Solution website terms for inquiries, pricing estimates, third-party links, and service information. Separate signed agreements govern client services.", path: "/terms", jsonLd: { "@context": "https://schema.org", "@type": "WebPage", name: "Digital Solution Website Terms", url: "https://digitalsolution.com/terms" } }),
  component: TermsPage,
});

function TermsPage() {
  return <LegalPage title="Website terms" subtitle="Plain-language terms for using our website, sending an inquiry, and reviewing service information.">
    <p>This website is operated by Central Coast Digital Solution, LLC, doing business as Digital Solution, at 7700 Santa Ynez Ave, Atascadero, CA 93422. These terms describe website use. A separate signed agreement governs any IT, cybersecurity, cloud, or other services you purchase.</p>
    <h2>Information, not a service agreement</h2>
    <p>Website descriptions help you understand our services. They are not a promise that every feature is included in every plan or that a response time applies to every situation. Your agreement defines scope, hours, response arrangements, responsibilities, and fees. Security and compliance information is general information, not legal advice or a certification.</p>
    <h2>Pricing estimates and inquiries</h2>
    <p>Calculator results and displayed prices are estimates based on the information selected. Final pricing and scope follow a review of your environment and a network audit. Sending a contact form or pricing inquiry does not place an order, create a service contract, or guarantee availability.</p>
    <p>Provide accurate contact details so we can respond. Do not include passwords, payment card numbers, medical records, or other sensitive information in general inquiry fields. Our forms collect contact and inquiry details, and the pricing form includes selected plan and calculator information.</p>
    <h2>Payments and third-party services</h2>
    <p>Our payment page directs you to PayPal. Confirm the recipient, invoice details, and amount on PayPal before paying. PayPal processes your payment under its own terms; this website does not collect card details. Third-party sites, downloads, applications, and links have their own terms and privacy practices.</p>
    <h2>Acceptable use</h2>
    <p>Use the website lawfully. Do not attempt to access systems without permission, interfere with the site, submit spam or malicious files, impersonate another person, or misuse the forms. We may take reasonable steps to protect the site and its users.</p>
    <h2>Website content and availability</h2>
    <p>We aim to keep website information accurate and useful, but content can change and errors or interruptions can occur. Verify important details with our team before relying on them. No website description guarantees uninterrupted operation, complete protection from security incidents, or a particular business result.</p>
    <p>Our original website materials belong to Digital Solution or their respective owners. Third-party names and marks belong to their owners. Contact us before reproducing our materials for commercial use.</p>
    <h2>Privacy, cookies, and email delivery</h2>
    <p>Our <Link to="/privacy">privacy policy</Link> explains contact and pricing form information, SMTP2GO email delivery, Google Analytics, reCAPTCHA, Lovable's cookie-free visitor analytics, the necessary hosting cookie, external resources, our no-sale policy for inquiry information, and California privacy requests.</p>
    <p>Lovable's analytics uses no cookies, stores nothing on your device, does not keep IP addresses, and does not identify visitors. It records pages visited, referral sources, country, browser, operating system, device type, time on page, page speed, errors, and button or link clicks. We record clicks and other actions for every visitor, unless your browser sends a Global Privacy Control signal. We count basic visit statistics for every visitor: pages visited, time on page, page speed and errors. This uses no cookies and doesn't identify you.</p>
    <p>Detailed analytics data is kept for 90 days and daily summaries for a year. Lovable collects this data for us. <a href="https://lovable.dev/privacy" target="_blank" rel="noreferrer">Lovable's privacy policy</a> explains how it handles it.</p>
    <p>Our hosting provider sets one strictly necessary cookie. It makes sure every page you load comes from the same version of the site. It holds no information about you and expires within 7 days. Google Analytics and reCAPTCHA have separate cookie and data practices described in our privacy policy.</p>
    <h2>Questions and updates</h2>
    <p>Contact <a href="mailto:hello@digitalsolution.com">hello@digitalsolution.com</a> or <a href="tel:+18054664722">805-466-4722</a> with questions about these terms or website content. California and applicable federal law may provide rights that these website terms do not remove. Any signed service agreement takes precedence for the services it covers.</p>
  </LegalPage>;
}