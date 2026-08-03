/**
 * Shared password rules.
 *
 * Kept out of the "use server" action module: those may only export async
 * functions, so a constant living there cannot be imported by a client
 * component.
 */
export const MIN_PASSWORD_LENGTH = 10;
