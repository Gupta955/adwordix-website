import { siteConfig } from "@/config/site";

/**
 * LEGAL COPY — a sensible starting template that reflects how this website
 * actually handles data. ⚠️ Have it reviewed by a qualified lawyer for your
 * jurisdictions (e.g. India DPDP Act 2023, UK/EU GDPR, CCPA) before launch.
 */
const c = siteConfig.contact;
export const LEGAL_UPDATED = "2026-12-01";

export const privacyHtml = `
<p>This Privacy Policy explains how ${siteConfig.legalName} ("${siteConfig.name}", "we", "us") collects, uses and protects personal information when you visit ${siteConfig.url} or contact us.</p>
<h2>Information we collect</h2>
<ul>
<li><strong>Information you provide:</strong> when you request an audit, send a message, apply for a partnership or subscribe to our newsletter, we collect the details you enter — such as your name, email address, phone number, company, website URL, country, services of interest and message.</li>
<li><strong>Technical information:</strong> when you submit a form we record your IP address, browser user agent, the page you submitted from and the time, to prevent spam and abuse.</li>
<li><strong>Analytics:</strong> this website does not currently use advertising or analytics cookies. If we introduce analytics, we will update this policy and our <a href="/cookie-policy/">Cookie Policy</a> and request consent where required.</li>
</ul>
<h2>How we use information</h2>
<ul>
<li>To respond to your enquiry, prepare audits and proposals, and provide our services.</li>
<li>To send newsletters you have subscribed to (you can unsubscribe at any time).</li>
<li>To protect our website from spam, fraud and abuse.</li>
<li>To meet legal and regulatory obligations.</li>
</ul>
<h2>Legal bases</h2>
<p>Where applicable law requires a legal basis, we rely on your consent, our legitimate interests in responding to business enquiries and operating our website securely, and steps taken at your request before entering into a contract.</p>
<h2>Sharing</h2>
<p>We do not sell personal information. We share it only with service providers who help us operate — for example email delivery, hosting and CRM providers — under contracts that require them to protect it, or where required by law. For white-label partners, we never contact or market to your end clients.</p>
<h2>International transfers</h2>
<p>We work with clients in several countries and our service providers may process data outside your country. Where required, we use appropriate safeguards for such transfers.</p>
<h2>Retention</h2>
<p>We keep enquiry data for as long as needed to respond and maintain business records, typically no longer than 24 months after our last interaction unless a longer period is required by law or an ongoing contract.</p>
<h2>Your rights</h2>
<p>Depending on where you live, you may have the right to access, correct, delete or restrict use of your personal information, to withdraw consent and to complain to a data protection authority. To exercise these rights, email <a href="mailto:${c.email}">${c.email}</a>.</p>
<h2>Security</h2>
<p>We use reasonable technical and organisational measures, including encrypted connections (HTTPS), validation of all submitted data and restricted access, to protect your information.</p>
<h2>Children</h2>
<p>Our services are intended for businesses and are not directed to children.</p>
<h2>Changes</h2>
<p>We may update this policy from time to time. The "last updated" date above shows when it last changed.</p>
<h2>Contact</h2>
<p>${siteConfig.legalName}, ${[c.address.street, c.address.city, c.address.countryName].filter(Boolean).join(", ")}. Email: <a href="mailto:${c.email}">${c.email}</a>.</p>
`;

export const termsHtml = `
<p>These Terms and Conditions govern your use of ${siteConfig.url} (the "Website"), operated by ${siteConfig.legalName}. By using the Website you agree to these terms.</p>
<h2>Use of the Website</h2>
<p>You may use the Website for lawful purposes only. You must not attempt to disrupt the Website, access it by automated means that place unreasonable load on it, submit false information through our forms or use it to send unsolicited communications.</p>
<h2>Information on the Website</h2>
<p>Content on the Website, including blog articles, guides and examples, is provided for general information. It does not constitute professional advice for your specific situation. Case studies marked as samples are illustrative templates and do not describe real client results.</p>
<h2>No guarantees of rankings</h2>
<p>Search engines and AI platforms operate independently and change their systems frequently. While we apply professional skill and care, we do not guarantee specific rankings, traffic, citations or revenue outcomes.</p>
<h2>Services</h2>
<p>Any services we provide are governed by a separate written proposal or agreement. If there is a conflict between that agreement and these terms, the agreement prevails.</p>
<h2>Intellectual property</h2>
<p>The Website's design, text, graphics and code are owned by or licensed to ${siteConfig.name}. You may share links to our pages but may not reproduce substantial parts of the Website without permission. Third-party names and trademarks referenced on the Website belong to their respective owners and their mention does not imply affiliation or endorsement.</p>
<h2>Third-party links</h2>
<p>The Website links to third-party sites and tools. We are not responsible for their content or practices.</p>
<h2>Limitation of liability</h2>
<p>To the fullest extent permitted by law, ${siteConfig.name} is not liable for indirect or consequential losses arising from your use of the Website. Nothing in these terms limits liability that cannot be limited by law.</p>
<h2>Governing law</h2>
<p>These terms are governed by the laws of India, and the courts of ${c.address.city} shall have jurisdiction, unless mandatory local law provides otherwise.</p>
<h2>Contact</h2>
<p>Questions about these terms: <a href="mailto:${c.email}">${c.email}</a>.</p>
`;

export const cookieHtml = `
<p>This Cookie Policy explains how ${siteConfig.name} uses cookies and similar technologies on ${siteConfig.url}.</p>
<h2>What are cookies?</h2>
<p>Cookies are small text files stored on your device by websites you visit. Similar technologies include local storage and pixels.</p>
<h2>Cookies we use</h2>
<p>At present this Website uses <strong>no advertising, analytics or tracking cookies</strong>. Our hosting provider may set strictly necessary cookies for security and load balancing. These are required for the Website to function and do not require consent.</p>
<h2>If we add analytics</h2>
<p>If we introduce analytics or marketing tools in future, we will list them here with their purpose and duration, and where required by law we will ask for your consent before setting them.</p>
<h2>Managing cookies</h2>
<p>You can block or delete cookies in your browser settings. Blocking strictly necessary cookies may affect how the Website works.</p>
<h2>Contact</h2>
<p>Questions about cookies: <a href="mailto:${c.email}">${c.email}</a>. See also our <a href="/privacy-policy/">Privacy Policy</a>.</p>
`;
