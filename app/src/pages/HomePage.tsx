import { useState } from 'react';
import { Phone, Mail, Send } from 'lucide-react';
import LeadModal, { type LeadModalConfig } from '../components/LeadModal';
import ConsentNote from '../components/ConsentNote';
import Reveal from '../components/Reveal';
import SiteFooter from '../components/SiteFooter';
import { TIER_LEADS } from '../lib/tiers';

const WEBHOOK_URL =
  'https://services.leadconnectorhq.com/hooks/xt5pVGEk9PsmvFkWLzDm/webhook-trigger/dc97915d-3814-4b2b-ba11-1fb7c0d23017';

const levels = [
  {
    name: 'The Contender',
    subtitle: 'Startup Level',
    image: '/portrait_contender.jpg',
    alt: 'Two contenders in leather armor, standing back to back with swords',
    points: [
      'Weekly insights',
      'Community access',
      'A mindset for your first battles',
      'Your first steps into the sand',
    ],
    cta: 'Join Free',
    lead: TIER_LEADS.contender,
  },
  {
    name: 'The Challenger',
    subtitle: 'Coaching Program',
    image: '/portrait_challenger.jpg',
    alt: 'Two challengers in steel armor and red cloaks, standing back to back with swords',
    points: [
      'Live workshops',
      'Real deal reviews',
      'Mentorship from investors who have already won',
      'Strategy after your first fights',
    ],
    cta: 'Apply Now',
    lead: TIER_LEADS.challenger,
  },
  {
    name: 'The Champion',
    subtitle: 'Accelerator',
    image: '/portrait_champion.jpg',
    alt: 'Two champions in steel armor and gold laurel crowns, standing back to back with swords',
    points: [
      '1:1 mentorship',
      'Complete systems',
      'White-glove support',
      'For serious builders scaling a portfolio',
    ],
    cta: 'Book a Call',
    lead: TIER_LEADS.champion,
  },
] as const;

const training = [
  {
    title: 'Live Deal Analysis',
    body: 'Watch real deals being analyzed in real time. Learn to spot opportunities and avoid costly mistakes.',
  },
  {
    title: 'Battle-Tested Playbooks',
    body: 'Access proven systems, checklists, and templates forged in the heat of real transactions.',
  },
  {
    title: 'Weekly Accountability',
    body: 'Stay on track with regular check-ins and a community that expects you to win.',
  },
];

type SubmitStatus = 'idle' | 'loading' | 'success' | 'error';

export default function HomePage() {
  const [modalConfig, setModalConfig] = useState<LeadModalConfig | null>(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', message: '' });
  const [status, setStatus] = useState<SubmitStatus>('idle');
  const [errorMsg, setErrorMsg] = useState('');

  const openModal = (config: LeadModalConfig) => {
    setModalConfig(config);
    setModalOpen(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');
    setErrorMsg('');

    const nameParts = formData.name.trim().split(/\s+/);
    const firstName = nameParts[0] ?? '';
    const lastName = nameParts.slice(1).join(' ');

    try {
      const res = await fetch(WEBHOOK_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          firstName,
          lastName,
          email: formData.email.trim(),
          phone: formData.phone.trim(),
          message: formData.message.trim(),
          tags: ['arena-contact'],
        }),
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      setStatus('success');
    } catch (err) {
      setStatus('error');
      setErrorMsg(err instanceof Error ? err.message : 'Something went wrong. Please try again.');
    }
  };

  return (
    <div className="bg-[#0E0E0C] text-[#F4F1EA]">
      <LeadModal config={modalConfig} isOpen={modalOpen} onClose={() => setModalOpen(false)} />

      <section id="hero" className="relative flex min-h-[100svh] items-end">
        <img
          src="/hero_tunnel.jpg"
          alt="Torchlit stone tunnel leading into the arena"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0E0E0C] via-[#0E0E0C]/75 to-[#0E0E0C]/35" />
        <div className="relative z-10 mx-auto w-full max-w-6xl px-5 pb-20 pt-32 md:px-8 md:pb-28">
          <p className="text-xs tracking-[0.28em] text-[#C4A46A] uppercase">The REI Arena</p>
          <h1 className="mt-5 max-w-3xl font-display text-[2.4rem] leading-[1.05] text-[#F4F1EA] sm:text-6xl md:text-7xl">
            Real estate mentorship for the ones who dare.
          </h1>
          <p className="mt-6 max-w-xl text-base text-[#E7E1D6] sm:text-lg">
            A mentorship community with three levels — Contender, Challenger, and Champion.
          </p>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <a
              href="#levels"
              className="rounded-md bg-[#C4A46A] px-6 py-3 text-center text-sm font-medium text-[#14120E] hover:bg-[#D4BC8A]"
            >
              Enter the Arena
            </a>
            <a
              href="#creed"
              className="rounded-md border border-[#C4A46A]/70 px-6 py-3 text-center text-sm text-[#C4A46A] hover:bg-[#C4A46A]/10"
            >
              Read our creed
            </a>
          </div>
        </div>
      </section>

      <section id="creed" className="border-t border-white/10 px-5 py-24 md:px-8 md:py-32">
        <Reveal className="mx-auto max-w-3xl text-center">
          <p className="text-xs tracking-[0.28em] text-[#C4A46A] uppercase">The creed</p>
          <h2 className="mt-6 font-display text-3xl leading-tight sm:text-5xl">
            It is not the critic who counts
          </h2>
          <p className="mt-8 text-base leading-relaxed text-[#D9D3C7] sm:text-lg">
            The credit belongs to the man actually in the arena—whose face is marred by dust,
            sweat, and blood; who strives valiantly; who comes up short again and again, because
            there is no effort without error and shortcoming; but who does actually strive to do
            the deeds...
          </p>
          <p className="mt-8 text-sm tracking-[0.2em] text-[#C4A46A] uppercase">Theodore Roosevelt</p>
        </Reveal>
      </section>

      <section id="levels" className="border-t border-white/10 px-5 py-24 md:px-8 md:py-32">
        <div className="mx-auto max-w-6xl">
          <Reveal>
            <p className="text-xs tracking-[0.28em] text-[#C4A46A] uppercase">The levels</p>
            <h2 className="mt-4 max-w-xl font-display text-3xl leading-tight sm:text-5xl">
              Three levels. One arena.
            </h2>
            <p className="mt-5 max-w-2xl text-[#C9C2B4]">
              Choose the rank that matches your fight. Each one meets you where you are.
            </p>
          </Reveal>

          <div className="mt-14 grid gap-8 lg:grid-cols-3">
            {levels.map((level) => (
              <Reveal key={level.name}>
                <article className="flex h-full flex-col overflow-hidden rounded-xl border border-white/10 bg-[#161614]">
                  <img src={level.image} alt={level.alt} className="h-64 w-full object-cover object-top" />
                  <div className="flex flex-1 flex-col p-6 md:p-8">
                    <h3 className="font-display text-2xl">{level.name}</h3>
                    <p className="mt-2 text-xs tracking-[0.18em] text-[#C4A46A] uppercase">{level.subtitle}</p>
                    <ul className="mt-6 flex-1 space-y-3 text-sm leading-relaxed text-[#D9D3C7]">
                      {level.points.map((point) => (
                        <li key={point} className="flex gap-3">
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#C4A46A]" aria-hidden="true" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                    <button
                      type="button"
                      onClick={() => openModal(level.lead)}
                      className="mt-8 w-full rounded-md bg-[#C4A46A] px-4 py-3 text-sm font-medium text-[#14120E] hover:bg-[#D4BC8A]"
                    >
                      {level.cta}
                    </button>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section id="training" className="border-t border-white/10 px-5 py-24 md:px-8 md:py-32">
        <div className="mx-auto max-w-6xl">
          <Reveal>
            <h2 className="max-w-2xl font-display text-3xl leading-tight sm:text-5xl">
              Train like your future depends on it.
            </h2>
            <p className="mt-5 max-w-2xl text-[#C9C2B4]">
              We don't teach theory. We teach execution—through live deal analysis, real market data, and relentless accountability.
            </p>
          </Reveal>
          <div className="mt-14 grid gap-10 md:grid-cols-3">
            {training.map((item) => (
              <Reveal key={item.title}>
                <h3 className="font-display text-xl">{item.title}</h3>
                <p className="mt-4 text-sm leading-relaxed text-[#C9C2B4]">{item.body}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section id="mentor" className="border-t border-white/10 px-5 py-24 md:px-8 md:py-32">
        <div className="mx-auto max-w-6xl">
          <Reveal>
            <div className="rounded-lg border-2 border-dashed border-[#C4A46A] bg-[#C4A46A]/10 px-5 py-4 text-center">
              <p className="font-display text-sm tracking-[0.28em] text-[#C4A46A]">PLACEHOLDER</p>
              <p className="mt-2 text-sm text-[#F4F1EA]">
                Ed: this photo and bio are stand-ins. Replace them before this design goes live.
              </p>
            </div>
          </Reveal>

          <div className="mt-12 grid items-start gap-10 md:grid-cols-[280px_1fr] md:gap-16">
            <Reveal>
              <div className="flex aspect-[3/4] items-center justify-center rounded-xl border-2 border-dashed border-[#C4A46A]/80 bg-[#161614] p-6 text-center">
                <p className="text-sm leading-relaxed text-[#C4A46A]">
                  PLACEHOLDER
                  <span className="mt-2 block text-[#F4F1EA]">Photo of Ed Peugh</span>
                </p>
              </div>
            </Reveal>
            <Reveal>
              <p className="text-xs tracking-[0.28em] text-[#C4A46A] uppercase">Meet your mentor</p>
              <h2 className="mt-4 font-display text-3xl sm:text-5xl">Ed Peugh</h2>
              <p className="mt-3 text-sm tracking-wide text-[#C4A46A]">PLACEHOLDER BIO</p>
              <div className="mt-6 space-y-4 text-[#D9D3C7]">
                <p>Charlotte investor and co-owner of CLTBuyers.</p>
                <p>
                  NCREC continuing-education provider through The REI Arena, LLC. YouTube and podcast host.
                  Active in NCREIA and the Charlotte REIA.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="border-y border-white/10 px-5 py-16 md:px-8 md:py-20">
        <Reveal className="mx-auto max-w-3xl text-center">
          <h2 className="font-display text-3xl sm:text-4xl">No warrior fights alone.</h2>
          <p className="mt-5 text-[#C9C2B4]">
            Join a brotherhood of investors who share lenders, contractors, and strategies. When you win, the arena wins.
          </p>
          <a href="#contact" className="mt-6 inline-block text-sm text-[#C4A46A] hover:text-[#D4BC8A]">
            Talk with us
          </a>
        </Reveal>
      </section>

      <section id="contact" className="px-5 py-24 md:px-8 md:py-32">
        <div className="mx-auto grid max-w-6xl gap-14 md:grid-cols-2 md:gap-20">
          <Reveal>
            <h2 className="font-display text-3xl sm:text-5xl">Enter the Arena.</h2>
            <p className="mt-5 max-w-md text-[#C9C2B4]">
              Tell us your story. Share your ambitions. We'll help you choose the path that leads to your victory.
            </p>
            <div className="mt-8 space-y-4">
              <a href="tel:+17043101280" className="flex items-center gap-3 text-[#F4F1EA] hover:text-[#C4A46A]">
                <Phone className="h-4 w-4 text-[#C4A46A]" aria-hidden="true" />
                (704) 310-1280
              </a>
              <a href="mailto:hello@reiarena.com" className="flex items-center gap-3 text-[#F4F1EA] hover:text-[#C4A46A]">
                <Mail className="h-4 w-4 text-[#C4A46A]" aria-hidden="true" />
                hello@reiarena.com
              </a>
            </div>
          </Reveal>

          <Reveal>
            <div className="rounded-xl border border-white/10 bg-[#161614] p-6 md:p-8">
              {status === 'success' ? (
                <div className="py-12 text-center">
                  <Send className="mx-auto h-8 w-8 text-[#C4A46A]" aria-hidden="true" />
                  <h3 className="mt-4 font-display text-xl">Message Sent!</h3>
                  <p className="mt-2 text-[#C9C2B4]">We'll be in touch soon.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <Field label="Name" name="name" value={formData.name} onChange={setFormData} required placeholder="Your name" />
                  <Field label="Email" name="email" type="email" value={formData.email} onChange={setFormData} required placeholder="your@email.com" />
                  <Field label="Phone" name="phone" type="tel" value={formData.phone} onChange={setFormData} placeholder="(555) 000-0000" />
                  <div>
                    <label htmlFor="message" className="mb-2 block text-xs tracking-[0.16em] text-[#C4A46A] uppercase">
                      Message
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      required
                      rows={4}
                      value={formData.message}
                      onChange={(e) => setFormData((prev) => ({ ...prev, message: e.target.value }))}
                      placeholder="Tell us your story..."
                      className="w-full resize-none rounded-md border border-white/15 bg-[#0E0E0C] px-4 py-3 text-[#F4F1EA] outline-none focus:border-[#C4A46A]"
                    />
                  </div>
                  {status === 'error' && (
                    <p className="border-l-2 border-[#C4A46A] bg-[#C4A46A]/10 px-3 py-2 text-sm text-red-300">{errorMsg}</p>
                  )}
                  <button
                    type="submit"
                    disabled={status === 'loading'}
                    className="flex w-full items-center justify-center gap-2 rounded-md bg-[#C4A46A] px-4 py-3 text-sm font-medium text-[#14120E] hover:bg-[#D4BC8A] disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    <Send className="h-4 w-4" aria-hidden="true" />
                    {status === 'loading' ? 'Sending…' : 'Send Message'}
                  </button>
                  <ConsentNote />
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}

function Field({
  label,
  name,
  value,
  onChange,
  type = 'text',
  required,
  placeholder,
}: {
  label: string;
  name: 'name' | 'email' | 'phone';
  value: string;
  onChange: React.Dispatch<React.SetStateAction<{ name: string; email: string; phone: string; message: string }>>;
  type?: string;
  required?: boolean;
  placeholder: string;
}) {
  return (
    <div>
      <label htmlFor={name} className="mb-2 block text-xs tracking-[0.16em] text-[#C4A46A] uppercase">
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        required={required}
        value={value}
        placeholder={placeholder}
        onChange={(e) => onChange((prev) => ({ ...prev, [name]: e.target.value }))}
        className="w-full rounded-md border border-white/15 bg-[#0E0E0C] px-4 py-3 text-[#F4F1EA] outline-none focus:border-[#C4A46A]"
      />
    </div>
  );
}
