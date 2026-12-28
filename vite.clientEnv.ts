import { loadEnv } from 'vite';

/** Public name prefixes. `VITE_` is the older one, kept until every host has switched. */
export const publicEnvPrefix = ['NEXT_PUBLIC_', 'VITE_'];

const SECRET_NAME = /KEY|SECRET|TOKEN|PASSWORD|CREDENTIAL|DATABASE_URL/i;
const SECRET_VALUE = /\bsk-[\w-]{16,}|\bAIza[\w-]{30,}|\bpostgres(ql)?:\/\//;

/**
 * Vite compiles every variable with a public prefix into the browser bundle, where any visitor can read it.
 * Stop the dev server or build if one looks like a secret.
 */
export function assertNoPublicSecrets(mode: string): void {
  // Covers both `.env*` files and process.env (Vercel/CI dashboard vars).
  const clientEnv = loadEnv(mode, process.cwd(), publicEnvPrefix);
  const secrets = Object.keys(clientEnv).filter(
    (name) => clientEnv[name] && (SECRET_NAME.test(name) || SECRET_VALUE.test(clientEnv[name])),
  );
  if (secrets.length) {
    throw new Error(
      `${secrets.join(', ')} would be published in the browser bundle. ` +
        'Remove the public prefix so the value stays on the server.',
    );
  }
}
