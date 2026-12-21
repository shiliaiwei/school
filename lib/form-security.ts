/**
 * Encrypted form submission for the future SNP school API.
 *
 * Every website form uses this module. When the backend is ready, set:
 *   NEXT_PUBLIC_SNP_API_URL=https://api.example.com
 *   NEXT_PUBLIC_SNP_FORM_PUBLIC_KEY_JWK={"kty":"RSA",...}
 *
 * The browser then encrypts the form payload with a fresh AES-256-GCM key
 * and wraps that key with the school RSA-OAEP SHA-256 public key. Only the
 * school backend, holding the private key, can read the submission.
 * Plaintext form data is never POSTed to the API. Until both values are
 * configured, forms keep the current honest fallback: the visitor email
 * app opens addressed to the school office.
 */

export type FormType = "admissions" | "book-tour" | "contact" | "website";

export type EncryptedFormEnvelope = {
  version: 1;
  formType: FormType;
  submittedAt: string;
  algorithm: "AES-256-GCM+RSA-OAEP-SHA-256";
  wrappedKey: string;
  iv: string;
  ciphertext: string;
};

const apiBase = process.env.NEXT_PUBLIC_SNP_API_URL?.replace(/\/$/, "");
const publicKeyJwk = process.env.NEXT_PUBLIC_SNP_FORM_PUBLIC_KEY_JWK;

export const encryptedApiReady = Boolean(apiBase && publicKeyJwk);

function toBase64(bytes: ArrayBuffer | Uint8Array): string {
  const view = bytes instanceof Uint8Array ? bytes : new Uint8Array(bytes);
  let binary = "";
  view.forEach((byte) => { binary += String.fromCharCode(byte); });
  return btoa(binary);
}

export async function encryptFormPayload(
  formType: FormType,
  fields: Record<string, string>,
): Promise<EncryptedFormEnvelope> {
  if (!publicKeyJwk) throw new Error("Form encryption public key is not configured.");
  const publicKey = await crypto.subtle.importKey(
    "jwk",
    JSON.parse(publicKeyJwk) as JsonWebKey,
    { name: "RSA-OAEP", hash: "SHA-256" },
    false,
    ["wrapKey"],
  );
  const contentKey = await crypto.subtle.generateKey(
    { name: "AES-GCM", length: 256 },
    true,
    ["encrypt"],
  );
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const plaintext = new TextEncoder().encode(JSON.stringify({
    formType,
    submittedAt: new Date().toISOString(),
    source: "snpis.eu.cc",
    fields,
  }));
  const ciphertext = await crypto.subtle.encrypt({ name: "AES-GCM", iv }, contentKey, plaintext);
  const wrappedKey = await crypto.subtle.wrapKey("raw", contentKey, publicKey, { name: "RSA-OAEP" });
  return {
    version: 1,
    formType,
    submittedAt: new Date().toISOString(),
    algorithm: "AES-256-GCM+RSA-OAEP-SHA-256",
    wrappedKey: toBase64(wrappedKey),
    iv: toBase64(iv),
    ciphertext: toBase64(ciphertext),
  };
}

/** Returns true only when the encrypted payload was accepted by the API. */
export async function submitEncryptedForm(
  formType: FormType,
  fields: Record<string, string>,
): Promise<boolean> {
  if (!apiBase || !publicKeyJwk) return false;
  const url = new URL(`${apiBase}/forms/${formType}`);
  if (url.protocol !== "https:") return false;
  const envelope = await encryptFormPayload(formType, fields);
  const response = await fetch(url, {
    method: "POST",
    headers: { "content-type": "application/json", accept: "application/json" },
    body: JSON.stringify(envelope),
    credentials: "omit",
    referrerPolicy: "no-referrer",
  });
  return response.ok;
}
