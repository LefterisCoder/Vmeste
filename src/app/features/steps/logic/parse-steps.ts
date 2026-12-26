export const MAX_STEPS = 99_999;

/** Plain digits, or digits grouped in threes with a comma, a dot or a space. */
const WHOLE_NUMBER = /^(\d+|\d{1,3}([.,\s]\d{3})+)$/;

/**
 * Reads what someone typed as a step count, or null if it is not one.
 * Greek writes 6.800 and Russian 6 800, so `Number()` would be wrong or fail.
 */
export function parseSteps(text: string): number | null {
  const trimmed = text.trim();
  if (!WHOLE_NUMBER.test(trimmed)) {
    return null;
  }
  const steps = Number(trimmed.replace(/\D/g, ''));
  return steps <= MAX_STEPS ? steps : null;
}
