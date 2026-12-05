import { useState } from 'react';
import { GoogleLogin, GoogleOAuthProvider } from '@react-oauth/google';

const googleClientId = import.meta.env.VITE_GOOGLE_CLIENT_ID;

function GoogleButtonInner({ onCredential, onError, disabled }) {
  const [busy, setBusy] = useState(false);

  const handleSuccess = async (response) => {
    if (!response?.credential) {
      onError?.('Google did not return a valid sign-in credential.');
      return;
    }
    setBusy(true);
    try {
      await onCredential(response.credential);
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="w-full">
      <div
        className={`flex justify-center overflow-hidden rounded-xl border border-white/15 bg-white transition-opacity ${
          disabled || busy ? 'pointer-events-none opacity-60' : ''
        }`}
      >
        <GoogleLogin
          onSuccess={handleSuccess}
          onError={() => onError?.('Google sign-in was cancelled or failed. Please try again.')}
          text="continue_with"
          shape="rectangular"
          theme="outline"
          size="large"
          width="384"
          use_fedcm_for_prompt
        />
      </div>

      <div className="relative my-5 flex items-center">
        <div className="flex-grow border-t border-white/10" />
        <span className="mx-3 shrink-0 text-xs font-medium uppercase tracking-wider text-[#9CA3AF]">
          or continue with email
        </span>
        <div className="flex-grow border-t border-white/10" />
      </div>
    </div>
  );
}

export default function GoogleSignInButton({ onCredential, onError, disabled }) {
  if (!googleClientId) {
    return null;
  }

  return (
    <GoogleOAuthProvider clientId={googleClientId}>
      <GoogleButtonInner onCredential={onCredential} onError={onError} disabled={disabled} />
    </GoogleOAuthProvider>
  );
}
