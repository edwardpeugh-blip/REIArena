import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';

// ─── Types ───────────────────────────────────────────────────────────────────

export interface LeadModalConfig {
  tag: 'arena-contender' | 'arena-challenger' | 'arena-champion';
  title: string;        // e.g. "Join The Contender"
  subtitle: string;     // short tier-flavoured line
}

interface LeadModalProps {
  config: LeadModalConfig;
  isOpen: boolean;
  onClose: () => void;
}

// ─── Constants ───────────────────────────────────────────────────────────────

const WEBHOOK_URL =
  'https://services.leadconnectorhq.com/hooks/xt5pVGEk9PsmvFkWLzDm/webhook-trigger/1c136ed2-e5bf-44de-90cc-fedbcb799c44';

// ─── Form state ──────────────────────────────────────────────────────────────

interface FormFields {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
}

const EMPTY_FORM: FormFields = {
  firstName: '',
  lastName: '',
  email: '',
  phone: '',
};

// ─── Component ───────────────────────────────────────────────────────────────

export default function LeadModal({ config, isOpen, onClose }: LeadModalProps) {
  const [fields, setFields] = useState<FormFields>(EMPTY_FORM);
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [errorMsg, setErrorMsg] = useState('');
  const [visible, setVisible] = useState(false);
  console.log('[Arena] LeadModal render — isOpen:', isOpen, 'visible:', visible);        // drives CSS enter/exit
  const overlayRef = useRef<HTMLDivElement>(null);
  const firstInputRef = useRef<HTMLInputElement>(null);
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // ── Open / close animation gate ───────────────────────────────────────────
  useEffect(() => {
    console.log('[Arena] isOpen effect fired, isOpen:', isOpen);
    if (isOpen) {
      // Mount first, animate next frame
      setVisible(false);
      requestAnimationFrame(() => {
        requestAnimationFrame(() => setVisible(true));
      });
      // Focus first input after animation frame
      setTimeout(() => firstInputRef.current?.focus(), 80);
    } else {
      setVisible(false);
    }
  }, [isOpen]);

  // Reset form when modal opens fresh
  useEffect(() => {
    if (isOpen) {
      setFields(EMPTY_FORM);
      setStatus('idle');
      setErrorMsg('');
    }
  }, [isOpen]);

  // Auto-close after success
  useEffect(() => {
    if (status === 'success') {
      closeTimerRef.current = setTimeout(() => handleClose(), 3000);
    }
    return () => {
      if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    };
  }, [status]);

  // Trap Escape key
  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') handleClose();
    };
    document.addEventListener('keydown', handleKey);
    return () => document.removeEventListener('keydown', handleKey);
  }, [isOpen]);

  // Prevent body scroll while open
  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [isOpen]);

  // ── Handlers ──────────────────────────────────────────────────────────────

  const handleClose = () => {
    setVisible(false);
    // Wait for exit animation before unmounting
    setTimeout(() => onClose(), 280);
  };

  const handleOverlayClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.target === overlayRef.current) handleClose();
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFields(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');
    setErrorMsg('');

    const payload = {
      firstName: fields.firstName.trim(),
      lastName: fields.lastName.trim(),
      email: fields.email.trim(),
      phone: fields.phone.trim(),
      tags: [config.tag],
    };

    try {
      const res = await fetch(WEBHOOK_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        throw new Error(`Server responded with ${res.status}`);
      }

      setStatus('success');
    } catch (err) {
      setStatus('error');
      setErrorMsg(
        err instanceof Error
          ? err.message
          : 'Something went wrong. Please try again.'
      );
    }
  };

  // Don't render DOM at all when fully closed
  if (!isOpen && !visible) return null;

  // ── Render via portal — keeps modal outside GSAP-managed DOM tree ─────────
  const portalTarget = document.getElementById('modal-root') ?? document.body;
  console.log('[Arena] portal target:', portalTarget);

  return createPortal(
    // Overlay
    <div
      ref={overlayRef}
      onClick={handleOverlayClick}
      aria-modal="true"
      role="dialog"
      aria-label={config.title}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 9000,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '1rem',
        backgroundColor: visible ? 'rgba(5, 14, 24, 0.82)' : 'rgba(5, 14, 24, 0)',
        backdropFilter: visible ? 'blur(6px)' : 'blur(0px)',
        WebkitBackdropFilter: visible ? 'blur(6px)' : 'blur(0px)',
        transition: 'background-color 0.28s ease, backdrop-filter 0.28s ease',
      }}
    >
      {/* Modal Panel */}
      <div
        style={{
          position: 'relative',
          width: '100%',
          maxWidth: '480px',
          backgroundColor: 'rgba(5, 14, 24, 0.97)',
          border: '1px solid rgba(212, 161, 76, 0.35)',
          borderRadius: '12px',
          padding: 'clamp(1.5rem, 5vw, 2.5rem)',
          boxShadow: '0 32px 80px rgba(0,0,0,0.75), 0 0 0 1px rgba(212,161,76,0.08)',
          opacity: visible ? 1 : 0,
          transform: visible ? 'translateY(0)' : 'translateY(18px)',
          transition: 'opacity 0.28s ease, transform 0.28s ease',
          willChange: 'opacity, transform',
        }}
      >
        {/* Gold top accent bar */}
        <div style={{
          position: 'absolute',
          top: 0,
          left: '10%',
          right: '10%',
          height: '2px',
          background: 'linear-gradient(90deg, transparent, #D4A14C, #F0D090, #D4A14C, transparent)',
          borderRadius: '0 0 2px 2px',
        }} />

        {/* Close button */}
        <button
          onClick={handleClose}
          aria-label="Close modal"
          style={{
            position: 'absolute',
            top: '1rem',
            right: '1rem',
            background: 'none',
            border: 'none',
            color: '#D4A14C',
            cursor: 'pointer',
            padding: '0.25rem',
            lineHeight: 1,
            fontSize: '1.1rem',
            opacity: 0.75,
            transition: 'opacity 0.2s',
          }}
          onMouseEnter={e => (e.currentTarget.style.opacity = '1')}
          onMouseLeave={e => (e.currentTarget.style.opacity = '0.75')}
        >
          ✕
        </button>

        {/* ── Success state ────────────────────────────────────────────── */}
        {status === 'success' ? (
          <div style={{ textAlign: 'center', padding: '2rem 0' }}>
            {/* Gold checkmark */}
            <div style={{
              width: '64px',
              height: '64px',
              borderRadius: '50%',
              border: '2px solid #D4A14C',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              margin: '0 auto 1.5rem',
              color: '#D4A14C',
              fontSize: '1.75rem',
              boxShadow: '0 0 24px rgba(212,161,76,0.3)',
            }}>
              ✓
            </div>
            <h3 style={{
              fontFamily: "'Cinzel', serif",
              color: '#F3F1EA',
              fontSize: 'clamp(1.1rem, 3vw, 1.4rem)',
              fontWeight: 700,
              letterSpacing: '0.08em',
              marginBottom: '0.75rem',
            }}>
              You're In The Arena
            </h3>
            <p style={{
              fontFamily: "'Inter', sans-serif",
              color: 'rgba(243,241,234,0.7)',
              fontSize: '0.9rem',
              lineHeight: 1.6,
            }}>
              We received your information. A warrior's welcome awaits — check your inbox.
            </p>
          </div>
        ) : (
          /* ── Form state ──────────────────────────────────────────────── */
          <>
            {/* Header */}
            <div style={{ marginBottom: '1.75rem', paddingRight: '2rem' }}>
              <span style={{
                display: 'block',
                fontFamily: "'IBM Plex Mono', monospace",
                color: '#D4A14C',
                fontSize: '0.7rem',
                letterSpacing: '0.18em',
                textTransform: 'uppercase',
                marginBottom: '0.6rem',
              }}>
                {config.tag.toUpperCase()}
              </span>
              <h2 style={{
                fontFamily: "'Cinzel', serif",
                color: '#F3F1EA',
                fontSize: 'clamp(1.2rem, 3.5vw, 1.6rem)',
                fontWeight: 700,
                letterSpacing: '0.06em',
                lineHeight: 1.2,
                marginBottom: '0.5rem',
              }}>
                {config.title}
              </h2>
              <p style={{
                fontFamily: "'Inter', sans-serif",
                color: 'rgba(167,177,196,1)',
                fontSize: '0.85rem',
                lineHeight: 1.5,
              }}>
                {config.subtitle}
              </p>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} noValidate>
              {/* Row: First / Last */}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem', marginBottom: '0.75rem' }}>
                <ModalField
                  label="First Name"
                  name="firstName"
                  type="text"
                  required
                  value={fields.firstName}
                  onChange={handleChange}
                  ref={firstInputRef}
                />
                <ModalField
                  label="Last Name"
                  name="lastName"
                  type="text"
                  required
                  value={fields.lastName}
                  onChange={handleChange}
                />
              </div>

              {/* Email */}
              <div style={{ marginBottom: '0.75rem' }}>
                <ModalField
                  label="Email"
                  name="email"
                  type="email"
                  required
                  value={fields.email}
                  onChange={handleChange}
                />
              </div>

              {/* Phone */}
              <div style={{ marginBottom: '1.25rem' }}>
                <ModalField
                  label="Phone"
                  name="phone"
                  type="tel"
                  required
                  value={fields.phone}
                  onChange={handleChange}
                />
              </div>

              {/* Error message */}
              {status === 'error' && (
                <p style={{
                  fontFamily: "'Inter', sans-serif",
                  fontSize: '0.8rem',
                  color: '#e57373',
                  marginBottom: '0.75rem',
                  padding: '0.5rem 0.75rem',
                  borderLeft: '2px solid #D4A14C',
                  background: 'rgba(212,161,76,0.06)',
                  borderRadius: '0 4px 4px 0',
                }}>
                  {errorMsg}
                </p>
              )}

              {/* Submit button */}
              <button
                type="submit"
                disabled={status === 'loading'}
                style={{
                  width: '100%',
                  padding: '0.85rem 1.5rem',
                  background: status === 'loading'
                    ? 'rgba(212,161,76,0.5)'
                    : 'linear-gradient(135deg, #D4A14C 0%, #F0D090 50%, #D4A14C 100%)',
                  backgroundSize: '200% auto',
                  color: '#0B0F17',
                  fontFamily: "'Cinzel', serif",
                  fontWeight: 700,
                  fontSize: '0.8rem',
                  letterSpacing: '0.14em',
                  textTransform: 'uppercase',
                  border: 'none',
                  borderRadius: '8px',
                  cursor: status === 'loading' ? 'not-allowed' : 'pointer',
                  transition: 'all 0.25s ease',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '0.5rem',
                }}
                onMouseEnter={e => {
                  if (status !== 'loading') {
                    (e.currentTarget as HTMLButtonElement).style.boxShadow = '0 0 30px rgba(212,161,76,0.45)';
                    (e.currentTarget as HTMLButtonElement).style.backgroundPosition = 'right center';
                  }
                }}
                onMouseLeave={e => {
                  (e.currentTarget as HTMLButtonElement).style.boxShadow = 'none';
                  (e.currentTarget as HTMLButtonElement).style.backgroundPosition = 'left center';
                }}
              >
                {status === 'loading' ? (
                  <>
                    <LoadingSpinner />
                    Sending…
                  </>
                ) : (
                  'Enter The Arena'
                )}
              </button>

              {/* Fine print */}
              <p style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: '0.72rem',
                color: 'rgba(167,177,196,0.55)',
                textAlign: 'center',
                marginTop: '0.85rem',
              }}>
                No spam. Unsubscribe at any time.
              </p>
            </form>
          </>
        )}
      </div>
    </div>,
    portalTarget
  );
}

// ─── Sub-components ──────────────────────────────────────────────────────────

interface ModalFieldProps {
  label: string;
  name: keyof FormFields;
  type: string;
  required?: boolean;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

import React from 'react';

const ModalField = React.forwardRef<HTMLInputElement, ModalFieldProps>(
  ({ label, name, type, required, value, onChange }, ref) => {
    const [focused, setFocused] = useState(false);

    return (
      <div>
        <label
          htmlFor={`lead-${name}`}
          style={{
            display: 'block',
            fontFamily: "'Exo 2', 'Inter', sans-serif",
            fontSize: '0.7rem',
            fontWeight: 600,
            letterSpacing: '0.12em',
            textTransform: 'uppercase',
            color: focused ? '#D4A14C' : 'rgba(167,177,196,0.8)',
            marginBottom: '0.3rem',
            transition: 'color 0.2s',
          }}
        >
          {label}
        </label>
        <input
          ref={ref}
          id={`lead-${name}`}
          name={name}
          type={type}
          required={required}
          autoComplete={
            name === 'firstName' ? 'given-name'
            : name === 'lastName' ? 'family-name'
            : name === 'email' ? 'email'
            : 'tel'
          }
          value={value}
          onChange={onChange}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          style={{
            width: '100%',
            padding: '0.6rem 0.75rem',
            background: 'rgba(20, 27, 38, 0.9)',
            border: focused
              ? '1px solid #D4A14C'
              : '1px solid rgba(167,177,196,0.2)',
            borderRadius: '6px',
            color: '#F3F1EA',
            fontFamily: "'Inter', sans-serif",
            fontSize: '0.9rem',
            outline: 'none',
            transition: 'border-color 0.2s, box-shadow 0.2s',
            boxShadow: focused ? '0 0 0 3px rgba(212,161,76,0.12)' : 'none',
            boxSizing: 'border-box',
          }}
        />
      </div>
    );
  }
);
ModalField.displayName = 'ModalField';

function LoadingSpinner() {
  return (
    <span style={{
      display: 'inline-block',
      width: '14px',
      height: '14px',
      border: '2px solid rgba(11,15,23,0.3)',
      borderTopColor: '#0B0F17',
      borderRadius: '50%',
      animation: 'lead-modal-spin 0.7s linear infinite',
    }} />
  );
}
