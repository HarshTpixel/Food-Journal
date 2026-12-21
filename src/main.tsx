import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import './index.css';

// Register early global listeners for Google Maps quota/auth errors
let gmpAuthErrorDetected = false;
(window as unknown as { gm_authFailure?: () => void }).gm_authFailure = () => {
  if (gmpAuthErrorDetected) {
    window.dispatchEvent(new CustomEvent('gmp-auth-error'));
  } else {
    window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
  }
};
const origConsoleError = console.error;
console.error = (...args: unknown[]) => {
  origConsoleError.apply(console, args);
  const msg = args.map((a) => String(a)).join(' ');
  if (
    msg.includes('RefererNotAllowedMapError') ||
    msg.includes('InvalidKeyMapError') ||
    msg.includes('ApiNotActivatedMapError') ||
    msg.includes('NotLoadingAPIFromGoogleMapsError')
  ) {
    gmpAuthErrorDetected = true;
    window.dispatchEvent(new CustomEvent('gmp-auth-error'));
  } else if (
    msg.includes('OverQuotaMapError') ||
    msg.includes('QuotaExceededError')
  ) {
    window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
  }
};

createRoot(document.getElementById('root')!).render(<App />);
