import { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { Link } from 'react-router-dom';

export interface LeadModalConfig {
  tag: 'arena-contender' | 'arena-challenger' | 'arena-champion';
  title: string;
  subtitle: string;
}

interface LeadModalProps {
  isOpen: boolean;
  config: LeadModalConfig | null;
  onClose: () => void;
}

const WEBHOOK_URL =
  'https://services.leadconnectorhq.com/hooks/xt5pVGEk9PsmvFkWLzDm/webhook-trigger/dc97915d-3814-4b2b-ba11-1fb7c0d23017';

export default function LeadModal({ isOpen, config, onClose }: LeadModalProps) {
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName]   = useState('');
  const [email, setEmail]         = useState('');
  const [phone, setPhone]         = useState('');
  const [status, setStatus]       = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [errorMsg, setErrorMsg]   = useState('');

  // Reset form every time modal opens
  useEffect(() => {
    if (isOpen) {
      setFirstName('');
      setLastName('');
      setEmail('');
      setPhone('');
      setStatus('idle');
      setErrorMsg('');
    }
  }, [isOpen]);

  // Auto-close 2s after success
  useEffect(() => {
    if (status !== 'success') return;
    const t = setTimeout(onClose, 2000);
    return () => clearTimeout(t);
  }, [status, onClose]);

  if (!isOpen || !config) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');
    setErrorMsg('');
    try {
      const res = await fetch(WEBHOOK_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          firstName: firstName.trim(),
          lastName: lastName.trim(),
          email: email.trim(),
          phone: phone.trim(),
          tags: [config.tag],
        }),
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      setStatus('success');
    } catch (err) {
      setStatus('error');
      setErrorMsg(err instanceof Error ? err.message : 'Something went wrong. Please try again.');
    }
  };

  // Create portal target inline — guaranteed to exist
  let target = document.getElementById('modal-root');
  if (!target) {
    target = document.createElement('div');
    target.id = 'modal-root';
    document.body.appendChild(target);
  }

  // Use ReactDOM.createPortal via dynamic import fallback or render inline
  // Render directly into a fixed overlay appended to body
  const modal = (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="lead-modal-title"
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 9999,
        background: 'rgba(0,0,0,0.82)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '1rem',
      }}
    >
      <div style={{
        position: 'relative',
        width: '100%',
        maxWidth: '460px',
        background: 'rgba(5,14,24,0.98)',
        border: '1px solid rgba(212,161,76,0.4)',
        borderRadius: '12px',
        padding: '2rem',
        boxShadow: '0 24px 64px rgba(0,0,0,0.7)',
      }}>
        {/* Close */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          style={{
            position: 'absolute', top: '1rem', right: '1rem',
            background: 'none', border: 'none',
            color: '#D4A14C', fontSize: '1.2rem',
            cursor: 'pointer', lineHeight: 1, padding: '0.25rem',
          }}
        >✕</button>

        {status === 'success' ? (
          <div style={{ textAlign: 'center', padding: '1.5rem 0' }}>
            <div style={{
              width: 60, height: 60, borderRadius: '50%',
              border: '2px solid #D4A14C',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              margin: '0 auto 1.25rem', color: '#D4A14C', fontSize: '1.8rem',
            }}>✓</div>
            <h3 id="lead-modal-title" style={{ fontFamily: "'Cinzel', serif", color: '#F3F1EA', fontSize: '1.2rem', fontWeight: 700, marginBottom: '0.5rem' }}>
              You're In The Arena
            </h3>
            <p style={{ color: 'rgba(243,241,234,0.65)', fontSize: '0.9rem' }}>
              We received your info. Check your inbox.
            </p>
          </div>
        ) : (
          <>
            {/* Header */}
            <div style={{ marginBottom: '1.5rem', paddingRight: '1.5rem' }}>
              <span style={{
                display: 'block', fontFamily: "'IBM Plex Mono', monospace",
                color: '#D4A14C', fontSize: '0.65rem', letterSpacing: '0.18em',
                textTransform: 'uppercase', marginBottom: '0.5rem',
              }}>{config.tag.toUpperCase()}</span>
              <h2 id="lead-modal-title" style={{ fontFamily: "'Cinzel', serif", color: '#F3F1EA', fontSize: '1.4rem', fontWeight: 700, marginBottom: '0.4rem' }}>
                {config.title}
              </h2>
              <p style={{ color: 'rgba(167,177,196,1)', fontSize: '0.85rem' }}>
                {config.subtitle}
              </p>
            </div>

            <form onSubmit={handleSubmit}>
              {/* Name row */}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem', marginBottom: '0.75rem' }}>
                <Field label="First Name" value={firstName} onChange={setFirstName} autoComplete="given-name" required />
                <Field label="Last Name"  value={lastName}  onChange={setLastName}  autoComplete="family-name" required />
              </div>
              <div style={{ marginBottom: '0.75rem' }}>
                <Field label="Email" type="email" value={email} onChange={setEmail} autoComplete="email" required />
              </div>
              <div style={{ marginBottom: '1.25rem' }}>
                <Field label="Phone" type="tel" value={phone} onChange={setPhone} autoComplete="tel" required />
              </div>

              {status === 'error' && (
                <p style={{ color: '#e57373', fontSize: '0.8rem', marginBottom: '0.75rem', padding: '0.5rem 0.75rem', borderLeft: '2px solid #D4A14C', background: 'rgba(212,161,76,0.06)', borderRadius: '0 4px 4px 0' }}>
                  {errorMsg}
                </p>
              )}

              <button
                type="submit"
                disabled={status === 'loading'}
                style={{
                  width: '100%', padding: '0.85rem',
                  background: status === 'loading' ? 'rgba(212,161,76,0.4)' : 'linear-gradient(135deg,#D4A14C,#F0D090,#D4A14C)',
                  color: '#0B0F17', border: 'none', borderRadius: '8px',
                  fontFamily: "'Cinzel', serif", fontWeight: 700,
                  fontSize: '0.8rem', letterSpacing: '0.14em', textTransform: 'uppercase',
                  cursor: status === 'loading' ? 'not-allowed' : 'pointer',
                }}
              >
                {status === 'loading' ? 'Sending…' : 'Enter The Arena'}
              </button>

              <p style={{ textAlign: 'center', fontSize: '0.72rem', lineHeight: 1.5, color: 'rgba(167,177,196,0.75)', marginTop: '0.85rem' }}>
                By submitting, you agree to be contacted by The REI Arena by phone, text, and email. Message and data rates may apply. Consent isn't a condition of purchase.{' '}
                <Link to="/privacy-policy" onClick={onClose} style={{ color: '#D4A14C' }}>Privacy Policy</Link>
              </p>
              <p style={{ textAlign: 'center', fontSize: '0.7rem', color: 'rgba(167,177,196,0.5)', marginTop: '0.5rem' }}>
                No spam. Unsubscribe at any time.
              </p>
            </form>
          </>
        )}
      </div>
    </div>
  );

  return createPortal(modal, target);
}

// ── Simple field component ────────────────────────────────────────────────────

function Field({
  label, type = 'text', value, onChange, autoComplete, required,
}: {
  label: string; type?: string; value: string;
  onChange: (v: string) => void; autoComplete?: string; required?: boolean;
}) {
  const [focused, setFocused] = useState(false);
  return (
    <div>
      <label style={{
        display: 'block', fontSize: '0.68rem', fontWeight: 600,
        letterSpacing: '0.1em', textTransform: 'uppercase',
        color: focused ? '#D4A14C' : 'rgba(167,177,196,0.75)',
        marginBottom: '0.3rem',
      }}>{label}</label>
      <input
        type={type}
        required={required}
        autoComplete={autoComplete}
        value={value}
        onChange={e => onChange(e.target.value)}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        style={{
          width: '100%', padding: '0.6rem 0.75rem',
          background: 'rgba(20,27,38,0.9)',
          border: focused ? '1px solid #D4A14C' : '1px solid rgba(167,177,196,0.2)',
          borderRadius: '6px', color: '#F3F1EA',
          fontSize: '0.9rem', outline: 'none', boxSizing: 'border-box',
          boxShadow: focused ? '0 0 0 3px rgba(212,161,76,0.12)' : 'none',
        }}
      />
    </div>
  );
}
