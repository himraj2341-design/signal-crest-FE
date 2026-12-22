/**
 * Base URL of the signal-crest-be backend, e.g. https://api.signalcrestmedia.com.
 * Set NEXT_PUBLIC_API_BASE_URL in .env.local (see .env.example). It is inlined at build
 * time, so rebuild after changing it. It is a public URL, never a secret: the Freshway
 * key lives only on the backend.
 */
export const API_BASE_URL = (process.env.NEXT_PUBLIC_API_BASE_URL ?? "").trim().replace(/\/+$/, "");

export const isApiConfigured = API_BASE_URL.length > 0;

export const apiUrl = (path: string) => `${API_BASE_URL}${path}`;
