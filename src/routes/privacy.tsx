import { createFileRoute, Link } from "@tanstack/react-router";
import { LegalPage } from "@/components/site/LegalPage";
import { buildSeo } from "@/lib/seo";

export const Route = createFileRoute("/privacy")({
  head: () => buildSeo({ title: "Privacy Policy", description: "How Digital Solution handles website inquiries, pricing forms, analytics, cookies, and California privacy requests. Contact our Atascadero team with questions.", path: "/privacy", jsonLd: { "@context": "https://schema.org", "@type": "WebPage", name: "Digital Solution Privacy Policy", url: "https://digitalsolution.com/privacy" } }),
  component: PrivacyPage,
});

function PrivacyPage() {
  return <LegalPage title="Privacy policy" subtitle="What we collect on this website, why we use it, and how to contact us about your information.">
    <p>This notice covers the Digital Solution website operated by Central Coast Digital Solution, LLC, at 7700 Santa Ynez Ave, Atascadero, CA 93422. It describes website activity and inquiries, not the handling of client systems under a separate service agreement.</p>
    <h2>Information you provide</h2>
    <p>Our contact form collects your name, company, email address, phone number, and message. Name, email, and a message are required; company and phone are optional. Our pricing inquiry form collects your name, business, email, phone, optional message, and the plan and estimate details you selected, including your calculator summary. We use these details to respond, discuss services, and prepare or review an estimate.</p>
    <p>The pricing calculator does not ask for payment card details. If you use our payment page, you leave our site to complete checkout with PayPal. PayPal handles payment information under its own privacy terms; our website does not collect your card number.</p>
    <h2>Email delivery and service providers</h2>
    <p>Form inquiries are delivered to our team using SMTP2GO. SMTP2GO receives the contact information and message needed to deliver the email, along with delivery information. Replies and records of the inquiry may also be held in our business email systems. We use service providers for website hosting, delivery, and security, and may disclose information when necessary to meet legal obligations or protect the website.</p>
    <p>We keep inquiry records as needed to respond, maintain business records, and meet applicable obligations. You can ask us about a record or request its deletion; some records may need to be retained for legitimate business or legal reasons.</p>
    <h2>Google Analytics</h2>
    <p>We use Google Analytics 4 to understand visits and engagement. Google receives information such as pages viewed, browser and device information, and interactions including successful form submissions, contact-link clicks, and calls to action. Our conversion events identify the form type, not the name, email, phone number, or message you entered.</p>
    <p>Google Analytics uses cookies, including cookies beginning with <code>_ga</code>, to distinguish browsers and measure usage. Google processes technical information about the connection. You can manage cookies in your browser or use Google's Analytics opt-out tools. See <a href="https://policies.google.com/privacy" target="_blank" rel="noreferrer">Google's privacy policy</a> for its handling of data. This website does not currently present a cookie-consent banner.</p>
    <h2>Spam prevention with reCAPTCHA</h2>
    <p>Our contact and pricing inquiry forms use Google reCAPTCHA to help prevent spam and abuse. Google may receive your IP address, browser and device details, and interaction signals, and may use cookies or other browser storage for this security service. Our server sends the verification token to Google before delivering an inquiry. Google's privacy policy and <a href="https://policies.google.com/terms" target="_blank" rel="noreferrer">terms of service</a> apply.</p>
    <h2>Basic visitor statistics and click tracking</h2>
    <p>Lovable's visitor analytics uses no cookies, stores nothing on your device, does not keep IP addresses, and does not identify you. It records pages visited, where visitors came from, their country, browser, operating system, and device type, how long they stay, how fast pages load, errors, and clicks on buttons and links.</p>
    <p>We record clicks and other actions for every visitor, unless your browser sends a Global Privacy Control signal. We count basic visit statistics for every visitor: pages visited, time on page, page speed and errors. This uses no cookies and doesn't identify you.</p>
    <p>Detailed data is kept for 90 days and daily summaries for a year. Lovable collects this data for us. <a href="https://lovable.dev/privacy" target="_blank" rel="noreferrer">Lovable's privacy policy</a> explains how it handles it. These cookie-free statistics are separate from Google Analytics and reCAPTCHA.</p>
    <h2>Hosting cookies and external resources</h2>
    <p>Our hosting provider sets one strictly necessary cookie. It makes sure every page you load comes from the same version of the site. It holds no information about you and expires within 7 days.</p>
    <p>The site loads fonts from Google Fonts and may load publicly hosted blog or payment-button images. The providers serving those resources receive technical connection information such as your IP address and browser request. Links to other websites, including PayPal and Splashtop, are governed by those providers' policies once you visit them.</p>
    <p>When a page is not found, our website records the requested path, referring page if available, and browser user-agent information in our Supabase-hosted error log. This helps us repair broken links and redirects. This operational logging is separate from the analytics described above.</p>
    <h2>No sale of personal information</h2>
    <p>We do not sell the personal information you submit in our inquiry forms. We use it to communicate with you and support our business relationship. Analytics and security providers process website data as described above; contact us if you have questions about their use or an applicable opt-out request.</p>
    <h2>California privacy requests</h2>
    <p>Depending on the law that applies to your information and our business, California residents may have rights to know or access personal information, request correction or deletion, and opt out of certain sale or sharing practices. We do not assume that every statutory right applies to every record. We will review your request, explain applicable limits, and may ask for enough information to verify your identity. We do not penalize you for making a privacy request.</p>
    <p>Email <a href="mailto:hello@digitalsolution.com">hello@digitalsolution.com</a>, call <a href="tel:+18054664722">805-466-4722</a>, or write to our Atascadero address above. Please do not send passwords, payment card numbers, medical records, or other sensitive details through our general contact form.</p>
    <p>See our <Link to="/terms">website terms</Link> for the use of information and estimates on this site.</p>
  </LegalPage>;
}