import { Link } from 'react-router-dom';

export default function ConsentNote({ onNavigate }: { onNavigate?: () => void }) {
  return (
    <p className="text-arena-gray-blue/70 text-xs leading-relaxed text-center">
      By submitting, you agree to be contacted by The REI Arena by phone, text, and email.
      Message and data rates may apply. Consent isn't a condition of purchase.{' '}
      <Link
        to="/privacy-policy"
        onClick={onNavigate}
        className="text-arena-gold hover:text-arena-gold-light underline underline-offset-2"
      >
        Privacy Policy
      </Link>
    </p>
  );
}
