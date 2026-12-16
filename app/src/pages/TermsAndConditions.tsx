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

export default function TermsAndConditions() {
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
            Terms & Conditions
          </h1>
          <p className="mt-3 text-arena-gray-blue text-sm font-mono tracking-widest">
            Effective Date: May 2026
          </p>
        </div>

        {/* Content card */}
        <div
          className="bg-arena-navy-light border border-arena-gold/15 rounded-2xl p-8 md:p-12"
          style={{ boxShadow: '0 24px 64px rgba(0,0,0,0.5)' }}
        >
          <p className="text-arena-gray-blue leading-relaxed mb-10" style={{ fontSize: 'clamp(13px, 1vw, 15px)' }}>
            Welcome to REI Arena. These Terms and Conditions ("Terms") govern your access to and use of the REI Arena website at <strong className="text-arena-cream">reiarena.com</strong> and all related services, programs, and community offerings (collectively, the "Services"). By accessing our site or enrolling in any program, you agree to be bound by these Terms. If you do not agree, please do not use our Services.
          </p>

          <Section title="1. Acceptance of Terms">
            <p>By accessing or using any portion of our website or Services, you acknowledge that you have read, understood, and agree to be legally bound by these Terms and our Privacy Policy, which is incorporated herein by reference. These Terms apply to all visitors, users, members, and others who access or use the Services.</p>
            <p>We reserve the right to modify these Terms at any time. Changes become effective upon posting to this page. Continued use of the Services after changes are posted constitutes acceptance of the revised Terms.</p>
          </Section>

          <Section title="2. Description of Services">
            <p>REI Arena provides real estate investment mentorship, education, and community access through a tiered membership model. Our Services include:</p>
            <ul className="list-disc list-inside space-y-1 pl-2">
              <li>Live and recorded educational content covering real estate investment strategies</li>
              <li>Deal analysis sessions and review of real-world transactions</li>
              <li>Community access for networking with other investors</li>
              <li>Mentorship and coaching from experienced real estate investors</li>
              <li>Access to playbooks, templates, checklists, and other educational resources</li>
              <li>Weekly accountability check-ins and group sessions</li>
            </ul>
            <p>The scope and availability of specific services depends on your membership tier.</p>
          </Section>

          <Section title="3. Membership Tiers">
            <p>REI Arena offers three membership tiers. The features and access levels associated with each tier are subject to change with reasonable notice:</p>

            <div className="space-y-4 mt-2">
              <div className="border-l-2 border-arena-gold/40 pl-4">
                <p className="font-display text-arena-cream text-sm tracking-wide">THE CONTENDER — Startup Level</p>
                <p className="mt-1">Entry-level membership providing weekly insights, community access, and foundational real estate education. Designed for investors starting their journey.</p>
              </div>
              <div className="border-l-2 border-arena-gold/40 pl-4">
                <p className="font-display text-arena-cream text-sm tracking-wide">THE CHALLENGER — Coaching Program</p>
                <p className="mt-1">Mid-tier membership offering live workshops, deal reviews, direct mentorship, and access to a curriculum designed for active investors looking to scale their results.</p>
              </div>
              <div className="border-l-2 border-arena-gold/40 pl-4">
                <p className="font-display text-arena-cream text-sm tracking-wide">THE CHAMPION — Accelerator</p>
                <p className="mt-1">Premium membership providing 1:1 mentorship, complete investment systems, white-glove support, and access to exclusive resources for serious investors building real estate portfolios at scale.</p>
              </div>
            </div>

            <p className="mt-3">Specific pricing, billing cycles, and tier features will be provided at the time of enrollment. REI Arena reserves the right to modify tier offerings with reasonable advance notice to existing members.</p>
          </Section>

          <Section title="4. Payment and Refund Policy">
            <p><strong className="text-arena-cream">Payment:</strong> Membership fees are due as specified at enrollment. All fees are in U.S. dollars. By providing payment information, you authorize REI Arena or its payment processor to charge the applicable fees.</p>
            <p><strong className="text-arena-cream">Refunds:</strong> Due to the digital and educational nature of our services, all sales are generally final. However, we evaluate refund requests on a case-by-case basis. To request a refund, contact us at <a href="mailto:hello@reiarena.com" className="text-arena-gold hover:text-arena-gold-light transition-colors">hello@reiarena.com</a> within 7 days of your initial purchase. Refunds, if approved, will be processed to the original payment method within 10 business days.</p>
            <p><strong className="text-arena-cream">Cancellations:</strong> You may cancel your membership at any time. Cancellations take effect at the end of the current billing period. No prorated refunds are provided for mid-period cancellations unless otherwise agreed in writing.</p>
          </Section>

          <Section title="5. Not Financial or Legal Advice">
            <p className="text-arena-cream font-semibold">IMPORTANT DISCLAIMER: REI Arena provides educational and mentorship content for informational purposes only. Nothing on our website or within our programs constitutes financial advice, investment advice, legal advice, or tax advice.</p>
            <p>Real estate investment involves significant risk, including the potential loss of capital. Past performance of any strategy or investment discussed is not indicative of future results. All investment decisions should be made in consultation with qualified financial, legal, and tax professionals who understand your individual circumstances.</p>
            <p>By participating in our programs, you acknowledge that you are solely responsible for your investment decisions and that REI Arena is not liable for any financial outcomes resulting from your use of our educational content.</p>
          </Section>

          <Section title="6. Intellectual Property">
            <p>All content available through REI Arena, including but not limited to text, graphics, videos, playbooks, templates, logos, course materials, and the REI Arena name and brand, is the exclusive property of REI Arena and is protected by applicable copyright, trademark, and intellectual property laws.</p>
            <p><strong className="text-arena-cream">Permitted use:</strong> You are granted a limited, non-exclusive, non-transferable license to access and use the content for your personal, non-commercial educational purposes as a member.</p>
            <p><strong className="text-arena-cream">Prohibited use:</strong> You may not copy, reproduce, distribute, sell, sublicense, publicly display, or create derivative works from any REI Arena content without prior written permission. You may not share your membership credentials or allow others to access member-only content through your account.</p>
          </Section>

          <Section title="7. User Conduct">
            <p>As a member of the REI Arena community, you agree to:</p>
            <ul className="list-disc list-inside space-y-1 pl-2">
              <li>Treat all community members, mentors, and staff with respect and professionalism</li>
              <li>Not harass, threaten, defame, or engage in discriminatory behavior toward any person</li>
              <li>Not share false, misleading, or harmful information within the community</li>
              <li>Not promote competing services or solicit other members for personal commercial gain without authorization</li>
              <li>Not attempt to circumvent access controls, reverse-engineer, or interfere with our systems</li>
              <li>Not use the community platform for spam, phishing, or any illegal activity</li>
            </ul>
            <p>Violations of these conduct standards may result in immediate termination of membership without refund, at our sole discretion.</p>
          </Section>

          <Section title="8. Limitation of Liability">
            <p>TO THE MAXIMUM EXTENT PERMITTED BY APPLICABLE LAW, REI ARENA AND ITS OWNERS, EMPLOYEES, MENTORS, AND AFFILIATES SHALL NOT BE LIABLE FOR ANY INDIRECT, INCIDENTAL, SPECIAL, CONSEQUENTIAL, OR PUNITIVE DAMAGES, INCLUDING LOST PROFITS, LOSS OF DATA, OR INVESTMENT LOSSES, ARISING FROM YOUR USE OF OR INABILITY TO USE OUR SERVICES.</p>
            <p>IN NO EVENT SHALL REI ARENA'S TOTAL LIABILITY TO YOU FOR ALL CLAIMS RELATED TO THE SERVICES EXCEED THE TOTAL AMOUNT PAID BY YOU TO REI ARENA IN THE 12 MONTHS PRECEDING THE CLAIM.</p>
            <p>Some jurisdictions do not allow the exclusion or limitation of certain damages, so the above limitations may not apply to you in full.</p>
          </Section>

          <Section title="9. Indemnification">
            <p>You agree to indemnify, defend, and hold harmless REI Arena and its officers, members, employees, and agents from any claims, liabilities, damages, losses, and expenses (including reasonable attorneys' fees) arising out of or in connection with: (a) your use of the Services; (b) your violation of these Terms; (c) your violation of any third-party rights; or (d) any investment decision you make based on content accessed through our Services.</p>
          </Section>

          <Section title="10. Governing Law and Dispute Resolution">
            <p>These Terms shall be governed by and construed in accordance with the laws of the State of <strong className="text-arena-cream">North Carolina</strong>, without regard to its conflict of law provisions.</p>
            <p>Any dispute arising from these Terms or your use of the Services shall first be subject to good-faith negotiation. If unresolved, disputes shall be submitted to binding arbitration in Mecklenburg County, North Carolina, under the rules of the American Arbitration Association. You waive any right to participate in class action litigation or class-wide arbitration.</p>
          </Section>

          <Section title="11. Termination">
            <p>REI Arena reserves the right to suspend or terminate your access to the Services at any time, with or without cause, and with or without notice, including for violations of these Terms. Upon termination, your right to access member content ceases immediately. Provisions that by their nature should survive termination (including disclaimers, limitations of liability, and governing law) shall survive.</p>
          </Section>

          <Section title="12. Entire Agreement">
            <p>These Terms, together with our Privacy Policy, constitute the entire agreement between you and REI Arena regarding your use of our Services and supersede all prior agreements, understandings, or representations. If any provision of these Terms is found to be unenforceable, the remaining provisions will remain in full force and effect.</p>
          </Section>

          <Section title="13. Contact Us">
            <p>If you have any questions about these Terms and Conditions, please contact us:</p>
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
            <Link to="/privacy-policy" className="text-arena-gray-blue text-sm hover:text-arena-gold transition-colors">Privacy</Link>
            <Link to="/terms-and-conditions" className="text-arena-gold text-sm font-mono tracking-widest">Terms</Link>
          </div>
          <p className="text-arena-gray-blue/60 text-sm text-center">© 2026 The REI Arena, LLC<span className="mx-2">·</span>Charlotte, NC</p>
        </div>
      </footer>
    </div>
  );
}
