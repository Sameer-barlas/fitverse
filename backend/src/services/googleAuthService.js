import { OAuth2Client } from 'google-auth-library';
import { env } from '../config/env.js';
import { ApiError } from '../utils/ApiError.js';

let client;

function getGoogleClient() {
  if (!env.GOOGLE_CLIENT_ID) {
    throw new ApiError(503, 'GOOGLE_AUTH_UNAVAILABLE', 'Google sign-in is not configured');
  }
  if (!client || client._clientId !== env.GOOGLE_CLIENT_ID) {
    client = new OAuth2Client(env.GOOGLE_CLIENT_ID);
  }
  return client;
}

/**
 * Verifies a Google ID token and returns normalized profile claims.
 * Rejects unverified emails so account linking cannot be abused.
 */
export async function verifyGoogleIdToken(credential) {
  const oauthClient = getGoogleClient();

  let ticket;
  try {
    ticket = await oauthClient.verifyIdToken({
      idToken: credential,
      audience: env.GOOGLE_CLIENT_ID,
    });
  } catch {
    throw new ApiError(401, 'INVALID_GOOGLE_TOKEN', 'Invalid or expired Google sign-in token');
  }

  const payload = ticket.getPayload();
  if (!payload?.sub || !payload?.email) {
    throw new ApiError(401, 'INVALID_GOOGLE_TOKEN', 'Google token is missing required account info');
  }
  if (payload.email_verified !== true) {
    throw new ApiError(403, 'GOOGLE_EMAIL_UNVERIFIED', 'Please verify your email with Google before signing in');
  }

  return {
    googleId: payload.sub,
    email: payload.email.trim().toLowerCase(),
    name: (payload.name || payload.email.split('@')[0]).trim().slice(0, 50),
    avatar: payload.picture || undefined,
  };
}
