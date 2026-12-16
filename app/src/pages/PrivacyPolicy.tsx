import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import Navigation from '../components/Navigation';

interface SectionProps {
  title: string;
  children: React.ReactNode;
}

function Section({ title, children }: SectionProps) {
  return (
    <div className="mb-10">
      <h2
        className="font-display text-arena-gold font-semibold mb-4"
        style={{ fontSize: 'clamp(16px, 1.5vw, 20px)', letterSpacing: '0.06em' }}
      >
        {title}
      </h2>
      <div
        className="border-t border-arena-gold/20 pt-4 text-arena-gray-blue leading-relaxed space-y-3"
        style={{ fontSize: 'clamp(13px, 1vw, 15px)' }}
      >
        {children}
      </div>
    </div>
  );
}

export default function PrivacyPolicy() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="relative bg-arena-navy min-h-screen">
      <div className="grain-overlay" aria-hidden="true" />
      <Navigation />

      <main className="relative z-10 max-w-4xl mx-auto px-6 pt-32 pb-24">
        {/* Header */}
        <div className="mb-12 text-center">
          <span
            className="font-mono text-arena-gold text-xs tracking-widest uppercase"
            style={{ letterSpacing: '0.2em' }}
          >
            Legal
          </span>
          <h1
            className="font-display text-arena-cream font-bold mt-3"
            style={{ fontSize: 'clamp(28px, 4vw, 52px)', lineHeight: 1.1, letterSpacing: '0.08em' }}
          >
            Privacy Policy
          </h1>
          <p className="mt-3 text-arena-gray-blue text-sm font-mono tracking-widest">
            Effective Date: May 2026
          </p>
        </div>

        {/* Content card */}
        <div className="bg-arena-navy-light border border-arena-gold/15 rounded-2xl p-8 md:p-12"
          style={{ boxShadow: '0 24px 64px rgba(0,0,0,0.5)' }}
        >
          <p className="text-arena-gray-blue leading-relaxed mb-10" style={{ fontSize: 'clamp(13px, 1vw, 15px)' }}>
            REI Arena ("we," "us," or "our") is committed to protecting your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit <strong className="text-arena-cream">reiarena.com</strong> and engage with our mentorship community services. Please read this policy carefully. By using our site, you agree to the practices described here.
          </p>

          <Section title="1. Information We Collect">
            <p><strong className="text-arena-cream">Information You Provide Directly:</strong> When you fill out a contact form, apply for membership, or otherwise communicate with us, we collect:</p>
            <ul className="list-disc list-inside space-y-1 pl-2">
              <li>Full name (first and last)</li>
              <li>Email address</li>
              <li>Phone number</li>
              <li>Message content and any other information you voluntarily submit</li>
            </ul>
            <p><strong className="text-arena-cream">Automatically Collected Information:</strong> When you visit our site, we and our service providers may automatically collect:</p>
            <ul className="list-disc list-inside space-y-1 pl-2">
              <li>IP address and general geolocation data</li>
              <li>Browser type and operating system</li>
              <li>Pages visited, time spent, and referring URLs</li>
              <li>Device identifiers and cookie data</li>
            </ul>
          </Section>

          <Section title="2. How We Use Your Information">
            <p>We use the information we collect for the following purposes:</p>
            <ul className="list-disc list-inside space-y-1 pl-2">
              <li><strong className="text-arena-cream">Respond to inquiries</strong> — to contact you regarding your questions, applications, or membership interest</li>
              <li><strong className="text-arena-cream">Provide services</strong> — to onboard you into the appropriate membership tier (Contender, Challenger, or Champion) and deliver mentorship and educational content</li>
              <li><strong className="text-arena-cream">Marketing communications</strong> — to send newsletters, program updates, and promotional materials (you may opt out at any time)</li>
              <li><strong className="text-arena-cream">Community management</strong> — to manage your membership, track engagement, and maintain our community standards</li>
              <li><strong className="text-arena-cream">Site improvement</strong> — to analyze usage patterns and improve our website experience</li>
              <li><strong className="text-arena-cream">Legal compliance</strong> — to comply with applicable laws, regulations, and legal processes</li>
            </ul>
          </Section>

          <Section title="3. Third-Party Services">
            <p>We share your information with the following third-party service providers as necessary to operate our business:</p>
            <ul className="list-disc list-inside space-y-1 pl-2">
              <li>
                <strong className="text-arena-cream">GoHighLevel (GHL)</strong> — our CRM and marketing automation platform. When you submit a form on our site, your contact information is transmitted to GoHighLevel for contact management, follow-up communications, and membership tracking. GoHighLevel's privacy practices are governed by their own privacy policy.
              </li>
              <li>
                <strong className="text-arena-cream">Cloudflare</strong> — our website hosting, security, and content delivery network provider. Cloudflare processes network traffic and may collect IP addresses and request metadata for security and performance purposes.
              </li>
            </ul>
            <p>We do not sell your personal information to third parties. We do not share your data with advertisers or data brokers.</p>
          </Section>

          <Section title="4. Cookie Policy">
            <p>Our website uses cookies and similar tracking technologies to enhance your browsing experience. Cookies are small data files stored on your device.</p>
            <p><strong className="text-arena-cream">Types of cookies we use:</strong></p>
            <ul className="list-disc list-inside space-y-1 pl-2">
              <li><strong className="text-arena-cream">Essential cookies</strong> — required for basic site functionality and security</li>
              <li><strong className="text-arena-cream">Analytics cookies</strong> — help us understand how visitors interact with our site (aggregated, non-identifiable)</li>
              <li><strong className="text-arena-cream">Preference cookies</strong> — remember your settings and preferences</li>
            </ul>
            <p>You can control cookies through your browser settings. Disabling cookies may affect certain site features. Most modern browsers allow you to refuse cookies or alert you when cookies are being sent.</p>
          </Section>

          <Section title="5. Data Retention">
            <p>We retain your personal information for as long as necessary to fulfill the purposes described in this policy, maintain our business records, and comply with applicable laws. Contact inquiries are typically retained for 3 years. Active member data is retained for the duration of membership plus 2 years.</p>
          </Section>

          <Section title="6. Your Rights">
            <p>You have the following rights regarding your personal information:</p>
            <ul className="list-disc list-inside space-y-1 pl-2">
              <li><strong className="text-arena-cream">Access</strong> — request a copy of the personal data we hold about you</li>
              <li><strong className="text-arena-cream">Correction</strong> — request correction of inaccurate or incomplete data</li>
              <li><strong className="text-arena-cream">Deletion</strong> — request deletion of your personal data, subject to legal retention obligations</li>
              <li><strong className="text-arena-cream">Opt-out of marketing</strong> — unsubscribe from marketing emails at any time via the unsubscribe link in any email, or by contacting us directly</li>
              <li><strong className="text-arena-cream">Data portability</strong> — request a portable copy of your data in a common format</li>
            </ul>
            <p>To exercise any of these rights, contact us at <a href="mailto:hello@reiarena.com" className="text-arena-gold hover:text-arena-gold-light transition-colors">hello@reiarena.com</a> with your full name and request. We will respond within 30 days.</p>
          </Section>

          <Section title="7. Data Security">
            <p>We implement reasonable technical and organizational measures to protect your personal information from unauthorized access, disclosure, alteration, or destruction. These measures include HTTPS encryption, access controls, and secure third-party processors. However, no transmission over the internet is 100% secure, and we cannot guarantee absolute security.</p>
          </Section>

          <Section title="8. Children's Privacy">
            <p>Our services are not directed to individuals under 18 years of age. We do not knowingly collect personal information from minors. If we become aware that a minor has provided us personal data, we will take steps to delete it promptly.</p>
          </Section>

          <Section title="9. Changes to This Policy">
            <p>We may update this Privacy Policy from time to time. Changes will be posted on this page with an updated effective date. We encourage you to review this policy periodically. Continued use of our site following any changes constitutes your acceptance of the revised policy.</p>
          </Section>

          <Section title="10. Contact Us">
            <p>If you have questions, concerns, or requests regarding this Privacy Policy, please contact us:</p>
            <div className="mt-2 pl-2 space-y-1">
              <p><strong className="text-arena-cream">REI Arena</strong></p>
              <p>Email: <a href="mailto:hello@reiarena.com" className="text-arena-gold hover:text-arena-gold-light transition-colors">hello@reiarena.com</a></p>
              <p>Phone: <a href="tel:+17043101280" className="text-arena-gold hover:text-arena-gold-light transition-colors">(704) 310-1280</a></p>
            </div>
          </Section>
        </div>

        {/* Back link */}
        <div className="mt-10 text-center">
          <Link
            to="/"
            className="font-mono text-xs text-arena-gold tracking-widest uppercase hover:text-arena-gold-light transition-colors"
          >
            ← Back to REI Arena
          </Link>
        </div>
      </main>

      {/* Footer */}
      <footer className="relative z-10 border-t border-arena-gold/10 py-8">
        <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <span className="font-display text-arena-gold text-sm tracking-widest">REI ARENA</span>
          <div className="flex items-center gap-6">
            <Link to="/privacy-policy" className="text-arena-gold text-sm font-mono tracking-widest">Privacy</Link>
            <Link to="/terms-and-conditions" className="text-arena-gray-blue text-sm hover:text-arena-gold transition-colors">Terms</Link>
          </div>
          <p className="text-arena-gray-blue/60 text-sm text-center">© 2026 The REI Arena, LLC<span className="mx-2">·</span>Charlotte, NC</p>
        </div>
      </footer>
    </div>
  );
}
