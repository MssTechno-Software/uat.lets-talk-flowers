/**
 * Strict Canadian Postal Code validation & formatting (Canada Post standard).
 * Format: A1A 1A1
 * - Excludes unused Canada Post letters: D, F, I, O, Q, U
 * - First character also excludes W and Z
 */

export const CANADIAN_POSTAL_REGEX =
  /^[ABCEGHJ-NPRSTVXY]\d[ABCEGHJ-NPRSTV-Z][ ]?\d[ABCEGHJ-NPRSTV-Z]\d$/;

const FORBIDDEN_LETTERS_REGEX = /[DFIOQU]/i;
const INVALID_FIRST_LETTER_REGEX = /^[WZ]/i;

const PROVINCE_BY_PREFIX = {
  A: 'NL',
  B: 'NS',
  C: 'PE',
  E: 'NB',
  G: 'QC',
  H: 'QC',
  J: 'QC',
  K: 'ON',
  L: 'ON',
  M: 'ON',
  N: 'ON',
  P: 'ON',
  R: 'MB',
  S: 'SK',
  T: 'AB',
  V: 'BC',
  X: 'NT',
  Y: 'YT',
};

/**
 * Auto-formats raw user input into clean Canadian postal code spacing: "m4j1l2" -> "M4J 1L2".
 */
export function formatCanadianPostalInput(raw) {
  const cleaned = String(raw || '')
    .toUpperCase()
    .replace(/[^A-Z0-9]/g, '')
    .slice(0, 6);

  if (cleaned.length <= 3) return cleaned;
  return `${cleaned.slice(0, 3)} ${cleaned.slice(3)}`;
}

/**
 * Strictly validates a Canadian Postal Code and computes delivery zone & fee.
 */
export function validateCanadianPostalCode(raw) {
  const trimmed = String(raw || '').trim();
  if (!trimmed) {
    return {
      isValid: false,
      formatted: '',
      province: '',
      deliveryFee: 14.95,
      zoneLabel: '',
      error: 'Postal code is required (e.g. M4J 1L2).',
    };
  }

  const formatted = formatCanadianPostalInput(trimmed);
  const compact = formatted.replace(/\s+/g, '');

  if (FORBIDDEN_LETTERS_REGEX.test(compact)) {
    return {
      isValid: false,
      formatted,
      province: '',
      deliveryFee: 14.95,
      zoneLabel: '',
      error: 'Invalid letter used. Canadian postal codes never use D, F, I, O, Q, or U.',
    };
  }

  if (INVALID_FIRST_LETTER_REGEX.test(compact)) {
    return {
      isValid: false,
      formatted,
      province: '',
      deliveryFee: 14.95,
      zoneLabel: '',
      error: 'Canadian postal codes cannot start with W or Z (e.g. M4J 1L2).',
    };
  }

  if (compact.length < 6) {
    return {
      isValid: false,
      formatted,
      province: '',
      deliveryFee: 14.95,
      zoneLabel: '',
      error: 'Enter all 6 characters in A1A 1A1 format (e.g. M4J 1L2).',
    };
  }

  if (!CANADIAN_POSTAL_REGEX.test(formatted)) {
    return {
      isValid: false,
      formatted,
      province: '',
      deliveryFee: 14.95,
      zoneLabel: '',
      error: 'Use Canadian Letter-Number-Letter Number-Letter-Number format (e.g. M4J 1L2).',
    };
  }

  const prefix = formatted[0];
  const province = PROVINCE_BY_PREFIX[prefix] || 'ON';
  const isToronto = prefix === 'M';
  const isGta = prefix === 'L';

  return {
    isValid: true,
    formatted,
    province,
    deliveryFee: isToronto ? 14.95 : isGta ? 19.95 : 24.95,
    zoneLabel: isToronto
      ? 'Toronto Same-Day Studio Delivery ($14.95)'
      : isGta
      ? 'GTA Same-Day Express Delivery ($19.95)'
      : `${province} Partner Florist Delivery ($24.95)`,
    error: '',
  };
}
